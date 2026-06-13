import { Term } from '../Tooltip'
import { IconShield, IconBarChart, IconRocket, IconTarget } from '../Icons'

const CONFIG = {
  conservador: {
    label: 'Conservador',
    Icon:  IconShield,
    color: '#1D9BC7',
    bg:    'rgba(107,107,90,0.07)',
    border:'rgba(107,107,90,0.2)',
    labelColor: 'var(--text-muted)',
  },
  moderado: {
    label: 'Moderado',
    Icon:  IconBarChart,
    color: '#1D9BC7',
    bg:    'rgba(148,186,204,0.15)',
    border:'rgba(148,186,204,0.4)',
    labelColor: 'var(--accent-4)',
  },
  ousado: {
    label: 'Ousado',
    Icon:  IconRocket,
    color: '#EA6D56',
    bg:    'rgba(235,108,85,0.07)',
    border:'rgba(235,108,85,0.25)',
    labelColor: 'var(--accent-1)',
  },
}

function CenarioCard({ id, cenario }) {
  const cfg = CONFIG[id]
  if (!cfg || !cenario) return null
  return (
    <div
      className="cenario-card"
      style={{ background: cfg.bg, borderColor: cfg.border }}
    >
      <div className="cenario-card__header" style={{ color: cfg.labelColor }}>
        <cfg.Icon size={18} color={cfg.color} />
        <span className="cenario-card__title">{cfg.label}</span>
      </div>
      <div className="cenario-card__rows">
        <div className="cenario-card__row">
          <span>Investimento</span>
          <strong className="mono">{cenario.investimento}</strong>
        </div>
        <div className="cenario-card__row">
          <span>Leads</span>
          <strong className="mono">{cenario.leads}</strong>
        </div>
        <div className="cenario-card__row">
          <span>Clientes</span>
          <strong className="mono">{cenario.clientes}</strong>
        </div>
        <div className="cenario-card__row">
          <span><Term id="ROI">ROI</Term> est.</span>
          <strong className="mono">{cenario.roi}</strong>
        </div>
      </div>
    </div>
  )
}

export default function Cenarios({ cenarios }) {
  if (!cenarios) return null
  return (
    <div className="result-card cenarios">
      <h3 className="result-card__title">
        <IconTarget size={18} color="#EA6D56" style={{ verticalAlign: 'middle', marginRight: 6 }} />
        3 Cenários de Resultado
      </h3>
      <div className="cenarios__grid">
        <CenarioCard id="conservador" cenario={cenarios.conservador} />
        <CenarioCard id="moderado"    cenario={cenarios.moderado} />
        <CenarioCard id="ousado"      cenario={cenarios.ousado} />
      </div>
    </div>
  )
}
