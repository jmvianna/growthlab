import { useRef, useEffect, useCallback } from 'react'

const MONTHS = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez']
const ACCENT = '#F4A898'

function buildData(plano) {
  if (!plano) {
    return [520, 680, 820, 950, 1100, 1260, 1400, 1530, 1640, 1750, 1870, 2000]
  }
  const orcamento = (plano.plataformas || []).reduce((s, p) => s + (p.valorMensal || 0), 0) || 1000
  const roi = parseFloat((plano.kpis?.roiEstimado || '').replace(/[^0-9.]/g, '')) / 100 || 0.4
  return Array.from({ length: 12 }, (_, i) => {
    const t = (i + 1) / 12
    const eased = t * t * (3 - 2 * t)
    return Math.round(orcamento * (1 + roi * eased))
  })
}

function formatK(v) {
  return v >= 1000 ? `R$${(v / 1000).toFixed(1)}k` : `R$${v}`
}

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rr, y)
  ctx.arcTo(x + w, y, x + w, y + h, rr)
  ctx.arcTo(x + w, y + h, x, y + h, rr)
  ctx.arcTo(x, y + h, x, y, rr)
  ctx.arcTo(x, y, x + w, y, rr)
  ctx.closePath()
}

function smoothLine(ctx, pts) {
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(pts.length - 1, i + 2)]
    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = p1.y + (p2.y - p0.y) / 6
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = p2.y - (p3.y - p1.y) / 6
    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2.x, p2.y)
  }
}

function drawChart(canvas, data, progress, tooltip) {
  const dpr = window.devicePixelRatio || 1
  const W = canvas.clientWidth || 300
  const H = canvas.clientHeight || 130
  const pw = Math.round(W * dpr), ph = Math.round(H * dpr)
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw
    canvas.height = ph
  }

  const ctx = canvas.getContext('2d')
  ctx.save()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, W, H)

  const padL = 44, padR = 12, padT = 10, padB = 26
  const cW = W - padL - padR
  const cH = H - padT - padB
  const min = Math.min(...data) * 0.88
  const max = Math.max(...data) * 1.06
  const range = max - min || 1

  const xOf = i => padL + (i / (data.length - 1)) * cW
  const yOf = v => padT + (1 - (v - min) / range) * cH
  const pts = data.map((v, i) => ({ x: xOf(i), y: yOf(v) }))

  // Gridlines + Y labels
  ctx.lineWidth = 1
  for (let i = 0; i <= 3; i++) {
    const y = padT + (i / 3) * cH
    ctx.strokeStyle = 'rgba(42,77,75,0.06)'
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke()
    ctx.fillStyle = 'rgba(42,77,75,0.35)'
    ctx.font = `10px 'Space Mono', monospace`
    ctx.textAlign = 'right'
    ctx.fillText(formatK(Math.round(max - (i / 3) * range)), padL - 3, y + 3.5)
  }

  // X labels (every 2 months)
  ctx.fillStyle = 'rgba(42,77,75,0.45)'
  ctx.font = `9px 'Bricolage Grotesque', sans-serif`
  ctx.textAlign = 'center'
  for (let i = 0; i < data.length; i += 2) {
    ctx.fillText(MONTHS[i], xOf(i), H - 5)
  }

  // Clip to progress region
  ctx.save()
  ctx.beginPath()
  ctx.rect(padL, 0, cW * progress + 10, H)
  ctx.clip()

  // Gradient fill under line
  const grad = ctx.createLinearGradient(0, padT, 0, padT + cH)
  grad.addColorStop(0, 'rgba(244,168,152,0.22)')
  grad.addColorStop(1, 'rgba(244,168,152,0.00)')
  ctx.beginPath()
  ctx.moveTo(pts[0].x, padT + cH)
  ctx.lineTo(pts[0].x, pts[0].y)
  smoothLine(ctx, pts)
  ctx.lineTo(pts[pts.length - 1].x, padT + cH)
  ctx.closePath()
  ctx.fillStyle = grad
  ctx.fill()

  // Line
  ctx.beginPath()
  ctx.moveTo(pts[0].x, pts[0].y)
  smoothLine(ctx, pts)
  ctx.strokeStyle = ACCENT
  ctx.lineWidth = 2.5
  ctx.lineJoin = 'round'
  ctx.stroke()

  ctx.restore()

  // Tooltip
  if (tooltip?.visible && tooltip.index >= 0) {
    const pt = pts[tooltip.index]
    ctx.setLineDash([3, 3])
    ctx.strokeStyle = 'rgba(42,77,75,0.25)'
    ctx.lineWidth = 1
    ctx.beginPath(); ctx.moveTo(pt.x, padT); ctx.lineTo(pt.x, padT + cH); ctx.stroke()
    ctx.setLineDash([])

    ctx.beginPath(); ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2)
    ctx.fillStyle = '#fff'; ctx.fill()
    ctx.strokeStyle = ACCENT; ctx.lineWidth = 2; ctx.stroke()

    const label = `${MONTHS[tooltip.index]}: ${formatK(data[tooltip.index])}`
    ctx.font = `bold 11px 'Bricolage Grotesque', sans-serif`
    const tw = ctx.measureText(label).width
    const bw = tw + 16, bh = 22
    const bx = Math.max(padL, Math.min(W - padR - bw, pt.x - bw / 2))
    const by = Math.max(4, pt.y - bh - 8)
    ctx.fillStyle = 'rgba(42,77,75,0.9)'
    roundRect(ctx, bx, by, bw, bh, 4); ctx.fill()
    ctx.fillStyle = '#fff'
    ctx.textAlign = 'left'
    ctx.fillText(label, bx + 8, by + bh - 7)
  }

  ctx.restore()
}

export default function GraficoLinha({ planoDeMidia }) {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)
  const dataRef = useRef(buildData(null))
  const tooltipRef = useRef({ visible: false, index: -1 })

  const redraw = useCallback((progress = 1) => {
    const c = canvasRef.current
    if (c) drawChart(c, dataRef.current, progress, tooltipRef.current)
  }, [])

  useEffect(() => {
    dataRef.current = buildData(planoDeMidia)
    cancelAnimationFrame(rafRef.current)
    let start = null
    const tick = ts => {
      if (!start) start = ts
      const p = Math.min((ts - start) / 1800, 1)
      redraw(p)
      if (p < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [planoDeMidia, redraw])

  useEffect(() => {
    const c = canvasRef.current
    if (!c) return
    const ro = new ResizeObserver(() => redraw())
    ro.observe(c)
    return () => ro.disconnect()
  }, [redraw])

  useEffect(() => {
    const c = canvasRef.current
    if (!c) return
    const onMove = e => {
      const rect = c.getBoundingClientRect()
      const x = e.clientX - rect.left
      const padL = 44, padR = 12
      const cW = c.clientWidth - padL - padR
      if (x < padL || x > c.clientWidth - padR) {
        tooltipRef.current = { visible: false, index: -1 }
      } else {
        const idx = Math.max(0, Math.min(dataRef.current.length - 1,
          Math.round(((x - padL) / cW) * (dataRef.current.length - 1))))
        tooltipRef.current = { visible: true, index: idx }
      }
      redraw()
    }
    const onLeave = () => { tooltipRef.current = { visible: false, index: -1 }; redraw() }
    c.addEventListener('mousemove', onMove)
    c.addEventListener('mouseleave', onLeave)
    return () => { c.removeEventListener('mousemove', onMove); c.removeEventListener('mouseleave', onLeave) }
  }, [redraw])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '130px', display: 'block', cursor: 'crosshair' }}
      aria-label="Gráfico de projeção de performance em 12 meses"
      role="img"
    />
  )
}
