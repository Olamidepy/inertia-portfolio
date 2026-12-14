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

function CutFrame({ f }: { f: Cut }) {
  if (f.kind === 'video') {
    return (
      <video
        src={video(f.src)}
        autoPlay
        muted
        playsInline
        ref={(v) => {
          if (v) v.playbackRate = f.rate ?? 1
        }}
        className="h-full w-full object-cover"
      />
    )
  }
  if (f.kind === 'scroll') {
    return (
      <div className="flex h-full w-full justify-center overflow-hidden bg-white">
        <img
          src={img(f.src, 1400)}
          alt=""
          className="hr-scroll block h-auto w-full max-w-[980px] self-start"
          style={{ animationDuration: `${f.hold}ms` }}
        />
      </div>
    )
  }
  return <img src={img(f.src, 2000)} alt="" className="hr-cut h-full w-full object-cover" />
}

/** Fast, full-brightness cut-through of project frames, played once on load. */
export function IntroCuts({ frames, onDone }: { frames: Cut[]; onDone: () => void }) {
  const [k, setK] = useState(-1)

  useEffect(() => {
    let alive = true
    const load = (f: Cut) =>
      new Promise<void>((res) => {
        if (f.kind === 'video') {
          const v = document.createElement('video')
          v.muted = true
          v.preload = 'auto'
          v.oncanplaythrough = () => res()
          v.onerror = () => res()
          v.src = video(f.src) ?? ''
          v.load()
          return
        }
        const im = new Image()
        im.src = img(f.src, f.kind === 'scroll' ? 1400 : 2000) ?? ''
        im.decode().then(() => res(), () => res())
      })
    // Start as soon as the opening frames are ready; the rest keep loading while the first ones play.
    const all = frames.map(load)
    const timeout = new Promise<void>((res) => setTimeout(res, 1200))
    Promise.race([Promise.all(all.slice(0, 3)), timeout]).then(() => alive && setK(0))
    return () => {
      alive = false
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (k < 0) return
    if (k >= frames.length) {
      onDone()
      return
    }
    const id = setTimeout(() => setK(k + 1), frames[k].hold)
    return () => clearTimeout(id)
  }, [k]) // eslint-disable-line react-hooks/exhaustive-deps

  const i = Math.min(Math.max(k, 0), frames.length - 1)
  const f = frames[i]
  return (
    <div className="absolute inset-0 z-[5] bg-ink">
      {k >= 0 && f && (
        <div key={i} className="h-full w-full">
          <CutFrame f={f} />
        </div>
      )}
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
