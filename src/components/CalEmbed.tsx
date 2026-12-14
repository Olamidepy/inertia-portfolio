import { useEffect, useId, useRef, useState } from 'react'
import { profile } from '../data'

/* Cal.com inline embed, loaded without an extra npm package. */

type CalFn = ((...args: unknown[]) => void) & { loaded?: boolean; ns: Record<string, (...args: unknown[]) => void>; q?: unknown[] }
declare global {
  interface Window {
    Cal?: CalFn
  }
}

function loadCal() {
  if (window.Cal) return window.Cal
  /* Official Cal.com loader, rewritten from their embed snippet. */
  const push = (a: { q: unknown[] }, ar: unknown) => a.q.push(ar)
  const cal = function (...ar: unknown[]) {
    const c = window.Cal as CalFn & { q: unknown[] }
    if (!c.loaded) {
      c.ns = {}
      c.q = c.q || []
      const s = document.createElement('script')
      s.src = 'https://app.cal.com/embed/embed.js'
      document.head.appendChild(s)
      c.loaded = true
    }
    if (ar[0] === 'init') {
      const api = function (...a: unknown[]) {
        push(api as unknown as { q: unknown[] }, a)
      } as unknown as ((...a: unknown[]) => void) & { q: unknown[] }
      api.q = api.q || []
      const namespace = ar[1]
      if (typeof namespace === 'string') {
        c.ns[namespace] = c.ns[namespace] || api
        push(c.ns[namespace] as unknown as { q: unknown[] }, ar)
        push(c, ['initNamespace', namespace])
      } else push(c, ar)
      return
    }
    push(c, ar)
  } as CalFn
  window.Cal = cal
  return cal
}

/**
 * Shows the Cal.com booking calendar inline.
 * `link` is your Cal.com event path, for example 'olamide/30min'.
 */
export default function CalEmbed({ link, theme = 'light', className = '' }: { link: string; theme?: 'light' | 'dark'; className?: string }) {
  const raw = useId()
  const ns = 'cal' + raw.replace(/[^a-zA-Z0-9]/g, '')
  const box = useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = useState(false)

  // Hide the placeholder once Cal.com's iframe has loaded (with a safety timeout).
  useEffect(() => {
    const el = box.current
    if (!el) return
    let done = false
    const finish = () => {
      if (done) return
      done = true
      setTimeout(() => setLoaded(true), 350)
    }
    const watch = () => {
      const f = el.querySelector('iframe')
      if (f) {
        f.addEventListener('load', finish, { once: true })
        return true
      }
      return false
    }
    const mo = new MutationObserver(() => watch() && mo.disconnect())
    if (!watch()) mo.observe(el, { childList: true, subtree: true })
    const t = setTimeout(finish, 9000)
    return () => {
      mo.disconnect()
      clearTimeout(t)
    }
  }, [])

  useEffect(() => {
    if (!box.current) return
    box.current.id = ns
    const Cal = loadCal()
    Cal('init', ns, { origin: 'https://app.cal.com' })
    const api = window.Cal!.ns[ns]
    api('inline', { elementOrSelector: `#${ns}`, calLink: link, config: { layout: 'month_view', theme } })
    api('ui', {
      theme,
      layout: 'month_view',
      hideEventTypeDetails: false,
      cssVarsPerTheme: { light: { 'cal-brand': '#050505' }, dark: { 'cal-brand': '#f5f1ea' } },
    })
  }, [link, ns, theme])

  return (
    <div className={`relative w-full ${className}`}>
      <div ref={box} className={`w-full overflow-auto transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`} />
      {!loaded && <CalSkeleton dark={theme === 'dark'} />}
    </div>
  )
}

/** Instant stand-in while the calendar loads: meeting details and a pulsing month grid. */
function CalSkeleton({ dark }: { dark: boolean }) {
  const ink = dark ? 'text-paper' : 'text-ink'
  const block = dark ? 'bg-paper/10' : 'bg-ink/[0.07]'
  return (
    <div aria-hidden className={`absolute inset-0 px-6 pb-10 pt-6 ${ink}`}>
      {profile.portrait && <img src="/olamide-sm.webp" alt="" className="h-12 w-12 rounded-full object-cover" />}
      <p className="mt-3 text-sm opacity-55">{profile.fullName}</p>
      <p className="title mt-1 text-2xl">30 Min Meeting</p>
      <ul className="mt-4 space-y-2 text-[15px] opacity-80">
        <li>◷ 30 min</li>
        <li>▶ Google Meet</li>
      </ul>
      <div className="mt-8 animate-pulse">
        <div className={`h-5 w-36 rounded ${block}`} />
        <div className="mt-5 grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }, (_, i) => (
            <div key={i} className={`aspect-square rounded-lg ${block}`} />
          ))}
        </div>
      </div>
      <p className="mt-6 text-sm opacity-50">Loading the calendar…</p>
    </div>
  )
}
