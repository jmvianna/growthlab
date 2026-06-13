import GraficoLinha from './graficos/GraficoLinha'
import GraficoRosca from './graficos/GraficoRosca'

function HandDrawnStar({ style }) {
  return (
    <svg className="deco-star" width="40" height="40" viewBox="0 0 40 40" fill="none" style={style} aria-hidden="true">
      <path
        d="M20 4 L22.9 14.2 L33.5 14.2 L25.3 20.6 L28.2 30.8 L20 24.4 L11.8 30.8 L14.7 20.6 L6.5 14.2 L17.1 14.2 Z"
        stroke="#EB6C55" strokeWidth="1.5" strokeLinejoin="round" fill="none"
        style={{ strokeDasharray: '2 1' }}
      />
    </svg>
  )
}

function WavyUnderline() {
  return (
    <svg viewBox="0 0 200 12" style={{ width: '100%', maxWidth: 320, display: 'block', marginTop: -4 }} aria-hidden="true">
      <path
        d="M2 6 Q20 2 38 6 Q56 10 74 6 Q92 2 110 6 Q128 10 146 6 Q164 2 182 6 Q196 9 198 6"
        stroke="#EB6C55" strokeWidth="3" fill="none" opacity="0.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

function CurvedArrow() {
  return (
    <svg
      className="deco-arrow"
      style={{ position: 'absolute', right: -32, top: 40, display: 'none' }}
      width="60" height="80" viewBox="0 0 60 80" fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 10 Q50 10 50 40 Q50 65 30 70"
        stroke="#2A4D4B" strokeWidth="2.5" fill="none" strokeLinecap="round"
      />
      <path d="M22 65 L30 72 L36 63" stroke="#2A4D4B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  )
}

export default function Hero({ planoDeMidia }) {
  const handleSimularClick = (e) => {
    e.preventDefault()
    const target = document.querySelector('#simulador')
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  const kpis = planoDeMidia?.kpis
  const heroKpis = [
    { value: kpis?.roiEstimado    || '150%',          label: 'ROI Estimado' },
    { value: kpis?.cpaMedio       || 'R$ 2,00',       label: 'CPA Médio' },
    { value: kpis?.conversoes3m   || '10%',           label: 'Leads/Conversões' },
    { value: kpis?.alcanceEstimado|| '100.000 pessoas', label: 'Alcance Estimado' },
  ]

  return (
    <section id="inicio" className="hero paper-texture dot-grid" data-has-result={planoDeMidia ? 'true' : 'false'}>
      <HandDrawnStar style={{ top: 120, right: '12%' }} />
      <HandDrawnStar style={{ top: 200, right: '8%', width: 28, height: 28, opacity: 0.35 }} />

      <div className="hero__inner">
        <div className="hero__left">
          <div>
            <h1 className="hero__title">
              Invista melhor no seu tráfego e monte um portfólio de{' '}
              <span>mídia ideal.</span>
            </h1>
          </div>

          <p className="hero__subtitle">
            Nossa calculadora analisa seu produto, público, objetivo e orçamento para
            recomendar os melhores canais de anúncio e a proporção ideal de
            investimento — com base em dados reais do mercado brasileiro.
          </p>

          <div>
            <button className="btn-primary" onClick={handleSimularClick}>
              Calcular meu mix de mídia →
            </button>
          </div>

          <div className="hero__microbadges">
            {['✓ 100% gratuito', '✓ Resultado em segundos', '✓ Sem cadastro', '✓ Dados reais'].map(t => (
              <span key={t} className="hero__microbadge">{t}</span>
            ))}
          </div>
        </div>

        <div className="hero__right">
          <div className="hero__chart-card" style={{ position: 'relative' }}>
            <div
              className="postit postit--yellow"
              style={{ top: -14, right: 16 }}
            >
              mix recomendado! ✓
            </div>
            <p className="hero__chart-label">Performance projetada (12 meses)</p>
            <GraficoLinha planoDeMidia={planoDeMidia} />
          </div>

          <div className="hero__chart-card">
            <p className="hero__chart-label">Distribuição do investimento</p>
            <GraficoRosca planoDeMidia={planoDeMidia} />
          </div>

          <div className="hero__kpis" style={{ position: 'relative' }}>
            {heroKpis.map(({ value, label }) => (
              <div key={label} className="hero__kpi">
                <div className="hero__kpi-value mono">{value}</div>
                <div className="hero__kpi-label">{label}</div>
              </div>
            ))}
          </div>

          <div className="hero__credibility">
            ✓ Plano baseado em dados reais de mercado e nas melhores práticas de mídia paga
          </div>
        </div>
      </div>
    </section>
  )
}
