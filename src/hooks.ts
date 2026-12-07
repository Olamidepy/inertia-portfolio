import { useEffect, useLayoutEffect, useState, type RefObject } from 'react'
import { gsap, reduced } from './motion'

export function useLagosTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000)
    return () => clearInterval(id)
  }, [])
  return time
}

/** Runs GSAP setup scoped to a ref, reverting everything on unmount. */
export function useGsap(scope: RefObject<HTMLElement | null>, fn: () => void | (() => void), deps: unknown[] = []) {
  useLayoutEffect(() => {
    if (!scope.current) return
    const ctx = gsap.context(() => {
      if (!reduced) return fn()
    }, scope)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** Generic reveals: [data-reveal] fades up, [data-lines] slides child lines up. */
export function useReveals(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGsap(
    scope,
    () => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 60,
          opacity: 0,
          duration: 1.2,
          ease: 'expo.out',
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: 'top 90%' },
        })
      })
      gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((el) => {
        gsap.from(el.querySelectorAll('.ln > span'), {
          yPercent: 110,
          rotate: 4,
          duration: 1.3,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })
    },
    deps,
  )
}
