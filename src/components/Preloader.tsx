import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, reduced } from '../motion'

export default function Preloader({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const [n, setN] = useState(0)

  useLayoutEffect(() => {
    if (reduced) {
      onReveal()
      onDone()
      return
    }
    const counter = { v: 0 }
    const ctx = gsap.context(() => {
      gsap
        .timeline({ onComplete: onDone })
        .to(counter, { v: 100, duration: 1.1, ease: 'power3.inOut', onUpdate: () => setN(Math.round(counter.v)) })
        .fromTo('.pl-logo', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power3.inOut' }, 0)
        .to('.pl-bar', { scaleX: 1, duration: 1.1, ease: 'power3.inOut' }, 0)
        .to('.pl-inner', { y: -40, opacity: 0, duration: 0.5, ease: 'power2.in' }, '+=0.15')
        .add(onReveal, '-=0.1')
        .to('.pl-panel', { yPercent: -100, duration: 0.7, stagger: 0.04, ease: 'power3.inOut' }, '<')
        .set(root.current, { display: 'none' })
    }, root)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div ref={root} className="fixed inset-0 z-[100]" aria-hidden>
      <div className="absolute inset-0 flex">
        <div className="pl-panel h-full flex-1 bg-rose" />
        <div className="pl-panel h-full flex-1 bg-flame" />
        <div className="pl-panel h-full flex-1 bg-sun" />
      </div>
      <div className="pl-panel absolute inset-0 flex items-center justify-center bg-ink">
        <div className="pl-inner flex w-[min(70vw,560px)] flex-col items-center">
          <img src="/inertia-wordmark-mono.png" alt="" className="pl-logo w-full" />
          <div className="mt-10 h-px w-full bg-line">
            <div className="pl-bar bg-gradient h-px w-full origin-left scale-x-0" />
          </div>
          <div className="mt-4 flex w-full justify-between text-xs uppercase tracking-[0.3em] text-mute">
            <span>Brand & Product Design</span>
            <span className="text-paper tabular-nums">{String(n).padStart(3, '0')}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
