import { useRef } from 'react'
import { profile, socials } from '../data'
import { useGsap, useLagosTime } from '../hooks'
import { gsap, scrollToTarget } from '../motion'
import Magnetic from './Magnetic'

export default function Footer() {
  const time = useLagosTime()
  const root = useRef<HTMLElement>(null)
  useGsap(root, () => {
    gsap.from('.ft-mark', {
      yPercent: 60,
      opacity: 0,
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
    })
  })

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-line px-6 pt-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <h2 className="font-wide text-[clamp(2.3rem,6vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            Got an idea?
            <br />
            Let’s give it <span className="font-serif font-normal italic text-gradient">momentum.</span>
          </h2>
          <Magnetic strength={0.5}>
            <a
              href={`mailto:${profile.email}`}
              className="bg-gradient-anim flex h-40 w-40 items-center justify-center rounded-full text-center font-medium text-ink transition-transform duration-500 hover:scale-110 md:h-48 md:w-48"
            >
              Email me ↗
            </a>
          </Magnetic>
        </div>
        <div className="mt-20 grid gap-10 text-sm text-paper/60 md:grid-cols-4">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-mute">Email</p>
            <a className="hover:text-paper" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-mute">Local time</p>
            <p>
              {profile.location}, {time}
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-mute">Elsewhere</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a className="hover:text-paper" href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-line pt-6 text-xs text-mute md:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.fullName}. {profile.studio}.
          </p>
          <button onClick={() => scrollToTarget(0)} className="text-left hover:text-paper">
            Back to top ↑
          </button>
        </div>
      </div>
      <img src="/inertia-wordmark.png" alt="" aria-hidden className="ft-mark mx-auto mt-12 w-full max-w-[1600px] translate-y-[18%] px-4 opacity-90" />
    </footer>
  )
}
