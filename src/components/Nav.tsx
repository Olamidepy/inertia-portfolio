import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from '../motion'
import { useBooking } from './BookCall'
import Magnetic from './Magnetic'
import { TLink } from './Transition'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/#contact' },
]

export default function Nav() {
  const booking = useBooking()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    let last = window.scrollY
    const on = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > 400 && y > last)
      last = y
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!menu.current) return
    if (open) {
      gsap
        .timeline()
        .set(menu.current, { display: 'flex' })
        .fromTo(menu.current, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 0.9, ease: 'expo.inOut' })
        .fromTo(menu.current.querySelectorAll('.mi'), { yPercent: 120 }, { yPercent: 0, stagger: 0.06, duration: 0.8, ease: 'expo.out' }, '-=0.4')
    } else {
      gsap
        .timeline()
        .to(menu.current, { clipPath: 'circle(0% at 100% 0%)', duration: 0.6, ease: 'expo.inOut' })
        .set(menu.current, { display: 'none' })
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-4 z-50 px-4 transition-transform duration-500 ${hidden && !open ? '-translate-y-28' : ''}`}
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-5 py-3 transition-all duration-500 ${
            scrolled ? 'border-line bg-ink/90 md:bg-ink/60 md:backdrop-blur-xl' : 'border-transparent'
          }`}
        >
          <TLink to="/" className="block" aria-label="Inertia Studio, home">
            <img src="/inertia-wordmark-mono.png" alt="Inertia" className="h-3.5 w-auto md:h-4" />
          </TLink>
          <ul className="hidden items-center gap-1 text-sm md:flex">
            {links.map((l) => (
              <li key={l.label}>
                <TLink to={l.href} className={`group block rounded-full px-4 py-2 hover:text-paper ${pathname === l.href ? 'text-paper' : 'text-paper/60'}`}>
                  <span className="relative block overflow-hidden">
                    <span className="block transition-transform duration-500 group-hover:-translate-y-full">{l.label}</span>
                    <span className="text-gradient absolute inset-0 translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                      {l.label}
                    </span>
                  </span>
                </TLink>
              </li>
            ))}
          </ul>
          <div className="hidden md:block">
          <Magnetic>
            <button
              onClick={booking.open}
              className="group relative block overflow-hidden rounded-full border border-paper bg-paper px-5 py-2.5 text-sm font-medium text-ink"
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-y-0" />
              <span className="relative transition-colors duration-500 group-hover:text-paper">Book a call</span>
            </button>
          </Magnetic>
          </div>
          <button
            className="relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span className={`h-px w-6 bg-paper transition-transform duration-500 ${open ? 'translate-y-[3.5px] rotate-45 bg-ink' : ''}`} />
            <span className={`h-px w-6 bg-paper transition-transform duration-500 ${open ? '-translate-y-[3.5px] -rotate-45 bg-ink' : ''}`} />
          </button>
        </nav>
      </header>
      <div ref={menu} className="fixed inset-0 z-40 bg-paper hidden flex-col justify-end p-8 pb-16 text-ink md:hidden">
        <ul className="text-6xl font-semibold tracking-[-0.05em]">
          {links.map((l) => (
            <li key={l.label} className="overflow-hidden">
              <TLink to={l.href} onClick={() => setOpen(false)} className="mi block py-1">
                {l.label}
              </TLink>
            </li>
          ))}
        </ul>
        <p className="mi mt-10 text-sm">inertia.stdio@gmail.com</p>
      </div>
    </>
  )
}
