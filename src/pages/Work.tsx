import { useRef, useState } from 'react'
import Cover from '../components/Cover'
import ProcessSteps from '../components/ProcessSteps'
import { G } from '../components/Split'
import TiltCard from '../components/TiltCard'
import { TLink } from '../components/Transition'
import { type Category, projects } from '../data'
import { useGsap } from '../hooks'
import { gsap } from '../motion'

export default function Work() {
  const root = useRef<HTMLElement>(null)
  const filters: ('All' | Category)[] = ['All', 'Brand', 'Product', 'Web']
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const list = projects.filter((p) => filter === 'All' || p.categories.includes(filter))

  useGsap(root, () => {
    gsap.from('.wk-title > span > span', { yPercent: 115, duration: 1.4, stagger: 0.08, ease: 'expo.out', delay: 0.4 })
    gsap.from('.wk-sub', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', delay: 0.8 })
    // Ribbon eases in from the right, then twists and lifts away as you scroll.
    gsap.from('.wk-ribbon', { opacity: 0, duration: 1.8, ease: 'power2.out', delay: 0.1 })
    gsap.from('.wk-ribbon-inner', { xPercent: 6, duration: 2.2, ease: 'expo.out', delay: 0.1 })
    gsap.to('.wk-ribbon-inner', {
      yPercent: -10,
      rotate: -3,
      scale: 1.2,
      ease: 'none',
      scrollTrigger: { trigger: '.wk-head', start: 'top top', end: 'bottom top', scrub: true },
    })
  })

  useGsap(
    root,
    () => {
      gsap.utils.toArray<HTMLElement>('.wk-card').forEach((c, i) => {
        gsap.fromTo(
          c,
          { y: 100, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', delay: (i % 2) * 0.1, scrollTrigger: { trigger: c, start: 'top 92%' } },
        )
      })
    },
    [filter],
  )

  return (
    <main ref={root}>
      <section className="wk-head relative overflow-hidden px-6 pb-16 pt-40 md:px-10">
        <div aria-hidden className="wk-ribbon pointer-events-none absolute inset-0 overflow-hidden">
          <div className="wk-ribbon-inner absolute inset-0 scale-110">
            <img src="/work-ribbon.webp" alt="" className="hr-ribbon h-full w-full object-cover object-[60%_45%] opacity-75" />
          </div>
          {/* Keep the headline side readable, and melt every edge into black */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_20%_45%,rgba(0,0,0,0.6)_0%,transparent_100%)]" />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-ink to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <h1 className="wk-title title text-[clamp(2.6rem,6vw,5.2rem)]">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="inline-block">Selected</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="inline-block">
                <G>projects.</G>
              </span>
            </span>
          </h1>
          <div className="wk-sub mt-12 flex flex-col justify-between gap-6 border-t border-line pt-8 md:flex-row md:items-center">
            <p className="max-w-md text-paper/65">
              Brand identities, products and websites for startups, businesses and founders. Pick a discipline to filter.
            </p>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {filters.map((f) => (
                <button
                  key={f}
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-5 py-2.5 text-sm transition-all duration-300 ${
                    filter === f ? 'bg-gradient text-ink' : 'border border-line text-paper/70 hover:border-paper/40 hover:text-paper'
                  }`}
                >
                  {f}
                  <span className="ml-1.5 opacity-60">
                    {f === 'All' ? projects.length : projects.filter((p) => p.categories.includes(f)).length}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-x-10 gap-y-24 md:grid-cols-2 md:gap-y-32">
          {list.map((p, i) => (
            <TLink key={p.slug} to={`/work/${p.slug}`} className={`wk-card group block ${i % 2 === 1 ? 'md:mt-28' : ''}`} data-cursor="View">
              <TiltCard className="overflow-hidden rounded-3xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <div className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-105">
                    <Cover project={p} />
                  </div>
                </div>
              </TiltCard>
              <div className="mt-7 flex items-center justify-between gap-6 border-t border-line pt-5 text-[11px] uppercase tracking-[0.22em] text-mute">
                <span>{p.categories.join(' · ')}</span>
                <span>{p.year}</span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-6">
                <div>
                  <h2 className="title text-[1.75rem] leading-[1.1] md:text-[2.1rem]">{p.title}</h2>
                  <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-paper/55">{p.tagline}</p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-lg transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-rose group-hover:text-ink">
                  ↗
                </span>
              </div>
            </TLink>
          ))}
        </div>
        <div className="mx-auto mt-24 flex max-w-7xl flex-col items-start justify-between gap-6 border-t border-line pt-10 md:flex-row md:items-center">
          <p className="title text-2xl md:text-3xl">
            More work lives on <span className="tone">Instagram.</span>
          </p>
          <a
            href="https://www.instagram.com/inertiastudio_ng"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-paper px-6 py-3 font-medium text-ink transition-opacity hover:opacity-80"
            data-cursor="Open"
          >
            See more on Instagram ↗
          </a>
        </div>
      </section>

      <ProcessSteps n="02" />
    </main>
  )
}
