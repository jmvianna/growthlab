import { useRef, useEffect, useCallback } from 'react'
import { Term } from '../Tooltip'

const ETAPAS = [
  { key: 'alcance', label: 'Alcance', topFrac: 1.00, botFrac: 0.78, color: '#EB6C55' },
  { key: 'cliques', label: 'Cliques', topFrac: 0.75, botFrac: 0.56, color: '#539FFD' },
  { key: 'leads',   label: 'Leads',   topFrac: 0.52, botFrac: 0.36, color: '#6E918F' },
  { key: 'vendas',  label: 'Vendas',  topFrac: 0.33, botFrac: 0.20, color: '#94BACC' },
]

const STEP_H = 48
const CHIP_H = 26
const GAP = 8
const BLOCK_H = STEP_H + CHIP_H + GAP
const CANVAS_H = ETAPAS.length * BLOCK_H - GAP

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

function easeOut(t) { return 1 - (1 - t) * (1 - t) }

function drawFunnel(canvas, funnelDistribuicao, progresses) {
  const dpr = window.devicePixelRatio || 1
  const W = canvas.clientWidth || 300
  const pw = Math.round(W * dpr), ph = Math.round(CANVAS_H * dpr)
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw
    canvas.height = ph
  }

  const ctx = canvas.getContext('2d')
  ctx.save()
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, W, CANVAS_H)

  const cx = W / 2

  ETAPAS.forEach((etapa, i) => {
    const prog = progresses[i]
    if (prog <= 0) return

    const y0 = i * BLOCK_H
    const topW = etapa.topFrac * W * 0.94
    const botW = etapa.botFrac * W * 0.94
    const h = STEP_H * prog

    // Trapezoid
    ctx.beginPath()
    ctx.moveTo(cx - topW / 2, y0)
    ctx.lineTo(cx + topW / 2, y0)
    ctx.lineTo(cx + botW / 2, y0 + h)
    ctx.lineTo(cx - botW / 2, y0 + h)
    ctx.closePath()
    ctx.fillStyle = etapa.color
    ctx.fill()

    // Labels inside (fade in at 40% progress)
    if (prog > 0.35) {
      const alpha = Math.min(1, (prog - 0.35) / 0.45)
      ctx.globalAlpha = alpha
      const data = funnelDistribuicao?.[etapa.key]
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = 'rgba(255,255,255,0.95)'
      ctx.font = `600 11px 'Bricolage Grotesque', sans-serif`
      ctx.fillText(etapa.label.toUpperCase(), cx, y0 + STEP_H * 0.35)
      ctx.font = `bold 14px 'Space Mono', monospace`
      ctx.fillText(data?.numero || '—', cx, y0 + STEP_H * 0.70)
      ctx.globalAlpha = 1
    }

    // Platform chips below trapezoid (only after step fully drawn)
    if (prog >= 0.98) {
      const chipY = y0 + STEP_H + 4
      const plataformas = funnelDistribuicao?.[etapa.key]?.plataformas || []
      ctx.font = `10px 'Bricolage Grotesque', sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      const chipW = plataformas.map(p => ctx.measureText(p).width + 14)
      const totalW = chipW.reduce((s, w) => s + w, 0) + Math.max(0, plataformas.length - 1) * 5
      let chipX = cx - totalW / 2

      plataformas.forEach((p, j) => {
        const cw = chipW[j], ch = 18, cr = 9
        ctx.fillStyle = 'rgba(42,77,75,0.09)'
        roundRect(ctx, chipX, chipY, cw, ch, cr); ctx.fill()
        ctx.strokeStyle = 'rgba(42,77,75,0.18)'
        ctx.lineWidth = 0.8
        roundRect(ctx, chipX, chipY, cw, ch, cr); ctx.stroke()
        ctx.fillStyle = 'rgba(42,77,75,0.7)'
        ctx.fillText(p, chipX + cw / 2, chipY + ch / 2)
        chipX += cw + 5
      })
    }
  })

  ctx.restore()
}

export default function FunilConversao({ funnelDistribuicao }) {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)
  const dataRef = useRef(funnelDistribuicao)

  const redraw = useCallback((elapsed = Infinity) => {
    const c = canvasRef.current
    if (!c) return
    const progresses = ETAPAS.map((_, i) => {
      const start = i * 150
      const dur = 450
      return easeOut(Math.min(1, Math.max(0, (elapsed - start) / dur)))
    })
    drawFunnel(c, dataRef.current, progresses)
  }, [])

  useEffect(() => {
    if (!funnelDistribuicao) return
    dataRef.current = funnelDistribuicao
    cancelAnimationFrame(rafRef.current)
    let start = null
    const total = 150 * (ETAPAS.length - 1) + 450 + 60
    const tick = ts => {
      if (!start) start = ts
      const elapsed = ts - start
      redraw(elapsed)
      if (elapsed < total) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [funnelDistribuicao, redraw])

  useEffect(() => {
    const c = canvasRef.current
    if (!c) return
    const ro = new ResizeObserver(() => redraw())
    ro.observe(c)
    return () => ro.disconnect()
  }, [redraw])

  if (!funnelDistribuicao) return null

  const ariaLabel = ETAPAS.map(e => {
    const d = funnelDistribuicao[e.key]
    return `${e.label}: ${d?.numero || '—'}`
  }).join('. ')

  return (
    <div className="result-card funil">
      <h3 className="result-card__title">
        <Term id="FunilConversao">Funil de Conversão</Term> Previsto
      </h3>
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: `${CANVAS_H}px`, display: 'block' }}
        aria-label={ariaLabel}
        role="img"
      />
    </div>
  )
}
