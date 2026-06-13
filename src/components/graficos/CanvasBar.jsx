import { useRef, useEffect } from 'react'

export default function CanvasBar({ color, percentual, index }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const dpr = window.devicePixelRatio || 1
    const W = canvas.clientWidth || 180
    const H = canvas.clientHeight || 8
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    const ctx = canvas.getContext('2d')
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const delay = index * 80
    let start = null
    let raf

    const draw = (ts) => {
      if (!start) start = ts
      const elapsed = ts - start - delay
      const p = elapsed < 0 ? 0 : Math.min(elapsed / 800, 1)
      const eased = 1 - Math.pow(1 - p, 3)

      ctx.clearRect(0, 0, W, H)
      // Track
      ctx.beginPath()
      ctx.roundRect(0, 0, W, H, H / 2)
      ctx.fillStyle = 'rgba(0,0,0,0.08)'
      ctx.fill()
      // Fill
      const fw = (percentual / 100) * W * eased
      if (fw > 0) {
        ctx.beginPath()
        ctx.roundRect(0, 0, fw, H, H / 2)
        ctx.fillStyle = color
        ctx.fill()
      }

      if (p < 1 || elapsed < 0) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [color, percentual, index])

  return (
    <canvas
      ref={ref}
      style={{ width: '100%', height: 8, display: 'block', flexGrow: 1 }}
      aria-hidden="true"
    />
  )
}
