import { useEffect, useRef, useState } from 'react'

/** One tile of a project's motion grid. Area is [colStart, rowStart, colEnd, rowEnd] on a 12 x 12 grid (ends inclusive). */
export type GridTile = {
  area: [number, number, number, number]
  /** image: drifts slowly; video: plays; carousel: steps through `items`; scroll: a tall screen scrolls up and down */
  kind: 'image' | 'video' | 'carousel' | 'scroll'
  src?: string
  items?: string[]
  /** image movement */
  move?: 'zoom' | 'pan-up' | 'pan-left' | 'float'
  /** background behind carousel cards */
  bg?: string
}

export type MotionGridSpec = { bg: string; tiles: GridTile[] }

function Carousel({ items, bg }: { items: string[]; bg?: string }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % items.length), 2200)
    return () => clearInterval(id)
  }, [items.length])
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: bg }}>
      <div className="absolute left-1/2 top-1/2 h-[84%] -translate-x-1/2 -translate-y-1/2" style={{ aspectRatio: '600 / 1072' }}>
        <div
          className="flex h-full gap-[10%] transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
          style={{ transform: `translateX(${-i * 110}%)` }}
        >
          {items.map((src) => (
            <img key={src} src={src} alt="" className="h-full w-full shrink-0 rounded-[8%/4.5%] object-cover shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]" />
          ))}
        </div>
      </div>
    </div>
  )
}

function Tile({ t, playing }: { t: GridTile; playing: boolean }) {
  const v = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (!v.current) return
    if (playing) v.current.play().catch(() => {})
    else v.current.pause()
  }, [playing])
  const [c1, r1, c2, r2] = t.area
  return (
    <div className="relative overflow-hidden rounded-[10px]" style={{ gridColumn: `${c1} / ${c2 + 1}`, gridRow: `${r1} / ${r2 + 1}` }}>
      {t.kind === 'video' && <video ref={v} src={t.src} muted loop playsInline preload="metadata" className="h-full w-full object-cover" />}
      {t.kind === 'image' && (
        <img src={t.src} alt="" className={`mg-${t.move ?? 'zoom'} h-full w-full object-cover`} style={{ animationPlayState: playing ? 'running' : 'paused' }} />
      )}
      {t.kind === 'carousel' && t.items && <Carousel items={t.items} bg={t.bg} />}
      {t.kind === 'scroll' && (
        <div className="absolute inset-0 bg-white" style={{ containerType: 'size' }}>
          <img src={t.src} alt="" className="mg-scroll absolute left-0 top-0 block w-full" style={{ animationPlayState: playing ? 'running' : 'paused' }} />
        </div>
      )}
    </div>
  )
}

/** A project cover built as a grid where every tile moves. Pauses when off screen. */
export default function MotionGrid({ spec }: { spec: MotionGridSpec }) {
  const root = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setPlaying(e.isIntersecting), { threshold: 0.15 })
    if (root.current) io.observe(root.current)
    return () => io.disconnect()
  }, [])
  return (
    <div
      ref={root}
      className="grid h-full w-full gap-[1.1%] p-[1.1%]"
      style={{ background: spec.bg, gridTemplateColumns: 'repeat(12, minmax(0, 1fr))', gridTemplateRows: 'repeat(12, minmax(0, 1fr))' }}
    >
      {spec.tiles.map((t, i) => (
        <Tile key={i} t={t} playing={playing} />
      ))}
    </div>
  )
}
