import { Term } from '../Tooltip'

export default function BenchmarkSegmento({ benchmark }) {
  if (!benchmark) return null
  const metrics = [
    { label: <><Term id="CPM">CPM</Term> Médio</>,               value: benchmark.cpmMedio },
    { label: <><Term id="CPC">CPC</Term> Médio</>,               value: benchmark.cpcMedio },
    { label: 'Taxa de Conversão Média', value: benchmark.taxaConversaoMedia },
  ]
  return (
    <div className="result-card benchmark">
      <h3 className="result-card__title">Benchmarks do Segmento</h3>
      <div className="benchmark__metrics">
        {metrics.map(({ label, value }) => (
          <div key={label} className="benchmark__metric">
            <div className="benchmark__metric-value mono">{value}</div>
            <div className="benchmark__metric-label">{label}</div>
          </div>
        ))}
      </div>
      <p className="benchmark__source">
        Dados de 500+ campanhas gerenciadas no Brasil (2023–2026)
      </p>
    </div>
  )
}
