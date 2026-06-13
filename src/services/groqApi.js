import { cpaMaximo, investimentoMinimo, MARGEM_MAP, formatBRL, centsToReais } from '../utils/calculos'

const PRIMARY_MODEL = 'llama-3.3-70b-versatile'
const FALLBACK_MODEL = 'llama-3.1-8b-instant'
const API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const TIMEOUT_MS = 15000

export const SYSTEM_PROMPT = `Você é um especialista sênior em mídia paga e performance marketing no Brasil com 10+ anos de experiência e mais de 500 campanhas gerenciadas. Analise o perfil do negócio e retorne APENAS um JSON válido, sem markdown nem texto extra, com este schema exato:
{
  "diagnostico": {
    "viabilidade": "alta" | "media" | "baixa",
    "justificativa": "string (2 frases honestas)"
  },
  "cpaMaximo": "string (valor em R$)",
  "plataformas": [
    {
      "nome": "string",
      "emoji": "string",
      "cor": "string (hex)",
      "percentual": number,
      "valorMensal": number,
      "motivo": "string (2-3 frases estratégicas)",
      "cpmEstimado": "string",
      "cpcEstimado": "string",
      "melhorPara": "string"
    }
  ],
  "analise": "string (4-6 linhas estratégicas, linguagem clara)",
  "kpis": {
    "roiEstimado": "string",
    "cpaMedio": "string",
    "conversoes3m": "string",
    "alcanceEstimado": "string"
  },
  "cenarios": {
    "conservador": { "investimento": "string", "leads": "string", "clientes": "string", "roi": "string" },
    "moderado":    { "investimento": "string", "leads": "string", "clientes": "string", "roi": "string" },
    "ousado":      { "investimento": "string", "leads": "string", "clientes": "string", "roi": "string" }
  },
  "projecaoMeses": [
    { "mes": 1, "descricao": "Aprendizado", "leads": number, "cpa": number, "nota": "string" },
    { "mes": 2, "descricao": "Otimizacao",  "leads": number, "cpa": number, "nota": "string" },
    { "mes": 3, "descricao": "Escala",      "leads": number, "cpa": number, "nota": "string" }
  ],
  "funnelDistribuicao": {
    "alcance": { "numero": "string", "plataformas": ["string"] },
    "cliques": { "numero": "string", "plataformas": ["string"] },
    "leads":   { "numero": "string", "plataformas": ["string"] },
    "vendas":  { "numero": "string", "plataformas": ["string"] }
  },
  "funnelEtapas": { "topo": ["string"], "meio": ["string"], "fundo": ["string"] },
  "proximosPassos": ["string (4-5 itens acionáveis e específicos)"],
  "alertas": ["string (0-3 riscos reais, pode ser array vazio)"],
  "checklistPreCampanha": ["string (5-6 itens do que preparar)"],
  "benchmarkSegmento": {
    "cplMedio": "string", "cpcMedio": "string",
    "cpmMedio": "string", "taxaConversaoMedia": "string"
  }
}
Regras obrigatórias:
- Percentuais somam exatamente 100
- Ordene plataformas da maior para menor percentual
- Inclua de 2 a 5 plataformas (somente as relevantes)
- Orçamento < R$1.500: máximo 2 plataformas
- LinkedIn apenas se B2B E ticket > R$500
- TikTok apenas se público até 35 anos OU produto visual
- Se CAC e LTV não informados: estimar com base no segmento e ticket
- CPM/CPC devem refletir benchmarks reais do mercado BR (2024-2025)
- Os cenários se chamam conservador, moderado e ousado (não realista/otimista)
- Linguagem acessível, sem jargão excessivo`

export function buildPrompt(data) {
  const ticket = centsToReais(data.ticketMedioCents)
  const margemNum = MARGEM_MAP[data.margemLucro] || 0
  const cpa = cpaMaximo(ticket, margemNum)
  const meta = parseInt(data.metaClientes) || 0
  const invMin = investimentoMinimo(meta, cpa)

  const lines = [
    '## NEGÓCIO',
    `Segmento: ${data.segmento}${data.segmento === 'outro' && data.segmentoOutro ? ` — ${data.segmentoOutro}` : ''}`,
    `Tipo de negócio: ${data.tipoNegocio}`,
    `Ticket médio: ${formatBRL(ticket)}`,
    `Margem de lucro: ${data.margemLucro}`,
    `Meta de clientes/mês: ${data.metaClientes}`,
    `Estágio do negócio: ${data.estagioNegocio}`,
    `CPA máximo calculado: ${formatBRL(cpa)}`,
    `Investimento mínimo estimado: ${formatBRL(invMin)}`,
    '',
    '## PÚBLICO',
    data.faixaEtaria       ? `Faixa etária: ${data.faixaEtaria}` : null,
    data.genero            ? `Gênero: ${data.genero}` : null,
    data.cicloCompra       ? `Ciclo de compra: ${data.cicloCompra}` : null,
    data.b2bOuB2c          ? `B2B ou B2C: ${data.b2bOuB2c}` : null,
    data.criativos?.length ? `Criativos disponíveis: ${data.criativos.join(', ')}` : 'Criativos disponíveis: não informado',
    data.conscienciaMarca  ? `Consciência de marca: ${data.conscienciaMarca}` : null,
    data.temSite !== null  ? `Tem site/landing page: ${data.temSite ? 'Sim' : 'Não'}` : null,
    data.temPixel          ? `Pixel instalado: ${data.temPixel}` : null,
    '',
    '## OBJETIVO E ORÇAMENTO',
    `Objetivo principal: ${data.objetivo}`,
    data.prazoCampanha     ? `Prazo da campanha: ${data.prazoCampanha}` : null,
    data.faseFunil         ? `Fase do funil prioritária: ${data.faseFunil}` : null,
    data.baseRemarketing   ? `Base de remarketing: ${data.baseRemarketing}` : null,
    data.historicoAnuncios ? `Histórico com anúncios: ${data.historicoAnuncios}` : null,
    `Orçamento mensal: ${formatBRL(data.orcamento)}`,
  ]

  const hasAdvanced = data.cacDesejado || data.ltv || data.contextoAdicional || data.localizacao
  if (hasAdvanced) {
    lines.push('', '## MODO AVANÇADO')
    if (data.cacDesejado)       lines.push(`CAC desejado: R$ ${data.cacDesejado}`)
    if (data.ltv)               lines.push(`LTV estimado: R$ ${data.ltv}`)
    if (data.margemPercentual)  lines.push(`Margem percentual: ${data.margemPercentual}%`)
    if (data.localizacao)       lines.push(`Localização do público: ${data.localizacao}`)
    if (data.contextoAdicional) lines.push(`Contexto adicional: ${data.contextoAdicional}`)
  }

  return lines.filter(Boolean).join('\n')
}

const DEFAULT_API_KEY = import.meta.env.VITE_GROQ_API_KEY || ''

async function callGroq(userPrompt, apiKey, model) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt },
        ],
        max_tokens: 2000,
        temperature: 0.3,
      }),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const json = await res.json()
    const text = json.choices?.[0]?.message?.content
    if (!text) throw new Error('Empty response from API')
    return JSON.parse(text)
  } finally {
    clearTimeout(timeoutId)
  }
}

export function localFallback(formData) {
  const ticket = centsToReais(formData.ticketMedioCents)
  const margemNum = MARGEM_MAP[formData.margemLucro] || 0
  const cpa = cpaMaximo(ticket, margemNum)
  const meta = parseInt(formData.metaClientes) || 0
  const invMin = investimentoMinimo(meta, cpa)
  const orcamento = formData.orcamento

  let plataformas
  if (formData.b2bOuB2c === 'b2b') {
    plataformas = [
      { nome: 'Google Ads',    emoji: '🔍', cor: '#4285f4', percentual: 45, motivo: 'Alta intenção de compra. Captura tomadores de decisão B2B em busca ativa por soluções.',         cpmEstimado: 'R$ 18–35', cpcEstimado: 'R$ 3–8',   melhorPara: 'Geração de leads qualificados' },
      { nome: 'LinkedIn Ads',  emoji: '💼', cor: '#0077b5', percentual: 35, motivo: 'Canal ideal para B2B. Segmentação por cargo, setor e empresa com precisão incomparável.',         cpmEstimado: 'R$ 35–80', cpcEstimado: 'R$ 8–20',  melhorPara: 'Decisores e compradores B2B' },
      { nome: 'Meta Ads',      emoji: '📘', cor: '#1877f2', percentual: 20, motivo: 'Remarketing e reconhecimento de marca para leads já impactados em outros canais.',                cpmEstimado: 'R$ 12–28', cpcEstimado: 'R$ 1,5–4', melhorPara: 'Remarketing e awareness B2B' },
    ]
  } else if (orcamento < 1500) {
    plataformas = [
      { nome: 'Meta Ads',   emoji: '📘', cor: '#1877f2', percentual: 65, motivo: 'Melhor custo-benefício para orçamentos menores. Segmentação versátil para descoberta e conversão.', cpmEstimado: 'R$ 12–28', cpcEstimado: 'R$ 1,5–4', melhorPara: 'Descoberta e conversão' },
      { nome: 'Google Ads', emoji: '🔍', cor: '#4285f4', percentual: 35, motivo: 'Captura intenção de compra ativa com investimento focado nas palavras-chave mais relevantes.',      cpmEstimado: 'R$ 18–35', cpcEstimado: 'R$ 2–6',   melhorPara: 'Intenção de compra' },
    ]
  } else if (['13_17', '18_24'].includes(formData.faixaEtaria)) {
    plataformas = [
      { nome: 'Meta Ads',    emoji: '📘', cor: '#1877f2', percentual: 40, motivo: 'Maior base de usuários jovens no Brasil. Reels e Stories com alto engajamento.',                    cpmEstimado: 'R$ 10–22', cpcEstimado: 'R$ 1–3',    melhorPara: 'Descoberta e branding' },
      { nome: 'TikTok Ads',  emoji: '🎵', cor: '#ff0050', percentual: 35, motivo: 'Plataforma dominante para público abaixo de 25 anos. Potencial de viralização orgânica.',           cpmEstimado: 'R$ 8–18',  cpcEstimado: 'R$ 0,8–2,5', melhorPara: 'Viralização e awareness' },
      { nome: 'Google Ads',  emoji: '🔍', cor: '#4285f4', percentual: 25, motivo: 'Complementa capturando intenção de compra quando o público já conhece o produto.',                  cpmEstimado: 'R$ 18–35', cpcEstimado: 'R$ 2–5',    melhorPara: 'Conversão direta' },
    ]
  } else {
    plataformas = [
      { nome: 'Meta Ads',     emoji: '📘', cor: '#1877f2', percentual: 40, motivo: 'Maior alcance e versatilidade para segmentação. Ideal para descoberta, remarketing e conversão.',   cpmEstimado: 'R$ 12–28', cpcEstimado: 'R$ 1,5–4', melhorPara: 'Descoberta, remarketing e conversão' },
      { nome: 'Google Ads',   emoji: '🔍', cor: '#4285f4', percentual: 35, motivo: 'Melhor canal para capturar quem já procura ativamente pelo produto.',                               cpmEstimado: 'R$ 18–35', cpcEstimado: 'R$ 2–6',   melhorPara: 'Intenção de compra ativa' },
      { nome: 'TikTok Ads',   emoji: '🎵', cor: '#ff0050', percentual: 15, motivo: 'Complementa a estratégia com conteúdo de descoberta a CPM baixo.',                                  cpmEstimado: 'R$ 8–18',  cpcEstimado: 'R$ 0,8–2,5', melhorPara: 'Awareness e descoberta' },
      { nome: 'YouTube Ads',  emoji: '▶️', cor: '#ff0000', percentual: 10, motivo: 'Vídeo de educação e demonstração de produto reforça consideração e confiança.',                     cpmEstimado: 'R$ 10–20', cpcEstimado: 'R$ 0,5–1,5', melhorPara: 'Educação e awareness' },
    ]
  }

  plataformas = plataformas.map(p => ({ ...p, valorMensal: Math.round(orcamento * p.percentual / 100) }))

  const viabilidade = invMin <= orcamento ? 'alta' : invMin <= orcamento * 1.5 ? 'media' : 'baixa'
  const justificativa = invMin <= orcamento
    ? `Com orçamento de ${formatBRL(orcamento)} e CPA máximo de ${formatBRL(cpa)}, o investimento está dimensionado para atingir a meta. Mantenha o acompanhamento semanal para otimizar rapidamente nos primeiros 30 dias.`
    : `O orçamento de ${formatBRL(orcamento)} está abaixo do investimento mínimo estimado de ${formatBRL(invMin)} para a meta de ${meta} clientes. Considere aumentar o orçamento ou reduzir a meta inicial.`

  const roiEst = cpa > 0 && ticket > 0
    ? `${Math.max(0, Math.round((ticket / (cpa * 1.1) - 1) * 100))}%`
    : '—'

  return {
    diagnostico: { viabilidade, justificativa },
    cpaMaximo: formatBRL(cpa),
    plataformas,
    analise: `Baseado no perfil de ${formData.segmento}, segmento ${formData.b2bOuB2c || 'B2C'}, com ticket de ${formatBRL(ticket)} e orçamento de ${formatBRL(orcamento)}/mês. As plataformas foram selecionadas com base no comportamento do seu público e objetivo de ${formData.objetivo}. Inicie testando os criativos nas 2 primeiras plataformas antes de distribuir o orçamento completo. O CPA máximo sustentável de ${formatBRL(cpa)} deve ser monitorado semanalmente.`,
    kpis: {
      roiEstimado: roiEst,
      cpaMedio: formatBRL(Math.round(cpa * 1.1)),
      conversoes3m: String(meta * 3),
      alcanceEstimado: Math.round(orcamento * 1000 / 20).toLocaleString('pt-BR'),
    },
    cenarios: {
      conservador: {
        investimento: formatBRL(Math.round(orcamento * 0.7)),
        leads:    String(Math.round(meta * 2.1)),
        clientes: String(Math.round(meta * 0.42)),
        roi:      roiEst,
      },
      moderado: {
        investimento: formatBRL(orcamento),
        leads:    String(meta * 3),
        clientes: String(Math.round(meta * 0.6)),
        roi:      roiEst,
      },
      ousado: {
        investimento: formatBRL(Math.round(orcamento * 1.5)),
        leads:    String(Math.round(meta * 4.5)),
        clientes: String(Math.round(meta * 0.9)),
        roi:      roiEst,
      },
    },
    projecaoMeses: [
      { mes: 1, descricao: 'Aprendizado', leads: Math.round(meta * 0.6), cpa: Math.round(cpa * 1.4), nota: 'Fase de testes — resultados abaixo do ideal são esperados e normais.' },
      { mes: 2, descricao: 'Otimizacao',  leads: Math.round(meta * 0.9), cpa: Math.round(cpa * 1.1), nota: 'Otimizações com base nos dados do mês 1 começam a aparecer.' },
      { mes: 3, descricao: 'Escala',      leads: meta,                   cpa: Math.round(cpa),        nota: 'Campanhas calibradas entram em ritmo de escala sustentável.' },
    ],
    funnelDistribuicao: {
      alcance: { numero: Math.round(orcamento * 50).toLocaleString('pt-BR'),    plataformas: plataformas.map(p => p.nome) },
      cliques: { numero: Math.round(orcamento * 5).toLocaleString('pt-BR'),     plataformas: plataformas.slice(0, 2).map(p => p.nome) },
      leads:   { numero: String(meta * 3),                                       plataformas: plataformas.slice(0, 2).map(p => p.nome) },
      vendas:  { numero: String(Math.round(meta * 0.6)),                         plataformas: plataformas.slice(0, 1).map(p => p.nome) },
    },
    funnelEtapas: {
      topo:  plataformas.map(p => p.nome),
      meio:  plataformas.filter(p => p.percentual >= 20).map(p => p.nome),
      fundo: plataformas.slice(0, 1).map(p => p.nome),
    },
    proximosPassos: [
      'Separe os criativos para cada canal antes de subir as campanhas.',
      'Defina públicos iniciais com base nos perfis dos seus melhores clientes atuais.',
      'Configure o pixel de rastreamento no site para habilitar campanhas de remarketing.',
      `Distribua o orçamento de ${formatBRL(orcamento)}/mês conforme as percentagens recomendadas acima.`,
      'Acompanhe as métricas semanalmente e troque criativos com CTR abaixo de 1%.',
    ],
    alertas: [
      ...(formData.temSite === false ? ['Sem site, campanhas de conversão e remarketing ficam limitadas. Crie uma landing page antes de anunciar.'] : []),
      ...(formData.temPixel === 'nao' ? ['Sem pixel instalado, a eficiência do remarketing é significativamente reduzida.'] : []),
    ],
    checklistPreCampanha: [
      'Site ou landing page funcionando com carregamento abaixo de 3 segundos',
      'Pixel de rastreamento instalado e testado',
      'Criativos (imagens/vídeos) aprovados e dentro das especificações de cada canal',
      'Conta de anúncios verificada e limite de crédito configurado',
      'UTMs configurados para rastrear cada canal separadamente',
      'Métricas de conversão (pixel ou tag) testadas e disparando corretamente',
    ],
    benchmarkSegmento: {
      cplMedio:            formatBRL(Math.round(cpa * 0.35)),
      cpcMedio:            'R$ 2–6',
      cpmMedio:            'R$ 12–28',
      taxaConversaoMedia:  '1,5–3%',
    },
  }
}

export async function callWithFallback(userPrompt, apiKey, formData) {
  const key = apiKey || DEFAULT_API_KEY
  if (key) {
    try {
      return await callGroq(userPrompt, key, PRIMARY_MODEL)
    } catch {
      try {
        return await callGroq(userPrompt, key, FALLBACK_MODEL)
      } catch {
        // both models failed — fall through to local fallback
      }
    }
  }
  return localFallback(formData)
}
