import { useState, useEffect } from 'react'
import { Term } from '../Tooltip'
import { IconTrendUp } from '../Icons'

function useAnimatedValue(targetStr, duration = 1500) {
  const [display, setDisplay] = useState('0')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!targetStr || targetStr === '—') { setDisplay(targetStr || '—'); setDone(true); return }
    const clean = String(targetStr).replace(/\./g, '').replace(',', '.')
    const target = parseFloat(clean.replace(/[^0-9.]/g, '')) || 0
    if (!target) { setDisplay(targetStr); setDone(true); return }

    let frameId
    let startTime = null
    const step = (ts) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const cur = Math.round(eased * target)
      setDisplay(String(targetStr).replace(/[\d.,]+/, cur.toLocaleString('pt-BR')))
      if (progress < 1) frameId = requestAnimationFrame(step)
      else { setDisplay(targetStr); setDone(true) }
    }
    frameId = requestAnimationFrame(step)
    return () => { if (frameId) cancelAnimationFrame(frameId) }
  }, [targetStr, duration])

  return done ? targetStr : display
}

function KpiCell({ value, label }) {
  const animated = useAnimatedValue(value)
  return (
    <div className="kpi-cell">
      <div className="kpi-cell__value mono">{animated}</div>
      <div className="kpi-cell__label">{label}</div>
    </div>
  )
}

export default function KPIs({ kpis }) {
  if (!kpis) return null
  return (
    <div className="result-card kpis">
      <h3 className="result-card__title">
        <IconTrendUp size={18} color="#1D9BC7" style={{ verticalAlign: 'middle', marginRight: 6 }} />
        KPIs Projetados
      </h3>
      <div className="kpis__grid">
        <KpiCell value={kpis.roiEstimado}      label={<><Term id="ROI">ROI</Term> Estimado</>} />
        <KpiCell value={kpis.cpaMedio}         label={<><Term id="CPA">CPA</Term> Médio</>} />
        <KpiCell value={kpis.conversoes3m}     label="Conversões (3 meses)" />
        <KpiCell value={kpis.alcanceEstimado}  label="Alcance Estimado" />
      </div>
    </div>
  )
}
