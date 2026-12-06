import { Link, useParams } from 'react-router-dom'
import Cover from '../components/Cover'
import { projects } from '../data'
import { useReveal } from '../hooks'
import NotFound from './NotFound'

export default function CaseStudy() {
  const { slug } = useParams()
  useReveal()
  const i = projects.findIndex((p) => p.slug === slug)
  if (i < 0) return <NotFound />
  const p = projects[i]
  const next = projects[(i + 1) % projects.length]

  return (
    <main className="px-6 pt-36 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Link to="/#work" className="text-sm text-mute hover:text-paper">
          ← All work
        </Link>
        <p className="mt-10 text-xs uppercase tracking-[0.2em] text-flame">{p.categories.join(' / ')}</p>
        <h1 className="mt-4 text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.92] tracking-[-0.05em]">{p.title}</h1>
        <p className="mt-6 max-w-2xl text-xl text-paper/70 md:text-2xl">{p.tagline}</p>

        <dl className="mt-14 grid grid-cols-2 gap-6 border-y border-line py-8 md:grid-cols-4">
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

      <div className="reveal mx-auto mt-14 aspect-[16/9] max-w-7xl overflow-hidden rounded-3xl">
        <Cover project={p} size="lg" />
      </div>

      <div className="mx-auto mt-24 grid max-w-6xl gap-16 md:grid-cols-[1fr_1.6fr]">
        <h2 className="reveal text-xs uppercase tracking-[0.2em] text-mute">Overview</h2>
        <p className="reveal text-2xl leading-snug tracking-tight md:text-3xl">{p.summary}</p>

        <h2 className="reveal text-xs uppercase tracking-[0.2em] text-mute">The challenge</h2>
        <p className="reveal text-lg leading-relaxed text-paper/70">{p.challenge}</p>

        <h2 className="reveal text-xs uppercase tracking-[0.2em] text-mute">Approach</h2>
        <ol className="space-y-6">
          {p.approach.map((a, n) => (
            <li key={a} className="reveal grid grid-cols-[3rem_1fr] border-t border-line pt-6 text-lg leading-relaxed text-paper/80">
              <span className="font-serif text-2xl italic text-flame">{n + 1}</span>
              {a}
            </li>
          ))}
        </ol>

        <h2 className="reveal text-xs uppercase tracking-[0.2em] text-mute">Deliverables</h2>
        <ul className="reveal flex flex-wrap gap-2">
          {p.deliverables.map((d) => (
            <li key={d} className="rounded-full border border-line px-4 py-2 text-paper/80">
              {d}
            </li>
          ))}
        </ul>

        <h2 className="reveal text-xs uppercase tracking-[0.2em] text-mute">Outcome</h2>
        <div className="reveal">
          <p className="text-lg leading-relaxed text-paper/70">{p.outcome}</p>
          {p.link && (
            <a
              href={p.link.href}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-block rounded-full bg-flame px-6 py-3 font-medium text-ink"
            >
              {p.link.label} ↗
            </a>
          )}
        </div>
      </div>

      <Link
        to={`/work/${next.slug}`}
        className="group mx-auto mt-32 block max-w-6xl border-t border-line py-16"
        data-cursor="Next"
      >
        <p className="text-xs uppercase tracking-[0.2em] text-mute">Next project</p>
        <p className="mt-4 text-[clamp(2.5rem,8vw,6.5rem)] font-semibold leading-none tracking-[-0.045em] transition-colors group-hover:text-flame">
          {next.title} <span className="inline-block transition-transform duration-500 group-hover:translate-x-4">→</span>
        </p>
      </Link>
    </main>
  )
}
