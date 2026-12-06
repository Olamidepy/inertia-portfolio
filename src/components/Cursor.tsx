import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string | null>(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0
    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      setLabel(t ? t.dataset.cursor ?? null : null)
    }
    const tick = () => {
      cx += (x - cx) * 0.18
      cy += (y - cy) * 0.18
      if (ref.current) ref.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move)
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} className="pointer-events-none fixed left-0 top-0 z-[70] hidden md:block" aria-hidden>
      <div
        className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-flame text-ink text-sm font-medium transition-all duration-300 ${
          label ? 'h-24 w-24 opacity-100' : 'h-0 w-0 opacity-0'
        }`}
      >
        {label}
      </div>
    </div>
  )
}
