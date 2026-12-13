import { useRef } from 'react'
import { profile, socials } from '../data'
import { useLagosTime } from '../hooks'
import { scrollToTarget } from '../motion'
import { TLink } from './Transition'

function nextMonth() {
  const d = new Date()
  d.setDate(1)
  d.setMonth(d.getMonth() + 1)
  return d.toLocaleString('en-GB', { month: 'long', year: 'numeric' })
}

export default function Footer() {
  const time = useLagosTime()
  const root = useRef<HTMLElement>(null)
  const col = 'mb-4 text-xs uppercase tracking-[0.2em] text-mute'
  const link = 'block py-1 text-paper/70 transition-colors hover:text-paper'

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-line px-6 pt-20 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-line pb-16 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="mb-5 text-sm text-mute">30 minutes, free</p>
            <h2 className="title max-w-xl text-[clamp(2rem,3.6vw,3.2rem)]">
              So let’s make yours <span className="tone">the one they remember.</span>
            </h2>
          </div>
          <div className="max-w-md md:justify-self-end">
            <p className="leading-relaxed text-paper/55">
              <span className="font-medium text-paper">Booking projects for {nextMonth()}.</span> We look at your brand, product or website
              together and I tell you what I’d fix first. The advice is yours to keep, whatever you decide.
            </p>
            <a
              href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent("Hi Olamide, I'd like to book an intro call.")}`}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-block rounded-full bg-paper px-6 py-3.5 font-semibold text-ink transition-opacity hover:opacity-85"
            >
              Book an intro call ↗
            </a>
          </div>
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
            <a className={link} href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
        </div>

        <div className="grid gap-12 border-t border-line pb-10 pt-14 md:grid-cols-[1fr_1.35fr] md:items-end">
          <div className="max-w-xs">
            <p className="text-sm font-medium">Philosophy</p>
            <p className="mt-3 text-sm leading-relaxed text-paper/55">
              Inertia is the idea that things keep moving once they start. I build brands the same way: one clear idea, carried through
              every touchpoint until it runs on its own.
            </p>
            <p className="mt-8 text-xs text-mute">
              © {new Date().getFullYear()} {profile.fullName}
            </p>
          </div>
          <img src="/inertia-wordmark-mono.png" alt={profile.studio} className="w-full md:justify-self-end" />
        </div>
      </div>
    </footer>
  )
}
