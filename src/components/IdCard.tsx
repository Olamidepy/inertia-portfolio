import { useEffect, useRef } from 'react'
import { img } from '../cloudinary'
import { profile } from '../data'
import { gsap, reduced } from '../motion'
import BlobField from './BlobField'

/** A hanging studio pass that swings toward the cursor and can be flicked. */
export default function IdCard() {
  const card = useRef<HTMLDivElement>(null)
  const portrait = img(profile.portrait, 900)

  useEffect(() => {
    const el = card.current
    if (!el || reduced) return
    gsap.fromTo(el, { rotate: -14, y: -60, opacity: 0 }, { rotate: 0, y: 0, opacity: 1, duration: 2, ease: 'elastic.out(1, 0.35)', delay: 0.4 })
    const rot = gsap.quickTo(el, 'rotate', { duration: 1.4, ease: 'elastic.out(1, 0.3)' })
    const ry = gsap.quickTo(el, 'rotateY', { duration: 1, ease: 'power3' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth
      rot(gsap.utils.clamp(-10, 10, dx * 18))
      ry(gsap.utils.clamp(-18, 18, dx * 30))
    }
    const flick = () => {
      gsap.fromTo(el, { rotate: 22 }, { rotate: 0, duration: 2.2, ease: 'elastic.out(1.2, 0.2)' })
    }
    window.addEventListener('pointermove', move)
    el.addEventListener('click', flick)
    return () => {
      window.removeEventListener('pointermove', move)
      el.removeEventListener('click', flick)
    }
  }, [])

  return (
    <div className="relative flex flex-col items-center" style={{ perspective: 1200 }}>
      <div className="bg-gradient h-24 w-3 rounded-b-sm opacity-90 md:h-32" />
      <div
        ref={card}
        className="relative -mt-2 w-[min(78vw,320px)] origin-top cursor-grab select-none rounded-[28px] border border-white/10 bg-panel/90 p-3 shadow-[0_40px_120px_-20px_rgba(255,46,85,0.45)] backdrop-blur-xl active:cursor-grabbing"
        data-cursor="Flick"
      >
        <div className="mx-auto mb-3 h-2 w-14 rounded-full bg-ink" />
        <div className="relative aspect-[4/4.4] overflow-hidden rounded-[20px]">
          {portrait ? (
            <img src={portrait} alt={profile.fullName} className="h-full w-full object-cover" />
          ) : (
            <>
              <BlobField />
              <img src="/inertia-mark.png" alt="" className="absolute left-1/2 top-1/2 w-24 -translate-x-1/2 -translate-y-1/2 opacity-90" />
            </>
          )}
          <span className="absolute left-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] backdrop-blur">
            Inertia Pass 2026
          </span>
        </div>
        <div className="px-2 pb-2 pt-4">
          <p className="font-wide text-xl font-bold tracking-tight">{profile.name}</p>
          <p className="text-sm text-paper/60">{profile.role}</p>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4 text-xs">
            <div>
              <dt className="text-mute">Experience</dt>
              <dd className="mt-0.5 font-medium">{profile.years}</dd>
            </div>
            <div>
              <dt className="text-mute">Based</dt>
              <dd className="mt-0.5 font-medium">{profile.base}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-mute">Email</dt>
              <dd className="mt-0.5 truncate font-medium">{profile.email}</dd>
            </div>
          </dl>
          <div className="mt-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs">
              <span className="live-dot h-2 w-2 rounded-full bg-green-400" />
              Available
            </span>
            <img src="/inertia-wordmark.png" alt="" className="h-2.5 opacity-70" />
          </div>
        </div>
      </div>
    </div>
  )
}
