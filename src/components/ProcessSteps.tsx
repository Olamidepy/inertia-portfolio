import { useRef } from 'react'
import { process } from '../data'
import { useGsap, useReveals } from '../hooks'
import { gsap } from '../motion'
import { G, Lines } from './Split'
import { Label } from './ui'

export default function ProcessSteps({ n = '02' }: { n?: string }) {
  const root = useRef<HTMLElement>(null)
  useGsap(root, () => {
    gsap.utils.toArray<HTMLElement>('.ps-card').forEach((c, i) => {
      gsap.from(c, {
        y: 80,
        rotate: i % 2 ? 3 : -3,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: c, start: 'top 90%' },
      })
    })
  })
  useReveals(root)
  return (
    <section ref={root} className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Label n={n}>Process</Label>
            <h2 className="font-wide text-4xl font-extrabold leading-[0.95] tracking-[-0.04em] md:text-6xl">
              <Lines lines={['My design', <G>process.</G>]} />
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-paper/60">
            Six steps, scaled to the size of the project.
          </p>
        </div>
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {process.map((p, i) => (
            <li
              key={p.step}
              className="ps-card group relative overflow-hidden rounded-3xl border border-line bg-panel p-8 transition-colors duration-500 hover:border-transparent"
            >
              <span className="bg-gradient absolute inset-0 translate-y-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-y-0" />
              <div className="relative transition-colors duration-500 group-hover:text-ink">
                <span className="relative block h-12">
                  <span className="font-wide text-gradient absolute left-0 top-0 text-5xl font-extrabold transition-opacity duration-500 group-hover:opacity-0">
                    0{i + 1}
                  </span>
                  <span className="font-wide absolute left-0 top-0 text-5xl font-extrabold text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    0{i + 1}
                  </span>
                </span>
                <h3 className="font-wide mt-10 text-2xl font-bold tracking-tight">{p.step}</h3>
                <p className="mt-3 leading-relaxed text-paper/60 transition-colors group-hover:text-ink/75">{p.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-paper/70 transition-colors group-hover:border-ink/25 group-hover:text-ink">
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
