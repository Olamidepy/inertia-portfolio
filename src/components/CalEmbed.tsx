import { useEffect, useId, useRef } from 'react'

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

  return <div ref={box} className={`w-full overflow-auto ${className}`} />
}
