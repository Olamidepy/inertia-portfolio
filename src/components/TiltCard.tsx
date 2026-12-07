import { useRef, type ReactNode } from 'react'
import { gsap, reduced } from '../motion'

export default function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const glare = useRef<HTMLDivElement>(null)
  const onMove = (e: React.PointerEvent) => {
    if (reduced || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    gsap.to(ref.current, { rotateY: px * 10, rotateX: -py * 10, duration: 0.6, ease: 'power3' })
    if (glare.current)
      gsap.to(glare.current, {
        opacity: 1,
        background: `radial-gradient(circle at ${(px + 0.5) * 100}% ${(py + 0.5) * 100}%, rgba(255,255,255,.25), transparent 50%)`,
        duration: 0.3,
      })
  }
  const onLeave = () => {
    if (!ref.current) return
    gsap.to(ref.current, { rotateY: 0, rotateX: 0, duration: 1, ease: 'elastic.out(1, 0.4)' })
    if (glare.current) gsap.to(glare.current, { opacity: 0, duration: 0.5 })
  }
  return (
    <div style={{ perspective: 1000 }}>
      <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`relative will-change-transform ${className}`}>
        {children}
        <div ref={glare} className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay" />
      </div>
    </div>
  )
}
