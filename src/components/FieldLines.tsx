import { useEffect, useRef } from 'react'
import { reduced } from '../motion'

/**
 * A grid of short strokes that turn toward the cursor with a little lag,
 * like filings around a magnet. Black and white, drawn on a 2D canvas.
 */
export default function FieldLines({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let w = 0
    let h = 0
    let dpr = 1
    type Cell = { x: number; y: number; a: number; v: number; l: number }
    let cells: Cell[] = []
    const gap = 34

    const build = () => {
      dpr = Math.min(window.devicePixelRatio, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cells = []
      for (let y = gap / 2; y < h; y += gap)
        for (let x = gap / 2; x < w; x += gap) cells.push({ x, y, a: Math.PI / 4, v: 0, l: 0 })
    }
    build()

    const pointer = { x: w * 0.7, y: h * 0.4, active: false }
    const idle = { t: 0 }
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
      pointer.active = true
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('resize', build)

    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)

    let raf = 0
    const draw = () => {
      raf = requestAnimationFrame(draw)
      if (!visible) return
      idle.t += 0.006
      // When the cursor is away, a slow orbit keeps the field alive
      const tx = pointer.active ? pointer.x : w * (0.62 + 0.18 * Math.cos(idle.t))
      const ty = pointer.active ? pointer.y : h * (0.45 + 0.2 * Math.sin(idle.t * 1.3))
      ctx.clearRect(0, 0, w, h)
      ctx.lineCap = 'round'
      const reach = Math.max(w, h) * 0.45
      for (const c of cells) {
        const dx = tx - c.x
        const dy = ty - c.y
        const dist = Math.hypot(dx, dy)
        const target = Math.atan2(dy, dx)
        let diff = target - c.a
        diff = Math.atan2(Math.sin(diff), Math.cos(diff))
        // spring with damping = inertia
        c.v = c.v * 0.86 + diff * 0.045
        c.a += reduced ? diff : c.v
        const near = Math.max(0, 1 - dist / reach)
        const len = 4 + near * near * 14
        c.l += (len - c.l) * 0.12
        const alpha = 0.08 + near * 0.55
        ctx.strokeStyle = `rgba(245,241,234,${alpha})`
        ctx.lineWidth = 1 + near * 0.8
        const hx = Math.cos(c.a) * c.l
        const hy = Math.sin(c.a) * c.l
        ctx.beginPath()
        ctx.moveTo(c.x - hx, c.y - hy)
        ctx.lineTo(c.x + hx, c.y + hy)
        ctx.stroke()
      }
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', build)
    }
  }, [])

  return <canvas ref={ref} className={`block h-full w-full ${className}`} aria-hidden />
}
