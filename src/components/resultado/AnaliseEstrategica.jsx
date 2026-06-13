import { IconRobot, IconSparkle } from '../Icons'

export default function AnaliseEstrategica({ analise }) {
  if (!analise) return null
  return (
    <div className="result-card analise">
      <div className="result-card__title-row">
        <h3 className="result-card__title">
          <IconRobot size={18} color="#1D9BC7" style={{ verticalAlign: 'middle', marginRight: 6 }} />
          Análise Estratégica
        </h3>
        <span className="ai-badge">
          <IconSparkle size={13} color="#EA6D56" style={{ verticalAlign: 'middle', marginRight: 3 }} />
          Gerado por IA
        </span>
      </div>
      <p className="analise__text">{analise}</p>
    </div>
  )
}
