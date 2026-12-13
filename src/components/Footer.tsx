import { useRef } from 'react'
import { profile, socials } from '../data'
import { useGsap, useLagosTime } from '../hooks'
import { gsap, scrollToTarget } from '../motion'
import { TLink } from './Transition'

export default function Footer() {
  const time = useLagosTime()
  const root = useRef<HTMLElement>(null)
  useGsap(root, () => {
    gsap.from('.ft-mark', {
      yPercent: 50,
      opacity: 0,
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
    })
  })

  const col = 'mb-4 text-xs uppercase tracking-[0.2em] text-mute'
  const link = 'block py-1 text-paper/70 transition-colors hover:text-paper'

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-line px-6 pt-20 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 border-b border-line pb-16 md:flex-row md:items-end">
          <h2 className="font-wide text-[clamp(2.2rem,5.5vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            Got something
            <br />
            <span className="font-serif font-normal">worth building?</span>
          </h2>
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-3 rounded-full bg-paper px-7 py-4 font-semibold text-ink transition-transform hover:scale-105"
          >
            {profile.email}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>

        <div className="grid gap-10 py-14 text-sm sm:grid-cols-2 md:grid-cols-4">
          <div>
            <p className={col}>Navigation</p>
            <button onClick={() => scrollToTarget(0)} className={link}>
              Back to the top
            </button>
            <TLink to="/work" className={link}>
              Work
            </TLink>
            <TLink to="/about" className={link}>
              About
            </TLink>
            <TLink to="/#contact" className={link}>
              Contact
            </TLink>
          </div>
          <div>
            <p className={col}>Socials</p>
            {socials.map((s) => (
              <a key={s.label} className={link} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
          <div>
            <p className={col}>Studio</p>
            <p className="py-1 text-paper/70">{profile.studio}</p>
            <p className="py-1 text-paper/70">{profile.location}</p>
            <p className="py-1 text-paper/70">{time} local time</p>
          </div>
          <div>
            <p className={col}>Contact</p>
            <a className={link} href={`mailto:${profile.email}`}>
              Email
            </a>
            <a className={link} href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <p className="mt-6 max-w-[14rem] font-serif text-lg leading-snug text-paper/80">Simple ideas, carried all the way.</p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-line py-6 text-xs text-mute md:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.fullName}
          </p>
        </div>
      </div>
      <img src="/inertia-wordmark-mono.png" alt="" aria-hidden className="ft-mark mx-auto mt-6 w-full max-w-[1600px] translate-y-[18%] px-4" />
    </footer>
  )
}
