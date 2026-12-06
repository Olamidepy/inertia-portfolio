import { useState } from 'react'
import { Link } from 'react-router-dom'
import Cover from '../components/Cover'
import ProjectCard from '../components/ProjectCard'
import Contact from '../components/Contact'
import {
  type Category,
  education,
  experience,
  faqs,
  process,
  profile,
  projects,
  services,
  stats,
  tools,
} from '../data'
import { useLagosTime, useReveal } from '../hooks'

function Label({ n, children }: { n: string; children: string }) {
  return (
    <p className="reveal mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-mute">
      <span className="text-flame">{n}</span>
      <span className="h-px w-8 bg-line" />
      {children}
    </p>
  )
}

function Hero() {
  const time = useLagosTime()
  const words: [string, boolean][] = [
    ['Brands', false],
    ['people', false],
    ['remember.', true],
    ['Products', false],
    ['people', false],
    ['use.', true],
  ]
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-end px-6 pb-12 pt-32 md:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-10 flex flex-wrap items-center gap-3 text-sm text-paper/70">
          <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5">
            <span className="live-dot h-2 w-2 rounded-full bg-green-400" />
            Available for new projects
          </span>
          <span className="rounded-full border border-line px-3 py-1.5">
            {profile.location} · {time}
          </span>
        </div>
        <h1 className="text-[clamp(3rem,10.5vw,9.5rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
          {words.map(([w, serif], i) => (
            <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
              <span
                className={`rise ${serif ? 'font-serif font-normal italic tracking-[-0.02em] text-flame' : ''}`}
                style={{ animationDelay: `${0.1 + i * 0.08}s` }}
              >
                {w}
              </span>
            </span>
          ))}
        </h1>
        <div className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-[1.2fr_1fr] md:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-paper/70 md:text-xl">
            I’m {profile.name}, a brand identity and product designer. I build identities for startups and
            businesses, design the products they live in, and write the frontend that takes them live.
          </p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a
              href="#work"
              className="rounded-full bg-flame px-6 py-3.5 font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              See selected work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line px-6 py-3.5 font-medium transition-colors hover:border-paper"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Ticker() {
  const items = ['Brand strategy', 'Visual identity', 'Logo design', 'UI/UX', 'Design systems', 'Web design', 'Frontend build', 'Brand guidelines']
  const row = [...items, ...items]
  return (
    <div className="marquee-wrap overflow-hidden border-y border-line py-6">
      <div className="marquee flex w-max gap-10 whitespace-nowrap text-3xl font-medium tracking-tight md:text-5xl">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t}
            <span className="h-3 w-3 rounded-full bg-flame" />
          </span>
        ))}
      </div>
    </div>
  )
}

function Work() {
  const featured = projects.filter((p) => p.featured)
  const filters: ('All' | Category)[] = ['All', 'Brand', 'Product', 'Web']
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [hover, setHover] = useState<string | null>(null)
  const list = projects.filter((p) => filter === 'All' || p.categories.includes(filter))
  const hovered = projects.find((p) => p.slug === hover)

  return (
    <section id="work" className="px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Label n="01">Selected work</Label>
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="reveal max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-6xl">
            Identities and products, <span className="font-serif font-normal italic">built to last.</span>
          </h2>
          <p className="reveal max-w-sm text-paper/60">
            A few projects from the last three years, across brand, product and web.
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {featured.map((p, i) => (
            <div key={p.slug} className={i % 2 === 1 ? 'md:mt-24' : ''}>
              <ProjectCard project={p} index={i} tall={i % 3 === 0} />
            </div>
          ))}
        </div>

        <div className="mt-32">
          <div className="reveal mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <h3 className="text-2xl font-medium tracking-tight">Project index</h3>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {filters.map((f) => (
                <button
                  key={f}
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-4 py-2 text-sm transition-colors ${
                    filter === f ? 'bg-paper text-ink' : 'border border-line text-paper/70 hover:text-paper'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="relative" onMouseLeave={() => setHover(null)}>
            <ul className="border-t border-line">
              {list.map((p) => (
                <li key={p.slug} onMouseEnter={() => setHover(p.slug)}>
                  <Link
                    to={`/work/${p.slug}`}
                    className={`grid grid-cols-[1fr_auto] items-center gap-4 border-b border-line py-6 transition-all duration-300 md:grid-cols-[1.3fr_1.4fr_1fr_auto] ${
                      hover && hover !== p.slug ? 'opacity-35' : ''
                    }`}
                  >
                    <span className="text-2xl font-medium tracking-tight md:text-3xl">{p.title}</span>
                    <span className="hidden text-paper/60 md:block">{p.client}</span>
                    <span className="hidden text-sm text-mute md:block">{p.categories.join(', ')}</span>
                    <span className="text-sm text-mute">{p.year}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div
              className={`pointer-events-none absolute right-24 top-1/2 hidden aspect-[4/3] w-80 -translate-y-1/2 overflow-hidden rounded-xl shadow-2xl transition-all duration-500 lg:block ${
                hovered ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
              }`}
            >
              {hovered && <Cover project={hovered} size="sm" />}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stats() {
  return (
    <section className="px-6 md:px-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="reveal bg-ink p-8">
            <p className="text-5xl font-semibold tracking-[-0.04em] md:text-6xl">{s.value}</p>
            <p className="mt-3 text-sm text-paper/60">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Label n="02">What I do</Label>
        <h2 className="reveal mb-16 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-6xl">
          From the first sketch of a logo to the <span className="font-serif font-normal italic">live website.</span>
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="reveal group rounded-2xl border border-line bg-panel p-8 transition-colors duration-500 hover:border-flame/60"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <p className="text-sm text-mute">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-10 text-2xl font-medium tracking-tight">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-paper/60">{s.body}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <li key={it} className="rounded-full border border-line px-3 py-1 text-xs text-paper/70">
                    {it}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="px-6 pb-28 md:px-10 md:pb-36">
      <div className="mx-auto max-w-6xl">
        <Label n="03">How we work together</Label>
        <ol className="grid border-t border-line md:grid-cols-4">
          {process.map((p, i) => (
            <li
              key={p.step}
              className="reveal border-b border-line py-8 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-5xl italic text-flame">{i + 1}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-mute">{p.time}</span>
              </div>
              <h3 className="mt-6 text-xl font-medium">{p.step}</h3>
              <p className="mt-2 leading-relaxed text-paper/60">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="border-t border-line px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1fr_1.3fr]">
        <div>
          <Label n="04">About</Label>
          <div className="reveal aspect-[4/5] overflow-hidden rounded-2xl bg-panel">
            <div className="flex h-full w-full items-end bg-[radial-gradient(circle_at_30%_20%,#ff5a1f33,transparent_60%)] p-6">
              <p className="text-sm text-mute">Portrait coming soon</p>
            </div>
          </div>
        </div>
        <div className="md:pt-14">
          <p className="reveal text-2xl leading-snug tracking-tight md:text-3xl">
            I’m {profile.fullName}, founder of {profile.studio}. For four years I’ve helped startups, businesses and
            entrepreneurs turn complex ideas into{' '}
            <span className="font-serif italic text-flame">simple, memorable</span> brands and products.
          </p>
          <p className="reveal mt-6 leading-relaxed text-paper/60">
            I trained as a computer engineer, so I design with the build in mind. That means I can take a brand from
            strategy to guidelines, then carry it into a product or website and ship the frontend myself. I’ve worked
            inside a branding agency and as an independent designer, with clients in fashion, finance, technology and
            cosmetics.
          </p>

          <h3 className="reveal mt-16 text-xs uppercase tracking-[0.2em] text-mute">Experience</h3>
          <ul className="mt-4 border-t border-line">
            {experience.map((e) => (
              <li key={e.org} className="reveal grid gap-2 border-b border-line py-6 md:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-lg font-medium">{e.org}</p>
                  <p className="text-paper/60">{e.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/50">{e.body}</p>
                </div>
                <p className="text-sm text-mute">{e.period}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <div className="reveal">
              <h3 className="text-xs uppercase tracking-[0.2em] text-mute">Education</h3>
              <ul className="mt-4 space-y-3">
                {education.map((e) => (
                  <li key={e.org}>
                    <p className="font-medium">{e.org}</p>
                    <p className="text-sm text-paper/60">{e.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal">
              <h3 className="text-xs uppercase tracking-[0.2em] text-mute">Toolbox</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {tools.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-paper/70">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="px-6 pb-28 md:px-10 md:pb-36">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.6fr]">
        <div>
          <Label n="05">Questions</Label>
          <h2 className="reveal text-4xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-5xl">
            Good to <span className="font-serif font-normal italic">know.</span>
          </h2>
        </div>
        <ul className="border-t border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} className="reveal border-b border-line">
                <button
                  className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  {f.q}
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-xl transition-transform duration-300 ${
                      isOpen ? 'rotate-45 border-flame text-flame' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-500 ${isOpen ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]'}`}
                >
                  <p className="overflow-hidden leading-relaxed text-paper/60">{f.a}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default function Home() {
  useReveal()
  return (
    <main>
      <Hero />
      <Ticker />
      <Work />
      <Stats />
      <Services />
      <Process />
      <About />
      <Faq />
      <Contact />
    </main>
  )
}
