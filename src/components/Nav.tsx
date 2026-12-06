import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-5 py-3 transition-all duration-500 ${
          scrolled ? 'border-line bg-ink/75 backdrop-blur-xl' : 'border-transparent bg-transparent'
        }`}
      >
        <Link to="/" className="flex items-baseline gap-0.5 text-lg font-semibold tracking-tight">
          olamide<span className="text-flame">.</span>
        </Link>
        <ul className="hidden items-center gap-8 text-sm text-paper/70 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="transition-colors hover:text-paper">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/#contact"
          className="hidden rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-flame md:inline-block"
        >
          Start a project
        </a>
        <button
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span className={`h-px w-5 bg-paper transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
          <span className={`h-px w-5 bg-paper transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
        </button>
      </nav>
      <div
        className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-line bg-ink/95 backdrop-blur-xl transition-all duration-500 md:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 border-transparent opacity-0'
        }`}
      >
        <ul className="flex flex-col p-6 text-3xl font-medium tracking-tight">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-2">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
