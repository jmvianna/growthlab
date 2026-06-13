import { formatBRL } from '../../utils/calculos'
import { IconBarChart } from '../Icons'
import CanvasBar from '../graficos/CanvasBar'

const PASTELS = ['#82C8DE', '#F4A898', '#88CBA4']

function PlatformRow({ platform, index }) {
  const pastel = PASTELS[index % PASTELS.length]
  return (
    <div className="mix-midia__row">
      <div className="mix-midia__name">
        <span
          aria-hidden="true"
          style={{ display: 'inline-block', width: 10, height: 10, borderRadius: '50%', background: pastel, flexShrink: 0 }}
        />
        <span>{platform.nome}</span>
      </div>
      <CanvasBar color={pastel} percentual={platform.percentual} index={index} />
      <span className="mix-midia__pct">{platform.percentual}%</span>
      <span className="mix-midia__value mono">{formatBRL(platform.valorMensal)}</span>
    </div>
  )
}

export default function MixMidia({ plataformas }) {
  if (!plataformas?.length) return null
  const total = plataformas.reduce((s, p) => s + (p.valorMensal || 0), 0)

  return (
    <div className="result-card mix-midia">
      <h3 className="result-card__title">
        <IconBarChart size={18} color="#1D9BC7" style={{ verticalAlign: 'middle', marginRight: 6 }} />
        Alocação de Investimento
      </h3>
      <div className="mix-midia__rows">
        {plataformas.map((p, i) => (
          <PlatformRow key={p.nome} platform={p} index={i} />
        ))}
        <div className="mix-midia__total">
          <span>Total</span>
          <span className="mono">{formatBRL(total)}</span>
        </div>
      </div>
    </div>
  )
}
