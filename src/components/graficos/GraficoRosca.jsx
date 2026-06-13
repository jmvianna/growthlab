import { useRef, useEffect, useState, useCallback } from 'react'

const OUTER_R = 70
const INNER_R = 46
const GAP_RAD = (3 * Math.PI) / 180
const PASTELS = ['#82C8DE', '#F4A898', '#88CBA4']
const PLACEHOLDER = [
  { nome: 'Meta Ads',    cor: PASTELS[0], percentual: 60 },
  { nome: 'TikTok Ads', cor: PASTELS[1], percentual: 30 },
  { nome: 'Google Ads', cor: PASTELS[2], percentual: 10 },
]

function buildSlices(plano) {
  if (!plano?.plataformas?.length) return PLACEHOLDER
  return plano.plataformas.map((p, i) => ({ nome: p.nome, cor: PASTELS[i % PASTELS.length], percentual: p.percentual }))
}

function easeOut(t) { return 1 - (1 - t) * (1 - t) }

function drawDonut(canvas, slices, globalProgress, hoveredIdx) {
  const dpr = window.devicePixelRatio || 1
  const size = 160
  const pw = Math.round(size * dpr)
  if (canvas.width !== pw || canvas.height !== pw) {
    canvas.width = pw
    canvas.height = pw
  }

  const ctx = canvas.getContext('2d')
  ctx.save()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, size, size)

  const cx = size / 2, cy = size / 2
  const num = slices.length
  const stagger = Math.min(0.15, 0.9 / Math.max(num - 1, 1))
  const maxDelay = stagger * (num - 1)

  let startAngle = -Math.PI / 2

  slices.forEach((s, i) => {
    const totalSweep = (s.percentual / 100) * 2 * Math.PI
    const delay = stagger * i
    const dur = 1 - maxDelay
    const sp = Math.min(1, Math.max(0, (globalProgress - delay) / dur))
    const sweep = totalSweep * easeOut(sp)

    if (sweep > 0.001) {
      const expand = hoveredIdx === i ? 8 : 0
      ctx.beginPath()
      ctx.arc(cx, cy, OUTER_R + expand, startAngle + GAP_RAD / 2, startAngle + sweep - GAP_RAD / 2)
      ctx.arc(cx, cy, INNER_R, startAngle + sweep - GAP_RAD / 2, startAngle + GAP_RAD / 2, true)
      ctx.closePath()
      ctx.fillStyle = s.cor
      ctx.fill()
    }
    startAngle += totalSweep
  })

  // Center text fades in after halfway
  if (globalProgress > 0.5) {
    const alpha = Math.min(1, (globalProgress - 0.5) * 4)
    ctx.globalAlpha = alpha
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#2A4D4B'
    ctx.font = `bold 16px 'Space Mono', monospace`
    ctx.fillText('100%', cx, cy - 8)
    ctx.fillStyle = 'rgba(42,77,75,0.5)'
    ctx.font = `9px 'Bricolage Grotesque', sans-serif`
    ctx.fillText('Verba alocada', cx, cy + 9)
    ctx.globalAlpha = 1
  }

  ctx.restore()
}

export default function GraficoRosca({ planoDeMidia }) {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)
  const slicesRef = useRef(PLACEHOLDER)
  const [legendSlices, setLegendSlices] = useState(PLACEHOLDER)
  const hoveredRef = useRef(-1)
  const progressRef = useRef(0)

  const redraw = useCallback(() => {
    const c = canvasRef.current
    if (c) drawDonut(c, slicesRef.current, progressRef.current, hoveredRef.current)
  }, [])

  useEffect(() => {
    const sl = buildSlices(planoDeMidia)
    slicesRef.current = sl
    setLegendSlices(sl)
    progressRef.current = 0
    cancelAnimationFrame(rafRef.current)
    let start = null
    const tick = ts => {
      if (!start) start = ts
      progressRef.current = Math.min((ts - start) / 1200, 1)
      redraw()
      if (progressRef.current < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [planoDeMidia, redraw])

  useEffect(() => {
    const c = canvasRef.current
    if (!c) return
    const ro = new ResizeObserver(redraw)
    ro.observe(c)
    return () => ro.disconnect()
  }, [redraw])

  useEffect(() => {
    const c = canvasRef.current
    if (!c) return

    const getHit = e => {
      const rect = c.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx, dy = e.clientY - cy
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < INNER_R || dist > OUTER_R + 12) return -1
      let a = Math.atan2(dy, dx) + Math.PI / 2
      if (a < 0) a += 2 * Math.PI
      let acc = 0
      for (let i = 0; i < slicesRef.current.length; i++) {
        const sweep = (slicesRef.current[i].percentual / 100) * 2 * Math.PI
        if (a < acc + sweep) return i
        acc += sweep
      }
      return -1
    }

    const onMove = e => {
      const idx = getHit(e)
      if (hoveredRef.current !== idx) { hoveredRef.current = idx; redraw() }
    }
    const onLeave = () => { hoveredRef.current = -1; redraw() }
    c.addEventListener('mousemove', onMove)
    c.addEventListener('mouseleave', onLeave)
    return () => { c.removeEventListener('mousemove', onMove); c.removeEventListener('mouseleave', onLeave) }
  }, [redraw])

  return (
    <div className="grafico-rosca">
      <canvas
        ref={canvasRef}
        style={{ width: '160px', height: '160px', display: 'block', flexShrink: 0 }}
        aria-label="Gráfico de distribuição do investimento por canal"
        role="img"
      />
      <div className="grafico-rosca__legend">
        {legendSlices.map(s => (
          <div key={s.nome} className="grafico-rosca__legend-item">
            <span className="grafico-rosca__legend-dot" style={{ background: s.cor }} />
            <span className="grafico-rosca__legend-name">{s.nome}</span>
            <span className="grafico-rosca__legend-pct mono">{s.percentual}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
