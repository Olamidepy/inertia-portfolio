import { useEffect, useRef, useState } from 'react'

export type LaptopSpec = {
  /** still mockup image and its native size */
  mock: string
  size: [number, number]
  /** screen corners in the mockup's native pixels: top left, top right, bottom right, bottom left */
  quad: [[number, number], [number, number], [number, number], [number, number]]
  /** long page screenshot and its native size */
  page: string
  pageSize: [number, number]
  /** screen aspect (width / height) */
  screen?: number
  /** seconds for one full pass of the page */
  duration?: number
}

/** CSS matrix3d that maps a w x h box onto a four corner quad. */
function quadMatrix(w: number, h: number, q: LaptopSpec['quad']) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3
  const den = dx1 * dy2 - dx2 * dy1
  const g = (dx3 * dy2 - dx2 * dy3) / den
  const k = (dx1 * dy3 - dx3 * dy1) / den
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3
  const d = y1 - y0 + g * y1, e = y3 - y0 + k * y3
  const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1]
  return `matrix3d(${m.join(',')})`
}

/** A still laptop mockup whose screen scrolls through a long page in a seamless loop. */
export default function LaptopScroll({ spec }: { spec: LaptopSpec }) {
  const root = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [W, H] = spec.size
  const sw = spec.pageSize[0]
  const sh = Math.round(sw / (spec.screen ?? 1.6))
  const ph = spec.pageSize[1]

  useEffect(() => {
    const el = root.current
    if (!el) return
    const ro = new ResizeObserver(() => setScale(Math.max(el.clientWidth / W, el.clientHeight / H)))
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => setPlaying(e.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    return () => {
      ro.disconnect()
      io.disconnect()
    }
  }, [W, H])

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <div
        className="absolute left-1/2 top-1/2"
        style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})`, opacity: scale ? 1 : 0 }}
      >
        <img src={spec.mock} alt="" className="absolute inset-0 h-full w-full" draggable={false} />
        <div
          className="absolute left-0 top-0 overflow-hidden bg-white"
          style={{ width: sw, height: sh, transformOrigin: '0 0', transform: quadMatrix(sw, sh, spec.quad) }}
        >
          <div
            className="lp-scroll"
            style={{
              animationDuration: `${spec.duration ?? 40}s`,
              animationPlayState: playing ? 'running' : 'paused',
              ['--lp-h' as string]: `${ph}px`,
            }}
          >
            <img src={spec.page} alt="" className="block" style={{ width: sw, height: ph }} draggable={false} />
            <img src={spec.page} alt="" className="block" style={{ width: sw, height: ph }} draggable={false} />
          </div>
        </div>
      </div>
    </div>
  )
}
