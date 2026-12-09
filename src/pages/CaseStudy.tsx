import { useRef } from 'react'
import { useParams } from 'react-router-dom'
import Cover from '../components/Cover'
import { G, Lines } from '../components/Split'
import { TLink } from '../components/Transition'
import { img } from '../cloudinary'
import { projects } from '../data'
import { useGsap, useReveals } from '../hooks'
import { gsap } from '../motion'
import NotFound from './NotFound'

export default function CaseStudy() {
  const { slug } = useParams()
  const root = useRef<HTMLElement>(null)
  const i = projects.findIndex((p) => p.slug === slug)

  useGsap(
    root,
    () => {
      gsap.from('.cs-title > span', { yPercent: 110, duration: 1.4, ease: 'expo.out', delay: 0.5 })
      gsap.from('.cs-meta > *', { y: 30, opacity: 0, stagger: 0.08, duration: 1, ease: 'expo.out', delay: 0.7 })
      gsap.fromTo(
        '.cs-hero',
        { clipPath: 'inset(20% 10% 0% 10% round 32px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: '.cs-hero', start: 'top 85%', end: 'top 15%', scrub: true },
        },
      )
      gsap.to('.cs-hero-inner', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: { trigger: '.cs-hero', start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.from('.cs-next', {
        yPercent: 40,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: '.cs-next', start: 'top bottom', end: 'top 60%', scrub: true },
      })
    },
    [slug],
  )
  useReveals(root, [slug])

  if (i < 0) return <NotFound />
  const p = projects[i]
  const next = projects[(i + 1) % projects.length]

  return (
    <main ref={root} className="pt-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <TLink to="/work" className="text-sm text-mute hover:text-paper">
          ← All work
        </TLink>
        <p className="mt-10 text-xs uppercase tracking-[0.25em]">
          <span className="text-gradient">{p.categories.join(' / ')}</span>
        </p>
        <h1 className="cs-title font-wide mt-4 overflow-hidden pb-[0.08em] text-[clamp(3.5rem,11vw,10rem)] font-extrabold leading-[0.9] tracking-[-0.05em]">
          <span className="inline-block">{p.title}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-xl text-paper/70 md:text-2xl">{p.tagline}</p>

        <dl className="cs-meta mt-14 grid grid-cols-2 gap-6 border-y border-line py-8 md:grid-cols-4">
          {[
            ['Client', p.client],
            ['Role', p.role],
            ['Year', p.year],
            ['Scope', p.categories.join(', ')],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs uppercase tracking-[0.2em] text-mute">{k}</dt>
              <dd className="mt-2">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="cs-hero mt-14 aspect-[16/9] overflow-hidden">
        <div className="cs-hero-inner h-[115%] -mt-[7.5%]">
          <Cover project={p} size="lg" />
        </div>
      </div>

      <div className="mx-auto mt-28 grid max-w-6xl gap-x-16 gap-y-20 px-6 md:grid-cols-[1fr_1.8fr] md:px-10">
        <h2 data-reveal className="text-xs uppercase tracking-[0.25em] text-mute">
          Overview
        </h2>
        <p className="text-3xl font-medium leading-[1.15] tracking-[-0.03em] md:text-4xl">
          <span data-reveal className="block">{p.summary}</span>
        </p>

        <h2 data-reveal className="text-xs uppercase tracking-[0.25em] text-mute">
          The challenge
        </h2>
        <p data-reveal className="text-lg leading-relaxed text-paper/70">
          {p.challenge}
        </p>

        <h2 data-reveal className="text-xs uppercase tracking-[0.25em] text-mute">
          Approach
        </h2>
        <ol className="space-y-6">
          {p.approach.map((a, n) => (
            <li key={a} data-reveal className="grid grid-cols-[3.5rem_1fr] border-t border-line pt-6 text-lg leading-relaxed text-paper/85">
              <span className="text-gradient font-serif text-3xl italic">0{n + 1}</span>
              {a}
            </li>
          ))}
        </ol>

        <h2 data-reveal className="text-xs uppercase tracking-[0.25em] text-mute">
          Deliverables
        </h2>
        <ul data-reveal className="flex flex-wrap gap-2">
          {p.deliverables.map((d) => (
            <li key={d} className="rounded-full border border-line px-4 py-2 text-paper/80">
              {d}
            </li>
          ))}
        </ul>

        <h2 data-reveal className="text-xs uppercase tracking-[0.25em] text-mute">
          Outcome
        </h2>
        <div data-reveal>
          <p className="text-2xl leading-snug tracking-tight text-paper/85">{p.outcome}</p>
          {p.link && (
            <a href={p.link.href} target="_blank" rel="noreferrer" className="bg-gradient-anim mt-8 inline-block rounded-full px-6 py-3 font-medium text-ink">
              {p.link.label} ↗
            </a>
          )}
        </div>
      </div>

      {p.gallery && p.gallery.length > 0 && (
        <div className="mx-auto mt-28 grid max-w-7xl gap-4 px-6 md:grid-cols-2 md:px-10">
          {p.gallery.map((g, n) => (
            <img
              key={g}
              data-reveal
              src={img(g, 1800)}
              alt={`${p.title} image ${n + 1}`}
              loading="lazy"
              className={`w-full rounded-3xl object-cover ${n % 3 === 0 ? 'md:col-span-2' : ''}`}
            />
          ))}
        </div>
      )}

      <TLink to={`/work/${next.slug}`} className="group relative mt-40 block overflow-hidden border-t border-line" data-cursor="Next">
        <div className="bg-gradient-anim absolute inset-0 origin-bottom scale-y-0 transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-y-100" />
        <div className="cs-next relative mx-auto max-w-7xl px-6 py-24 md:px-10">
          <p className="text-xs uppercase tracking-[0.25em] text-mute transition-colors group-hover:text-ink/70">Next project</p>
          <p className="font-wide mt-4 text-[clamp(2.6rem,8vw,7.5rem)] font-extrabold leading-none tracking-[-0.05em] transition-colors group-hover:text-ink">
            <Lines lines={[<>{next.title} <span className="inline-block transition-transform duration-500 group-hover:translate-x-6">→</span></>]} />
          </p>
          <p className="mt-4 text-paper/60 transition-colors group-hover:text-ink/70">
            <G>{next.tagline}</G>
          </p>
        </div>
      </TLink>
    </main>
  )
}
