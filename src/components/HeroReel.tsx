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
export default function HeroReel({ items, onChange }: { items: Showcase[]; onChange?: (i: number) => void }) {
  const list = items.filter((p) => !p.scroll)
  const [active, setActive] = useState(0)
  const n = list.length

  useEffect(() => {
    onChange?.(active)
    if (n < 2) return
    const it = list[active]
    const wait = it?.motion ? (it.hold ?? 4) * 1000 : HOLD
    const id = setTimeout(() => setActive((a) => (a + 1) % n), wait)
    return () => clearTimeout(id)
  }, [active, n]) // eslint-disable-line react-hooks/exhaustive-deps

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
      {/* Veil: an even black wash, deeper at the edges and bottom */}
      <div className="absolute inset-0 z-10 bg-black/78" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_60%_55%_at_center,rgba(0,0,0,0.55)_0%,transparent_100%)]" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.55)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 z-10 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      {/* Progress line */}
      <div className="absolute inset-x-0 bottom-0 z-20 h-px bg-paper/10">
        <div key={active} className="hr-bar h-full bg-paper/70" style={{ animationDuration: `${list[active]?.motion ? (list[active].hold ?? 4) : HOLD / 1000}s` }} />
      </div>
    </div>
  )
}

export function useReelList(items: Showcase[]) {
  return items.filter((p) => !p.scroll)
}
