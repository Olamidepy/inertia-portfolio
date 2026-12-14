import { useEffect, useRef, useState } from 'react'
import { rs, vs } from '../responsive'

/** One tile of a project's motion grid. Area is [colStart, rowStart, colEnd, rowEnd] on a 12 x 12 grid (ends inclusive). */
export type GridTile = {
  area: [number, number, number, number]
  /** image: drifts slowly; video: plays; carousel: steps through `items`; scroll: a tall screen scrolls up and down */
  kind: 'image' | 'video' | 'carousel' | 'scroll' | 'layers' | 'sunburst' | 'construct'
  src?: string
  items?: string[]
  /** image movement */
  move?: 'zoom' | 'pan-up' | 'pan-left' | 'float'
  /** background behind carousel cards */
  bg?: string
  /** layers: native size of the base image, and the pieces that move on top of it (positions in native px) */
  size?: [number, number]
  layers?: Layer[]
  /** construct: a logo construction that draws itself, then fills in. Points in the viewBox space. */
  construct?: Construct
}

export type Construct = {
  viewBox: string
  pieces: { pts: [number, number][]; color?: string }[]
  labels?: { x: number; y: number; text: string; rot?: number }[]
  /** guide lines [x1, y1, x2, y2], construction circles [x, y, r] and node points; when lines are given they replace the default grid */
  lines?: [number, number, number, number][]
  circles?: [number, number, number][]
  nodes?: [number, number][]
  bg?: string
  /** node colour */
  accent?: string
}

export type Layer = {
  x: number
  y: number
  w: number
  h?: number
  src?: string
  /** a tag pill drawn in code */
  pill?: { text: string; color: string }
  rot?: number
  anim?: 'breathe' | 'spin' | 'bob' | 'bob2' | 'drift' | 'split-l' | 'split-r' | 'split-tl' | 'split-tr' | 'split-bl' | 'split-br' | 'wipe' | 'rise' | 'grow'
  delay?: number
}

function Layers({ t, playing, vw }: { t: GridTile; playing: boolean; vw: number }) {
  const [w, h] = t.size ?? [1000, 1000]
  const state = { animationPlayState: playing ? 'running' : 'paused' } as const
  const pct = (v: number, of: number) => `${(v / of) * 100}%`
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ containerType: 'size' }}>
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: `max(100cqw, calc(100cqh * ${w / h}))`, aspectRatio: `${w} / ${h}`, containerType: 'inline-size' }}
      >
        <img loading="lazy" decoding="async" {...rs(t.src, vw)} alt="" className="mg-zoom absolute inset-0 h-full w-full" style={state} />
        {t.layers?.map((l, i) => (
          <div
            key={i}
            className="absolute"
            style={{ left: pct(l.x, w), top: pct(l.y, h), width: pct(l.w, w), height: l.h ? pct(l.h, h) : undefined, rotate: `${l.rot ?? 0}deg` }}
          >
            <div className={l.anim ? `mg-${l.anim}` : ''} style={{ ...state, animationDelay: `${l.delay ?? 0}s`, width: '100%', height: '100%' }}>
              {l.src && <img loading="lazy" decoding="async" {...rs(l.src, Math.max(10, Math.round((vw * l.w) / w)))} alt="" className="block h-full w-full" />}
              {l.pill && (
                <div
                  className="flex h-full w-full items-center justify-center rounded-full font-medium text-white"
                  style={{ background: l.pill.color, fontSize: `${(l.h ?? 60) * 0.42 * (100 / w)}cqw`, fontFamily: 'Archivo, sans-serif' }}
                >
                  {l.pill.text}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Sunburst({ playing }: { playing: boolean }) {
  const rays = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2
    const d = 0.034
    const r1 = 110
    const r2 = 1400
    const p = (ang: number, r: number) => `${Math.cos(ang) * r},${Math.sin(ang) * r}`
    return `M${p(a - d * 0.6, r1)} L${p(a - d, r2)} L${p(a + d, r2)} L${p(a + d * 0.6, r1)} Z`
  }).join(' ')
  return (
    <svg viewBox="0 0 1300 604" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" style={{ background: '#ff8041' }}>
      <g transform="translate(1053 383)">
        <g className="mg-spin-svg" style={{ animationPlayState: playing ? 'running' : 'paused' }}>
          <path d={rays} fill="#fff" />
        </g>
        <circle r="84" fill="#fff" />
      </g>
    </svg>
  )
}

function ConstructTile({ c, playing }: { c: Construct; playing: boolean }) {
  const state = { animationPlayState: playing ? 'running' : 'paused' } as const
  const nodes = c.nodes ?? Array.from(new Map(c.pieces.flatMap((p) => p.pts).map((q) => [q.join(','), q])).values())
  return (
    <svg viewBox={c.viewBox} preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" style={{ background: c.bg ?? '#f3f4f7' }}>
      {c.lines && (
        <g stroke="#b9b6b0" strokeWidth="1.2">
          {c.lines.map(([x1, y1, x2, y2], i) => (
            <line key={'l' + i} x1={x1} y1={y1} x2={x2} y2={y2} pathLength={1} className="mg-c-guide" style={{ ...state, animationDelay: `${i * 0.05}s` }} />
          ))}
        </g>
      )}
      {c.circles && (
        <g stroke="#8d8a85" strokeWidth="1.4" fill="none">
          {c.circles.map(([x, y, r], i) => (
            <circle key={'c' + i} cx={x} cy={y} r={r} pathLength={1} className="mg-c-guide" style={{ ...state, animationDelay: `${0.4 + i * 0.06}s` }} />
          ))}
        </g>
      )}
      {!c.lines && <g stroke="#d9dce3" strokeWidth="1.2">
        {[-400, -200, 0, 200, 400, 600].map((o) => (
          <line key={o} x1={o} y1={-200} x2={o + 1200} y2={1000} className="mg-c-grid" style={{ ...state }} />
        ))}
        {[-200, 0, 200, 400, 600, 800].map((o) => (
          <line key={'b' + o} x1={o + 1200} y1={-200} x2={o} y2={1000} className="mg-c-grid" style={{ ...state }} />
        ))}
      </g>}
      {c.pieces.filter((p) => p.color).map((p, i) => (
        <polygon key={'f' + i} points={p.pts.map((q) => q.join(',')).join(' ')} fill={p.color} className="mg-c-fill" style={{ ...state, animationDelay: `${i * 0.12}s` }} />
      ))}
      {c.pieces.map((p, i) => (
        <polygon
          key={'s' + i}
          points={p.pts.map((q) => q.join(',')).join(' ')}
          fill="none"
          stroke="#151a33"
          strokeWidth="3.5"
          strokeLinejoin="round"
          pathLength={1}
          className="mg-c-draw"
          style={{ ...state, animationDelay: `${i * 0.18}s` }}
        />
      ))}
      {nodes.map(([x, y], i) => (
        c.nodes ? (
          <circle key={'n' + i} cx={x} cy={y} r="8" fill={c.accent ?? '#151a33'} className="mg-c-node" style={{ ...state, animationDelay: `${(i % 12) * 0.07}s`, transformOrigin: `${x}px ${y}px` }} />
        ) : (
          <rect key={'n' + i} x={x - 9} y={y - 9} width="18" height="18" fill={c.accent ?? '#151a33'} className="mg-c-node" style={{ ...state, animationDelay: `${(i % 12) * 0.07}s`, transformOrigin: `${x}px ${y}px` }} />
        )
      ))}
      {c.labels?.map((l, i) => (
        <text
          key={'t' + i}
          x={l.x}
          y={l.y}
          transform={l.rot ? `rotate(${l.rot} ${l.x} ${l.y})` : undefined}
          textAnchor="middle"
          fontFamily="Archivo, sans-serif"
          fontSize="15"
          fill="#151a33"
          className="mg-c-label"
          style={{ ...state, animationDelay: `${0.4 + i * 0.1}s` }}
        >
          {l.text}
        </text>
      ))}
    </svg>
  )
}

export type MotionGridSpec = { bg: string; tiles: GridTile[] }

function Carousel({ items, bg, playing }: { items: string[]; bg?: string; playing: boolean }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setI((n) => (n + 1) % items.length), 2200)
    return () => clearInterval(id)
  }, [items.length, playing])
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: bg }}>
      <div className="absolute left-1/2 top-1/2 h-[84%] -translate-x-1/2 -translate-y-1/2" style={{ aspectRatio: '600 / 1072' }}>
        <div
          className="flex h-full gap-[10%] transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
          style={{ transform: `translateX(${-i * 110}%)` }}
        >
          {items.map((src) => (
            <img loading="lazy" decoding="async" key={src} {...rs(src, 30)} alt="" className="h-full w-full shrink-0 rounded-[8%/4.5%] object-cover shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]" />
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
  // How wide the tile is on a phone, as a share of the screen, so phones load a copy that fits
  const vw = Math.min(100, Math.ceil(((c2 - c1 + 1) / 12) * 100) + 4)
  return (
    <div className="relative overflow-hidden rounded-[10px]" style={{ gridColumn: `${c1} / ${c2 + 1}`, gridRow: `${r1} / ${r2 + 1}` }}>
      {t.kind === 'video' && <video ref={v} src={vs(t.src)} muted loop playsInline preload="metadata" className="h-full w-full object-cover" />}
      {t.kind === 'image' && (
        <img loading="lazy" decoding="async" {...rs(t.src, vw)} alt="" className={`mg-${t.move ?? 'zoom'} h-full w-full object-cover`} style={{ animationPlayState: playing ? 'running' : 'paused' }} />
      )}
      {t.kind === 'carousel' && t.items && <Carousel items={t.items} bg={t.bg} playing={playing} />}
      {t.kind === 'layers' && <Layers t={t} playing={playing} vw={vw} />}
      {t.kind === 'sunburst' && <Sunburst playing={playing} />}
      {t.kind === 'construct' && t.construct && <ConstructTile c={t.construct} playing={playing} />}
      {t.kind === 'scroll' && (
        <div className="absolute inset-0 bg-white" style={{ containerType: 'size' }}>
          <img loading="lazy" decoding="async" {...rs(t.src, vw)} alt="" className="mg-scroll absolute left-0 top-0 block w-full" style={{ animationPlayState: playing ? 'running' : 'paused' }} />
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
