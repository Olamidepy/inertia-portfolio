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
      const veil = overlay.current
      gsap
        .timeline()
        .set(veil, { pointerEvents: 'auto' })
        .to(veil, { opacity: 1, duration: 0.35, ease: 'power2.inOut' })
        .add(() => {
          navigate(targetPath)
          requestAnimationFrame(() => {
            scrollToTarget(hash ? `#${hash}` : 0, true)
            ScrollTrigger.refresh()
          })
        })
        .to(veil, { opacity: 0, duration: 0.45, ease: 'power2.out' }, '+=0.1')
        .set(veil, { pointerEvents: 'none' })
        .add(() => {
          busy.current = false
        })
    },
    [navigate, pathname],
  )

  return (
    <TransitionCtx.Provider value={{ go }}>
      {children}
      <div ref={overlay} className="pointer-events-none fixed inset-0 z-[80] bg-ink opacity-0" aria-hidden />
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
