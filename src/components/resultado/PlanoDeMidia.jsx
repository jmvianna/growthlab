import Diagnostico from './Diagnostico'
import MixMidia from './MixMidia'
import AnaliseEstrategica from './AnaliseEstrategica'
import KPIs from './KPIs'
import Cenarios from './Cenarios'
import ProjecaoAprendizado from './ProjecaoAprendizado'
import FunilConversao from './FunilConversao'
import ProximosPassos from './ProximosPassos'
import Alertas from './Alertas'
import BenchmarkSegmento from './BenchmarkSegmento'

export default function PlanoDeMidia({ plano }) {
  if (!plano) return null

  const blocks = [
    { key: 'diagnostico',  node: <Diagnostico diagnostico={plano.diagnostico} /> },
    { key: 'mix',          node: <MixMidia plataformas={plano.plataformas} /> },
    { key: 'analise',      node: <AnaliseEstrategica analise={plano.analise} /> },
    { key: 'kpis',         node: <KPIs kpis={plano.kpis} /> },
    { key: 'cenarios',     node: <Cenarios cenarios={plano.cenarios} /> },
    { key: 'projecao',     node: <ProjecaoAprendizado projecaoMeses={plano.projecaoMeses} /> },
    { key: 'funil',        node: <FunilConversao funnelDistribuicao={plano.funnelDistribuicao} /> },
    { key: 'passos',       node: <ProximosPassos passos={plano.proximosPassos} /> },
    plano.alertas?.length > 0
      ? { key: 'alertas',  node: <Alertas alertas={plano.alertas} /> }
      : null,
    { key: 'benchmark',    node: <BenchmarkSegmento benchmark={plano.benchmarkSegmento} /> },
  ].filter(Boolean)

  const printDate = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })

  return (
    <div className="resultado">
      <div className="resultado__print-title">
        GrowthLab — Plano de Mídia · {printDate}
      </div>
      <div className="resultado__header">
        <div>
          <h2 className="resultado__title">Plano de mídia recomendado</h2>
          <p className="resultado__subtitle">Baseado em benchmarks reais do mercado brasileiro</p>
        </div>
        <button
          type="button"
          className="btn-save-plano"
          onClick={() => window.print()}
        >
          Salvar plano ↓
        </button>
      </div>

      <div className="resultado__blocks">
        {blocks.map(({ key, node }, i) => (
          <div
            key={key}
            className="result-block"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            {node}
          </div>
        ))}
      </div>

    </div>
  )
}
