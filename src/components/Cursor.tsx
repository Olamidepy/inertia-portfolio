import { useEffect, useRef, useState } from 'react'
import { gsap } from '../motion'

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string | null>(null)
  const [hot, setHot] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setEnabled(true)
    document.body.classList.add('has-cursor')
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.1 })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.1 })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })
    const move = (e: PointerEvent) => {
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
      const el = e.target as HTMLElement | null
      const t = el?.closest<HTMLElement>('[data-cursor]')
      setLabel(t ? (t.dataset.cursor ?? null) : null)
      setHot(!!el?.closest('a, button, [role="tab"], input, textarea'))
    }
    let lx = -1, ly = -1
    const track = (e: PointerEvent) => {
      lx = e.clientX
      ly = e.clientY
    }
    const recheck = () => {
      if (lx < 0) return
      const el = document.elementFromPoint(lx, ly) as HTMLElement | null
      const t = el?.closest<HTMLElement>('[data-cursor]')
      setLabel(t ? (t.dataset.cursor ?? null) : null)
      setHot(!!el?.closest('a, button, [role="tab"], input, textarea'))
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointermove', track)
    window.addEventListener('scroll', recheck, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointermove', track)
      window.removeEventListener('scroll', recheck)
      document.body.classList.remove('has-cursor')
    }
  }, [])

  return (
    <div className={enabled ? '' : 'hidden'} aria-hidden>
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[95]">
        <div
          className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full text-sm font-medium transition-[width,height,background-color,border-color] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
            label
              ? 'bg-gradient h-28 w-28 border-0 text-ink'
              : hot
                ? 'h-16 w-16 border border-paper/60 bg-paper/5'
                : 'h-9 w-9 border border-paper/30'
          }`}
        >
          <span className={`transition-opacity duration-300 ${label ? 'opacity-100' : 'opacity-0'}`}>{label}</span>
        </div>
      </div>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[96]">
        <div className={`h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper transition-opacity ${label ? 'opacity-0' : ''}`} />
      </div>
    </div>
  )
}
