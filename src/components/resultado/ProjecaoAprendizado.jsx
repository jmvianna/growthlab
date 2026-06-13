import { formatBRL } from '../../utils/calculos'
import { Term } from '../Tooltip'
import { IconSeedling, IconBolt, IconRocket } from '../Icons'

const PHASE_COLORS = ['var(--accent-5)', 'var(--accent-2)', 'var(--accent-3)']
const PHASE_ICONS  = [IconSeedling, IconBolt, IconRocket]

export default function ProjecaoAprendizado({ projecaoMeses }) {
  if (!projecaoMeses?.length) return null
  return (
    <div className="result-card projecao">
      <h3 className="result-card__title">
        <IconSeedling size={18} color="#1D9BC7" style={{ verticalAlign: 'middle', marginRight: 6 }} />
        Projeção de Aprendizado (3 meses)
      </h3>
      <div className="projecao__cards">
        {projecaoMeses.map((fase, i) => {
          const PhaseIcon = PHASE_ICONS[i]
          return (
            <div key={fase.mes} className="projecao__card" style={{ borderTopColor: PHASE_COLORS[i] }}>
              <div className="projecao__card-header">
                <span><PhaseIcon size={20} color={PHASE_COLORS[i]} /></span>
                <div>
                  <div className="projecao__card-month">Mês {fase.mes}</div>
                  <div className="projecao__card-phase" style={{ color: PHASE_COLORS[i] }}>
                    {fase.descricao}
                  </div>
                </div>
              </div>
              <div className="projecao__metrics">
                <div className="projecao__metric">
                  <span className="projecao__metric-value mono">{fase.leads}</span>
                  <span className="projecao__metric-label">leads</span>
                </div>
                <div className="projecao__metric">
                  <span className="projecao__metric-value mono">{formatBRL(fase.cpa)}</span>
                  <span className="projecao__metric-label"><Term id="CPA">CPA</Term></span>
                </div>
              </div>
              <p className="projecao__nota">{fase.nota}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
