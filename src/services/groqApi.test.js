import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { buildPrompt, callWithFallback, localFallback } from './groqApi'

const SAMPLE_FORM = {
  segmento:          'educacao',
  segmentoOutro:     '',
  tipoNegocio:       'produto_digital',
  ticketMedioCents:  200000, // R$2.000,00
  margemLucro:       '35_50',
  metaClientes:      '10',
  estagioNegocio:    'crescimento',
  faixaEtaria:       '25_34',
  genero:            'ambos',
  cicloCompra:       'medio',
  b2bOuB2c:          'b2c',
  criativos:         ['videos', 'imagens'],
  conscienciaMarca:  'pouco',
  temSite:           true,
  temPixel:          'sim',
  objetivo:          'vendas',
  prazoCampanha:     '6m',
  faseFunil:         'fundo',
  baseRemarketing:   'pequena',
  historicoAnuncios: 'recente',
  orcamento:         3000,
  cacDesejado:       '',
  ltv:               '',
  margemPercentual:  42.5,
  localizacao:       '',
  contextoAdicional: '',
}

// ── buildPrompt ──────────────────────────────────────────────

describe('buildPrompt', () => {
  it('contains NEGÓCIO section with Segmento and Ticket Médio', () => {
    const prompt = buildPrompt(SAMPLE_FORM)
    expect(prompt).toContain('## NEGÓCIO')
    expect(prompt).toContain('educacao')
    expect(prompt).toContain('R$')
  })

  it('contains PÚBLICO section', () => {
    const prompt = buildPrompt(SAMPLE_FORM)
    expect(prompt).toContain('## PÚBLICO')
  })

  it('contains OBJETIVO E ORÇAMENTO section with orcamento', () => {
    const prompt = buildPrompt(SAMPLE_FORM)
    expect(prompt).toContain('## OBJETIVO E ORÇAMENTO')
    expect(prompt).toContain('vendas')
  })

  it('includes MODO AVANÇADO section only when advanced fields are filled', () => {
    const promptWithout = buildPrompt(SAMPLE_FORM)
    expect(promptWithout).not.toContain('## MODO AVANÇADO')

    const promptWith = buildPrompt({ ...SAMPLE_FORM, contextoAdicional: 'lançamento sazonal' })
    expect(promptWith).toContain('## MODO AVANÇADO')
    expect(promptWith).toContain('lançamento sazonal')
  })
})

// ── localFallback ────────────────────────────────────────────

describe('localFallback', () => {
  it('returns a valid Plano de Mídia with all required keys', () => {
    const result = localFallback(SAMPLE_FORM)
    expect(result).toHaveProperty('diagnostico.viabilidade')
    expect(result).toHaveProperty('plataformas')
    expect(result).toHaveProperty('cenarios.conservador')
    expect(result).toHaveProperty('cenarios.moderado')
    expect(result).toHaveProperty('cenarios.ousado')
    expect(result).toHaveProperty('kpis')
    expect(result).toHaveProperty('proximosPassos')
  })

  it('platform percentages sum to 100', () => {
    const result = localFallback(SAMPLE_FORM)
    const total = result.plataformas.reduce((sum, p) => sum + p.percentual, 0)
    expect(total).toBe(100)
  })

  it('uses B2B distribution when b2bOuB2c is b2b', () => {
    const result = localFallback({ ...SAMPLE_FORM, b2bOuB2c: 'b2b' })
    const linkedin = result.plataformas.find(p => p.nome === 'LinkedIn Ads')
    expect(linkedin).toBeDefined()
    const total = result.plataformas.reduce((sum, p) => sum + p.percentual, 0)
    expect(total).toBe(100)
  })

  it('returns max 2 platforms when orcamento < R$1.500', () => {
    const result = localFallback({ ...SAMPLE_FORM, b2bOuB2c: 'b2c', orcamento: 800 })
    expect(result.plataformas.length).toBeLessThanOrEqual(2)
  })

  it('uses young audience distribution for faixaEtaria 18_24', () => {
    const result = localFallback({ ...SAMPLE_FORM, faixaEtaria: '18_24', orcamento: 3000 })
    const tiktok = result.plataformas.find(p => p.nome === 'TikTok Ads')
    expect(tiktok).toBeDefined()
  })
})

// ── callWithFallback ─────────────────────────────────────────

describe('callWithFallback', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('calls primary model llama-3.3-70b-versatile first', async () => {
    const plano = localFallback(SAMPLE_FORM)
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ choices: [{ message: { content: JSON.stringify(plano) } }] }),
    })

    await callWithFallback(buildPrompt(SAMPLE_FORM), 'sk-test', SAMPLE_FORM)
    const body = JSON.parse(fetch.mock.calls[0][1].body)
    expect(body.model).toBe('llama-3.3-70b-versatile')
  })

  it('falls back to llama-3.1-8b-instant when primary returns error', async () => {
    const plano = localFallback(SAMPLE_FORM)
    fetch
      .mockResolvedValueOnce({ ok: false, status: 500 })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ choices: [{ message: { content: JSON.stringify(plano) } }] }),
      })

    const result = await callWithFallback(buildPrompt(SAMPLE_FORM), 'sk-test', SAMPLE_FORM)
    expect(fetch).toHaveBeenCalledTimes(2)
    const secondBody = JSON.parse(fetch.mock.calls[1][1].body)
    expect(secondBody.model).toBe('llama-3.1-8b-instant')
    expect(result).toHaveProperty('plataformas')
  })

  it('activates local fallback when both models fail', async () => {
    fetch
      .mockResolvedValueOnce({ ok: false, status: 500 })
      .mockResolvedValueOnce({ ok: false, status: 503 })

    const result = await callWithFallback(buildPrompt(SAMPLE_FORM), 'sk-test', SAMPLE_FORM)
    expect(result).toHaveProperty('cenarios.conservador')
    expect(result).toHaveProperty('cenarios.moderado')
    expect(result).toHaveProperty('cenarios.ousado')
    const total = result.plataformas.reduce((sum, p) => sum + p.percentual, 0)
    expect(total).toBe(100)
  })

  it('uses local fallback when both models fail with provided key', async () => {
    fetch
      .mockResolvedValueOnce({ ok: false, status: 500 })
      .mockResolvedValueOnce({ ok: false, status: 503 })

    const result = await callWithFallback(buildPrompt(SAMPLE_FORM), 'sk-only-key', SAMPLE_FORM)
    expect(result).toHaveProperty('plataformas')
  })

  it('parses valid JSON response and maps it to Plano de Mídia', async () => {
    const mockPlano = { ...localFallback(SAMPLE_FORM), analise: 'Análise personalizada da IA.' }
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ choices: [{ message: { content: JSON.stringify(mockPlano) } }] }),
    })

    const result = await callWithFallback(buildPrompt(SAMPLE_FORM), 'sk-test', SAMPLE_FORM)
    expect(result.analise).toBe('Análise personalizada da IA.')
    expect(result.plataformas).toEqual(mockPlano.plataformas)
  })
})
