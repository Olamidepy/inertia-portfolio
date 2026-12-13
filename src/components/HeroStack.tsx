import { useEffect, useRef, useState } from 'react'
import { gsap } from '../motion'
import { img, video } from '../cloudinary'
import { type Showcase } from '../data'
import { TLink } from './Transition'

const VISIBLE = 4
const INTERVAL = 3400

/** Card face: plays the motion clip, scrolls a tall UI screen, or shows the image. */
function Face({ item, active }: { item: Showcase; active: boolean }) {
  const vid = useRef<HTMLVideoElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const tall = useRef<HTMLImageElement>(null)
  const src = video(item.motion)

  useEffect(() => {
    const v = vid.current
    if (v) {
      if (active) {
        v.currentTime = 0
        v.play().catch(() => {})
      } else v.pause()
    }
    const im = tall.current
    if (im && box.current) {
      gsap.killTweensOf(im)
      if (active) {
        const run = () => {
          const travel = Math.max(0, im.offsetHeight - box.current!.offsetHeight)
          gsap.fromTo(im, { y: 0 }, { y: -travel, duration: (item.hold ?? 9) - 1.6, ease: 'power1.inOut', delay: 0.8 })
        }
        if (im.complete) run()
        else im.onload = run
      } else gsap.to(im, { y: 0, duration: 0.6, delay: 0.5, ease: 'power2.out' })
    }
  }, [active, item.hold])

  if (src) {
    return <video ref={vid} src={src} poster={img(item.image, 1400)} muted loop playsInline preload="auto" className="h-full w-full object-cover" />
  }
  if (item.scroll) {
    return (
      <div ref={box} className="h-full w-full overflow-hidden bg-white">
        <img ref={tall} src={img(item.image, 1200)} alt={`${item.title} ${item.tag}`} className="block w-full will-change-transform" />
      </div>
    )
  }
  return <img src={img(item.image, 1400)} alt={`${item.title} ${item.tag}`} className="h-full w-full object-cover" loading="lazy" />
}

/**
 * A stack of project cards. Every few seconds the front card steps forward and
 * fades, and the next one settles into place. Hover pauses it.
 */
export default function HeroStack({ items }: { items: Showcase[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = items.length

  useEffect(() => {
    if (paused || n < 2) return
    const it = items[active]
    const wait = it?.hold ? it.hold * 1000 : it?.motion ? 6000 : INTERVAL
    const id = setTimeout(() => setActive((a) => (a + 1) % n), wait)
    return () => clearTimeout(id)
  }, [paused, n, active, items])

  return (
    <div className="w-full" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative aspect-[1.48] w-full">
        {items.map((p, i) => {
          const depth = (i - active + n) % n
          const leaving = depth === n - 1 && n > VISIBLE
          const shown = depth < VISIBLE
          const style = leaving
            ? { transform: 'translate3d(0, 8%, 0) scale(1.03)', opacity: 0, zIndex: 50 }
            : {
                transform: `translate3d(${depth * 2.2}%, ${-depth * 4.6}%, 0) scale(${1 - depth * 0.07})`,
                opacity: shown ? 1 - depth * 0.22 : 0,
                zIndex: 40 - depth,
              }
          const cls = `absolute inset-x-0 bottom-0 top-[11%] origin-top overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.22,0.8,0.2,1)] ${
            depth === 0 ? '' : 'pointer-events-none'
          }`
          const body = (
            <>
              <div className="absolute inset-0">
                <Face item={p} active={depth === 0} />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 to-transparent p-5 pt-16 text-paper">
                <div>
                  <p className="title text-lg">{p.title}</p>
                  <p className="mt-0.5 text-xs text-paper/70">{p.tag}</p>
                </div>
                {p.slug && <span className="shrink-0 rounded-full border border-paper/40 px-3 py-1 text-xs">View ↗</span>}
              </div>
            </>
          )
          return p.slug ? (
            <TLink key={p.image} to={`/work/${p.slug}`} data-cursor={depth === 0 ? 'View' : undefined} aria-hidden={depth !== 0} tabIndex={depth === 0 ? 0 : -1} className={cls} style={style}>
              {body}
            </TLink>
          ) : (
            <div key={p.image} aria-hidden={depth !== 0} className={cls} style={style}>
              {body}
            </div>
          )
        })}
      </div>

      <div className="mt-5 flex items-center gap-4 text-xs text-mute">
        <span className="tabular-nums text-paper">{String(active + 1).padStart(2, '0')}</span>
        <div className="flex flex-1 gap-1.5">
          {items.map((p, i) => (
            <button
              key={p.image}
              onClick={() => setActive(i)}
              aria-label={`Show ${p.title}`}
              className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${i === active ? 'bg-paper' : 'bg-paper/15 hover:bg-paper/40'}`}
            />
          ))}
        </div>
        <span className="tabular-nums">{String(n).padStart(2, '0')}</span>
      </div>
    </div>
  )
}
