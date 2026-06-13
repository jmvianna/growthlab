import { test, expect } from '@playwright/test'

// Minimal valid Plano de Mídia for API mock
const MOCK_PLANO = {
  diagnostico: {
    viabilidade: 'alta',
    justificativa: 'Perfil viável com bom potencial de retorno. Continue com o plano recomendado.',
  },
  cpaMaximo: 'R$ 255,00',
  plataformas: [
    {
      nome: 'Meta Ads', emoji: '📘', cor: '#1877f2',
      percentual: 60, valorMensal: 1800,
      motivo: 'Bom canal para descoberta.',
      cpmEstimado: 'R$ 15', cpcEstimado: 'R$ 2', melhorPara: 'Descoberta',
    },
    {
      nome: 'Google Ads', emoji: '🔍', cor: '#4285f4',
      percentual: 40, valorMensal: 1200,
      motivo: 'Alta intenção de compra.',
      cpmEstimado: 'R$ 25', cpcEstimado: 'R$ 4', melhorPara: 'Conversão',
    },
  ],
  analise: 'Análise estratégica personalizada para o negócio de educação.',
  kpis: {
    roiEstimado: '45%', cpaMedio: 'R$ 280',
    conversoes3m: '30', alcanceEstimado: '150.000',
  },
  cenarios: {
    conservador: { investimento: 'R$ 2.100', leads: '21', clientes: '6',  roi: '35%' },
    moderado:    { investimento: 'R$ 3.000', leads: '30', clientes: '9',  roi: '45%' },
    ousado:      { investimento: 'R$ 4.500', leads: '45', clientes: '14', roi: '60%' },
  },
  projecaoMeses: [
    { mes: 1, descricao: 'Aprendizado', leads: 6,  cpa: 350, nota: 'Fase de testes inicial.' },
    { mes: 2, descricao: 'Otimizacao',  leads: 9,  cpa: 280, nota: 'Otimizações começam.' },
    { mes: 3, descricao: 'Escala',      leads: 10, cpa: 255, nota: 'Escala sustentável.' },
  ],
  funnelDistribuicao: {
    alcance: { numero: '150.000', plataformas: ['Meta Ads', 'Google Ads'] },
    cliques: { numero: '15.000',  plataformas: ['Meta Ads', 'Google Ads'] },
    leads:   { numero: '90',      plataformas: ['Meta Ads'] },
    vendas:  { numero: '27',      plataformas: ['Meta Ads'] },
  },
  funnelEtapas: {
    topo:  ['Meta Ads', 'Google Ads'],
    meio:  ['Meta Ads'],
    fundo: ['Meta Ads'],
  },
  proximosPassos: [
    'Configure o pixel no site antes de subir as campanhas.',
    'Crie ao menos 3 criativos diferentes para Meta Ads.',
    'Defina os públicos no gerenciador de anúncios.',
    'Monitore os KPIs semanalmente e ajuste criativos de baixo CTR.',
  ],
  alertas: [],
  checklistPreCampanha: [
    'Site funcionando com carregamento < 3s',
    'Pixel de rastreamento instalado e testado',
  ],
  benchmarkSegmento: {
    cplMedio: 'R$ 90', cpcMedio: 'R$ 2,50',
    cpmMedio: 'R$ 18', taxaConversaoMedia: '2%',
  },
}

async function mockGroqApi(page) {
  await page.route('**/openai/v1/chat/completions', route =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        choices: [{ message: { content: JSON.stringify(MOCK_PLANO) } }],
      }),
    })
  )
}

async function fillRequiredFields(page) {
  await page.locator('select').nth(0).selectOption('educacao')
  await page.locator('select').nth(1).selectOption('produto_digital')
  await page.locator('input[placeholder="R$ 0,00"]').fill('100000')
  await page.locator('select').nth(2).selectOption('20_35')
  await page.locator('input[placeholder="Ex: 10"]').fill('5')
  await page.locator('select').nth(3).selectOption('crescimento')
  await page.getByText('🛒 Vendas diretas').click()
  // orcamento slider defaults to 500 — already valid

}

test.describe('Simulator E2E', () => {
  test('preencher campos obrigatórios → submeter → Plano de Mídia aparece com Diagnóstico, Mix de Mídia e 3 Cenários', async ({ page }) => {
    await mockGroqApi(page)
    await page.goto('/')

    await fillRequiredFields(page)

    // Submit
    await page.getByRole('button', { name: /Gerar minha recomendação/i }).click()

    // Wait for resultado to appear
    await expect(page.locator('.resultado')).toBeVisible({ timeout: 15000 })

    // Diagnóstico
    await expect(page.locator('.diagnostico__badge')).toBeVisible()
    await expect(page.locator('.diagnostico__badge')).toContainText('Viabilidade Alta')

    // Mix de Mídia
    await expect(page.locator('.mix-midia')).toBeVisible()
    await expect(page.locator('.mix-midia__row').first()).toBeVisible()

    // 3 Cenários com os nomes corretos
    await expect(page.locator('.cenarios')).toBeVisible()
    await expect(page.locator('.cenario-card__title').nth(0)).toHaveText('Conservador')
    await expect(page.locator('.cenario-card__title').nth(1)).toHaveText('Moderado')
    await expect(page.locator('.cenario-card__title').nth(2)).toHaveText('Ousado')
  })

  test('Projeção de Performance no hero atualiza após submissão', async ({ page }) => {
    await mockGroqApi(page)
    await page.goto('/')

    // Hero starts with data-has-result="false"
    await expect(page.locator('#inicio')).toHaveAttribute('data-has-result', 'false')

    await fillRequiredFields(page)
    await page.getByRole('button', { name: /Gerar minha recomendação/i }).click()

    // After result loads, hero gets data-has-result="true"
    await expect(page.locator('.resultado')).toBeVisible({ timeout: 15000 })
    await expect(page.locator('#inicio')).toHaveAttribute('data-has-result', 'true')
  })

  test('Simulação salva no histórico após submissão e pode ser recarregada', async ({ page }) => {
    await mockGroqApi(page)
    await page.goto('/')

    // Clear any existing history
    await page.evaluate(() => localStorage.removeItem('growthlab_history'))

    await fillRequiredFields(page)
    await page.getByRole('button', { name: /Gerar minha recomendação/i }).click()
    await expect(page.locator('.resultado')).toBeVisible({ timeout: 15000 })

    // History should have 1 entry with correct segmento
    const history = await page.evaluate(() => JSON.parse(localStorage.getItem('growthlab_history') || '[]'))
    expect(history.length).toBe(1)
    expect(history[0].summary.segmento).toBe('educacao')
    expect(history[0].formData.orcamento).toBeGreaterThan(0)

    // Open history modal via clock icon
    await page.getByLabel('Ver histórico de simulações').click()
    await expect(page.locator('.historico-modal')).toBeVisible()

    // Reload the saved simulation
    await page.getByRole('button', { name: /Recarregar/i }).first().click()

    // Modal should close after reload
    await expect(page.locator('.historico-modal')).not.toBeVisible()
  })

  test('Mobile 375px: formulário completo → submissão → Plano de Mídia visível sem overflow', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await mockGroqApi(page)
    await page.goto('/')

    await fillRequiredFields(page)
    await page.getByRole('button', { name: /Gerar minha recomendação/i }).click()
    await expect(page.locator('.resultado')).toBeVisible({ timeout: 15000 })

    // Scroll resultado into view, then verify it fits within the viewport width
    await page.locator('.resultado').scrollIntoViewIfNeeded()
    const box = await page.locator('.resultado').boundingBox()
    expect(box).not.toBeNull()
    expect(box.width).toBeGreaterThan(0)
    expect(box.x).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width).toBeLessThanOrEqual(390) // 375px + small scroll padding tolerance
  })
})
