const PILLS = [
  'Intenção de compra', 'Estágio do negócio', 'Verba disponível',
  'Objetivo principal', 'Comportamento do público', 'Presença digital',
  'Ticket médio', 'Ciclo de compra', 'Autoridade da marca',
  'Histórico de anúncios', 'Criativos disponíveis', 'Fase do funil',
  'Base de Remarketing', 'Concorrência do segmento',
  'Maturidade digital', 'Meta de clientes',
]

export default function WhatWeAnalyze() {
  return (
    <section id="parametros" className="what-we-analyze fade-up">
      <div className="what-we-analyze__inner">
        <h2 className="what-we-analyze__title">O que a calculadora analisa</h2>
        <div className="what-we-analyze__pills" role="list">
          {PILLS.map(pill => (
            <span key={pill} className="what-we-analyze__pill" role="listitem">
              {pill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
