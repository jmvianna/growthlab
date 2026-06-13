const KEY = 'growthlab_history'
const MAX = 5

const SEGMENTO_LABELS = {
  educacao:       'Educação / Infoprodutos',
  moda:           'Moda e vestuário',
  saude:          'Saúde e bem-estar',
  beleza:         'Beleza e cosméticos',
  alimentacao:    'Alimentação / Food',
  tecnologia:     'Tecnologia / SaaS',
  financas:       'Finanças e investimentos',
  servicos_locais:'Serviços locais',
  imoveis:        'Imóveis',
  b2b:            'B2B / Empresas',
  ecommerce:      'E-commerce geral',
  entretenimento: 'Entretenimento',
  outro:          'Outro',
}

export function saveSimulation(formData, planoDeMidia) {
  const plataformas = planoDeMidia?.plataformas || []
  const top = plataformas.reduce((best, p) => (!best || p.percentual > best.percentual) ? p : best, null)

  const entry = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    formData: { ...formData },
    summary: {
      segmento: formData.segmento,
      segmentoLabel: SEGMENTO_LABELS[formData.segmento] || formData.segmento || 'Desconhecido',
      orcamento: formData.orcamento,
      canalPrincipal: top?.nome || '—',
      canalCor: top?.cor || '#94BACC',
    },
  }

  try {
    const prev = JSON.parse(localStorage.getItem(KEY) || '[]')
    const updated = [entry, ...prev].slice(0, MAX)
    localStorage.setItem(KEY, JSON.stringify(updated))
    return updated
  } catch {
    return []
  }
}

export function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}
