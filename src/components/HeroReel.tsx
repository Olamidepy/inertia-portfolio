import { useEffect, useRef, useState } from 'react'
import { img, video } from '../cloudinary'
import { type Showcase } from '../data'

const HOLD = 2600

/** One full-bleed frame: plays its clip when active, otherwise a still image. */
function Frame({ item, active }: { item: Showcase; active: boolean }) {
  const vid = useRef<HTMLVideoElement>(null)
  const src = video(item.motion)

  useEffect(() => {
    const v = vid.current
    if (!v) return
    if (active) {
      v.currentTime = 0
      v.play().catch(() => {})
    } else v.pause()
  }, [active])

  if (src) {
    return <video ref={vid} src={src} poster={img(item.image, 2000)} muted loop playsInline preload="auto" className="h-full w-full object-cover" />
  }
  return <img src={img(item.image, 2000)} alt="" className="h-full w-full object-cover" />
}

/**
 * Full-screen background reel of past projects. Frames cross-fade with a slow
 * push-in, and a black veil keeps the headline readable.
 */
/** Fast, full-brightness cut-through of project stills, played once on load. */
export type Cut = { src: string; hold: number; kind?: 'image' | 'video' | 'scroll'; rate?: number }

/** Fast, full-brightness cut-through of project frames, played once on load.
 * Every frame is mounted and decoded up front, so each cut only flips visibility (no loading or decoding mid-sequence).
 * If the frames are not all ready within a few seconds, the intro is skipped instead of playing with stalls. */
export function IntroCuts({ frames, onDone }: { frames: Cut[]; onDone: () => void }) {
  const [k, setK] = useState(-1)
  const ready = useRef(0)
  const started = useRef(false)
  const vids = useRef<(HTMLVideoElement | null)[]>([])
  const counted = useRef(new Set<number>())

  const mark = (n: number) => {
    if (counted.current.has(n)) return
    counted.current.add(n)
    ready.current += 1
    if (ready.current >= frames.length && !started.current) {
      started.current = true
      setK(0)
    }
  }

  useEffect(() => {
    // Never hold a blank screen: start with whatever is ready after 2.2s (phones often delay video buffering),
    // and skip the intro entirely if even the first board has not arrived by 4s.
    const a = setTimeout(() => {
      if (!started.current && counted.current.has(0)) {
        started.current = true
        setK(0)
      }
    }, 2200)
    const b = setTimeout(() => {
      if (!started.current) {
        started.current = true
        onDone()
      }
    }, 4000)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (k < 0) return
    if (k >= frames.length) {
      onDone()
      return
    }
    // a frame that never finished loading is skipped rather than shown as a blank
    if (!counted.current.has(k)) {
      setK(k + 1)
      return
    }
    const v = vids.current[k]
    if (v) {
      v.currentTime = 0
      v.playbackRate = frames[k].rate ?? 1
      v.play().catch(() => {})
    }
    const id = setTimeout(() => setK(k + 1), frames[k].hold)
    return () => clearTimeout(id)
  }, [k]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="absolute inset-0 z-[5] bg-ink">
      {frames.map((f, n) => {
        const on = n === Math.min(k, frames.length - 1) && k >= 0
        const decode = (e: React.SyntheticEvent<HTMLImageElement>) => {
          const el = e.currentTarget
          el.decode().then(() => mark(n), () => mark(n))
        }
        return (
          <div key={n} className="absolute inset-0" style={{ visibility: on ? 'visible' : 'hidden' }}>
            {f.kind === 'video' ? (
              <video
                ref={(el) => {
                  vids.current[n] = el
                  if (el && el.readyState >= 3) mark(n)
                }}
                src={video(f.src)}
                muted
                playsInline
                autoPlay
                preload="auto"
                // iOS only buffers a video once it plays, so it starts muted in the background and waits for its turn
                onPlaying={(e) => {
                  if (k !== n) e.currentTarget.pause()
                }}
                onCanPlay={() => mark(n)}
                onLoadedData={() => mark(n)}
                className="h-full w-full object-cover"
              />
            ) : f.kind === 'scroll' ? (
              <div className="flex h-full w-full justify-center overflow-hidden bg-white">
                <img
                  src={img(f.src, 1400)}
                  alt=""
                  onLoad={decode}
                  onError={() => mark(n)}
                  className={`${on ? 'hr-scroll' : ''} block h-auto w-full max-w-[980px] self-start`}
                  style={{ animationDuration: `${f.hold}ms` }}
                />
              </div>
            ) : (
              <img src={img(f.src, 2000)} alt="" onLoad={decode} onError={() => mark(n)} className={`${on ? 'hr-cut' : ''} h-full w-full object-cover`} />
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function HeroReel({
  items,
  onChange,
  intro = false,
  onIntroDone,
}: {
  items: Showcase[]
  onChange?: (i: number) => void
  intro?: boolean
  onIntroDone?: () => void
}) {
  const list = items.filter((p) => !p.scroll)
  const [active, setActive] = useState(0)
  const n = list.length

  useEffect(() => {
    onChange?.(active)
    if (n < 2 || intro) return
    const it = list[active]
    const wait = it?.motion ? (it.hold ?? 4) * 1000 : HOLD
    const id = setTimeout(() => setActive((a) => (a + 1) % n), wait)
    return () => clearTimeout(id)
  }, [active, n, intro]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-ink">
      {list.map((p, i) => {
        const on = i === active
        const near = on || i === (active + 1) % n || i === (active - 1 + n) % n
        return (
          <div
            key={p.image}
            className="absolute inset-0 transition-opacity duration-[900ms] ease-out"
            style={{ opacity: on ? 1 : 0, zIndex: on ? 2 : 1 }}
          >
            {near && (
              <div className={`h-full w-full ${on ? 'hr-push' : ''}`}>
                <Frame item={p} active={on} />
              </div>
            )}
          </div>
        )
      })}
      {intro && <IntroCuts frames={list.map((p) => ({ src: p.image, hold: 150 }))} onDone={() => onIntroDone?.()} />}
      {/* Veil: an even black wash, deeper behind the text and at the edges */}
      <div className={`absolute inset-0 z-10 transition-opacity duration-[900ms] ease-out ${intro ? 'opacity-0' : 'opacity-100'}`}>
        <div className="absolute inset-0 bg-black/78" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_center,rgba(0,0,0,0.55)_0%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.55)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      </div>
      {/* Progress line */}
      <div className={`absolute inset-x-0 bottom-0 z-20 h-px bg-paper/10 ${intro ? 'opacity-0' : ''}`}>
        <div key={active} className="hr-bar h-full bg-paper/70" style={{ animationDuration: `${list[active]?.motion ? (list[active].hold ?? 4) : HOLD / 1000}s` }} />
      </div>
    </div>
  )
}

export function useReelList(items: Showcase[]) {
  return items.filter((p) => !p.scroll)
}
