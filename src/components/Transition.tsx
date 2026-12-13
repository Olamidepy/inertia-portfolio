import { createContext, useCallback, useContext, useRef, type MouseEvent, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { gsap, reduced, scrollToTarget, ScrollTrigger } from '../motion'

type Ctx = { go: (to: string) => void }
const TransitionCtx = createContext<Ctx>({ go: () => {} })

export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const overlay = useRef<HTMLDivElement>(null)
  const busy = useRef(false)

  const go = useCallback(
    (to: string) => {
      const [path, hash] = to.split('#')
      const targetPath = path || '/'
      if (targetPath === pathname) {
        if (hash) scrollToTarget(`#${hash}`)
        else scrollToTarget(0)
        return
      }
      if (busy.current) return
      if (reduced || !overlay.current) {
        navigate(targetPath)
        requestAnimationFrame(() => scrollToTarget(hash ? `#${hash}` : 0, true))
        return
      }
      busy.current = true
      const panels = overlay.current.querySelectorAll('.tp')
      const label = overlay.current.querySelector('.tl')
      gsap
        .timeline()
        .set(overlay.current, { pointerEvents: 'auto' })
        .fromTo(panels, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.6, stagger: 0.07, ease: 'expo.inOut' })
        .fromTo(label, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3 }, '-=0.25')
        .add(() => {
          navigate(targetPath)
          requestAnimationFrame(() => {
            scrollToTarget(hash ? `#${hash}` : 0, true)
            ScrollTrigger.refresh()
          })
        })
        .to(label, { opacity: 0, duration: 0.2 }, '+=0.15')
        .to(panels, { scaleY: 0, transformOrigin: '50% 0%', duration: 0.7, stagger: 0.07, ease: 'expo.inOut' })
        .set(overlay.current, { pointerEvents: 'none' })
        .add(() => {
          busy.current = false
        })
    },
    [navigate, pathname],
  )

  return (
    <TransitionCtx.Provider value={{ go }}>
      {children}
      <div ref={overlay} className="pointer-events-none fixed inset-0 z-[80] flex" aria-hidden>
        <div className="tp h-full flex-1 scale-y-0 bg-sun" />
        <div className="tp h-full flex-1 scale-y-0 bg-flame" />
        <div className="tp h-full flex-1 scale-y-0 bg-rose" />
        <div className="tp h-full flex-1 scale-y-0 bg-ink" />
        <img src="/inertia-mark-mono.png" alt="" className="tl absolute left-1/2 top-1/2 w-24 -translate-x-1/2 -translate-y-1/2 opacity-0" />
      </div>
    </TransitionCtx.Provider>
  )
}

export function useTransition() {
  return useContext(TransitionCtx)
}

export function TLink({
  to,
  children,
  className,
  onClick,
  ...rest
}: { to: string; children: ReactNode; className?: string; onClick?: () => void } & Record<string, unknown>) {
  const { go } = useTransition()
  return (
    <a
      href={to}
      className={className}
      onClick={(e: MouseEvent) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return
        e.preventDefault()
        onClick?.()
        go(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
