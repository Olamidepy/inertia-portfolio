import { useRef } from 'react'
import { process } from '../data'
import { useGsap, useReveals } from '../hooks'
import { gsap } from '../motion'
import { G, Lines } from './Split'
import { Label } from './ui'

/**
 * Six-step process as a horizontal track. On large screens the section pins and
 * vertical scroll slides the steps sideways, with a progress line along the top.
 * On smaller screens it becomes a swipeable row that snaps card by card.
 */
export default function ProcessSteps({ n = '02' }: { n?: string }) {
  const root = useRef<HTMLElement>(null)

  useGsap(root, () => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const track = root.current!.querySelector<HTMLElement>('.ps-track')!
      const distance = () => track.scrollWidth - window.innerWidth + 80
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: '.ps-pin',
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
      gsap.fromTo('.ps-progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.ps-pin', start: 'top top', end: () => `+=${distance()}`, scrub: 0.6 } })
      // Big numbers drift against the scroll for depth
      gsap.utils.toArray<HTMLElement>('.ps-num').forEach((el) => {
        gsap.fromTo(el, { xPercent: 10 }, { xPercent: -10, ease: 'none', scrollTrigger: { trigger: el, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } })
      })
    })
    gsap.from('.ps-card', { y: 50, opacity: 0, duration: 1.1, stagger: 0.07, ease: 'expo.out', scrollTrigger: { trigger: '.ps-pin', start: 'top 80%' } })
    return () => mm.revert()
  })
  useReveals(root)

  return (
    <section ref={root} className="relative">
      <div className="ps-pin flex flex-col justify-center overflow-hidden py-24 md:py-32 lg:h-[100svh] lg:py-0">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Label n={n}>Process</Label>
              <h2 className="title text-3xl md:text-[2.9rem]">
                <Lines lines={['My design', <G>process.</G>]} />
              </h2>
            </div>
            <p data-reveal className="max-w-sm text-paper/60">
              Six steps, scaled to the size of the project. <span className="hidden lg:inline">Keep scrolling to move through them.</span>
              <span className="lg:hidden">Swipe to move through them.</span>
            </p>
          </div>
          {/* Progress line */}
          <div className="mt-10 hidden h-px w-full bg-paper/10 lg:block">
            <div className="ps-progress h-full origin-left bg-paper/80" />
          </div>
        </div>

        <ol
          className="ps-track mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:px-10 lg:mt-12 lg:snap-none lg:overflow-visible lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-10 [&::-webkit-scrollbar]:hidden"
        >
          {process.map((p, i) => (
            <li
              key={p.step}
              className="ps-card group relative flex w-[82vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl border border-line bg-panel p-7 transition-colors duration-500 hover:border-paper/30 sm:w-[60vw] md:w-[44vw] md:p-9 lg:h-[56svh] lg:min-h-[420px] lg:w-[min(30rem,34vw)]"
            >
              <div className="pointer-events-none absolute right-6 top-3 select-none">
                <span
                  className="ps-num title block text-[7rem] leading-none text-transparent opacity-60 transition-opacity duration-500 [-webkit-text-stroke:1px_rgba(245,241,234,0.28)] group-hover:opacity-100 md:text-[8.5rem]"
                >
                  0{i + 1}
                </span>
              </div>

              <div className="relative">
                <span className="text-xs uppercase tracking-[0.24em] text-paper/45">
                  Step {i + 1} / {process.length}
                </span>
              </div>

              <div className="relative mt-24 lg:mt-0">
                <h3 className="title text-3xl md:text-4xl">{p.step}</h3>
                <p className="mt-4 max-w-[22rem] leading-relaxed text-paper/60">{p.body}</p>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-paper/70">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
