import { useEffect, useRef, useState } from 'react'
import { video } from '../cloudinary'
import { type Project } from '../data'
import Cover from './Cover'
import { TLink } from './Transition'

const VISIBLE = 4
const INTERVAL = 3400

/** Card face: plays the project's motion clip when set, otherwise shows its cover. */
function Face({ project, active }: { project: Project; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const src = video(project.motion)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (active) v.play().catch(() => {})
    else v.pause()
  }, [active])
  if (src) {
    return <video ref={ref} src={src} muted loop playsInline preload="metadata" className="h-full w-full object-cover" />
  }
  return <Cover project={project} bare />
}

/**
 * A stack of project cards. Every few seconds the front card steps forward and
 * fades, and the next one settles into place. Hover pauses it.
 */
export default function HeroStack({ items }: { items: Project[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = items.length

  useEffect(() => {
    if (paused || n < 2) return
    const id = setInterval(() => setActive((a) => (a + 1) % n), INTERVAL)
    return () => clearInterval(id)
  }, [paused, n])

  return (
    <div className="w-full" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative aspect-[5/4] w-full pt-[11%]">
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
          return (
            <TLink
              key={p.slug}
              to={`/work/${p.slug}`}
              data-cursor={depth === 0 ? 'View' : undefined}
              aria-hidden={depth !== 0}
              tabIndex={depth === 0 ? 0 : -1}
              className={`absolute inset-x-0 bottom-0 top-[11%] origin-top overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.22,0.8,0.2,1)] ${
                depth === 0 ? '' : 'pointer-events-none'
              }`}
              style={style}
            >
              <div className="absolute inset-0">
                <Face project={p} active={depth === 0} />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/70 to-transparent p-5 pt-16 text-paper">
                <div>
                  <p className="title text-xl">{p.title}</p>
                  <p className="mt-1 text-xs text-paper/70">{p.categories.join(' · ')}</p>
                </div>
                <span className="shrink-0 rounded-full border border-paper/40 px-3 py-1 text-xs">View ↗</span>
              </div>
            </TLink>
          )
        })}
      </div>

      <div className="mt-5 flex items-center gap-4 text-xs text-mute">
        <span className="tabular-nums text-paper">{String(active + 1).padStart(2, '0')}</span>
        <div className="flex flex-1 gap-1.5">
          {items.map((p, i) => (
            <button
              key={p.slug}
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
