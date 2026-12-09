import { useEffect, useRef, useState } from 'react'
import BlobField from '../components/BlobField'
import Contact from '../components/Contact'
import Cover from '../components/Cover'
import IdCard from '../components/IdCard'
import Magnetic from '../components/Magnetic'
import Socials from '../components/Socials'
import { G, Lines } from '../components/Split'
import TiltCard from '../components/TiltCard'
import { TLink } from '../components/Transition'
import { Label } from '../components/ui'
import { experience, faqs, profile, projects, services, stats } from '../data'
import { useGsap, useLagosTime, useReveals } from '../hooks'
import { gsap, reduced, ScrollTrigger } from '../motion'

/* ---------------- Hero ---------------- */
function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)
  const time = useLagosTime()

  useGsap(
    root,
    () => {
      if (!ready) return
      gsap
        .timeline()
        .from('.h-line > span', { yPercent: 120, rotate: 5, duration: 1.5, stagger: 0.1, ease: 'expo.out' })
        .from('.h-fade', { y: 30, opacity: 0, duration: 1, stagger: 0.07, ease: 'expo.out' }, '-=1.1')
        .from('.h-canvas', { scale: 1.3, opacity: 0, duration: 2.2, ease: 'expo.out' }, 0)
      gsap.to('.h-content', {
        yPercent: -18,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.h-strip-track', {
        xPercent: -50,
        ease: 'none',
        duration: 26,
        repeat: -1,
      })
    },
    [ready],
  )

  const wa = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent("Hi Olamide, I'd like to book a call about a project.")}`

  return (
    <section ref={root} id="top" className="relative overflow-hidden">
      <div className="h-canvas absolute inset-0 opacity-70">
        <BlobField />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-ink/55" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />

      <div className="h-content relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-14 px-6 pb-28 pt-36 md:px-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="h-fade mb-8 flex flex-wrap items-center gap-3 text-sm text-paper/80">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink/40 px-3 py-1.5 backdrop-blur">
              <span className="live-dot h-2 w-2 rounded-full bg-green-400" />
              Available for new projects
            </span>
            <span className="rounded-full border border-line bg-ink/40 px-3 py-1.5 backdrop-blur">
              {profile.location} · {time}
            </span>
          </div>
          <h1 className="font-wide text-[clamp(2.6rem,6.4vw,6.2rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            <span className="h-line block overflow-hidden pb-[0.08em]">
              <span className="inline-block">Hi, I’m {profile.name}.</span>
            </span>
            <span className="h-line block overflow-hidden pb-[0.08em]">
              <span className="inline-block">
                <G>Brand & Product</G>
              </span>
            </span>
            <span className="h-line block overflow-hidden pb-[0.08em]">
              <span className="inline-block">Designer.</span>
            </span>
          </h1>
          <p className="h-fade mt-8 max-w-xl text-lg leading-relaxed text-paper/75 md:text-xl">
            I design brands people remember and products people use, then build the frontend that takes them live.
            Founder of {profile.studio}.
          </p>
          <div className="h-fade mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="bg-gradient-anim block rounded-full px-7 py-4 font-semibold text-ink transition-transform hover:scale-105"
              >
                Book a call →
              </a>
            </Magnetic>
            <Magnetic>
              <TLink to="/work" className="block rounded-full border border-paper/25 px-7 py-4 font-medium backdrop-blur hover:border-paper">
                See my work
              </TLink>
            </Magnetic>
          </div>
          <Socials className="h-fade mt-10" />
        </div>
        <div className="h-fade flex justify-center lg:justify-end">
          <IdCard />
        </div>
      </div>

      <div className="relative -mt-16 overflow-hidden border-y border-line bg-ink/60 py-4 backdrop-blur" aria-hidden>
        <div className="h-strip-track flex w-max">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="font-wide flex items-center gap-6 px-6 text-sm font-semibold uppercase tracking-[0.3em] text-paper/70">
                  Olamide <span className="text-gradient">✦</span> Inertia Studio <span className="text-gradient">✦</span> Portfolio 2026
                  <span className="text-gradient">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Velocity ticker ---------------- */
function Ticker() {
  const root = useRef<HTMLDivElement>(null)
  const a = ['Brand strategy', 'Visual identity', 'Logo design', 'Brand guidelines', 'Packaging']
  const b = ['UI/UX', 'Design systems', 'Prototyping', 'Web design', 'Frontend build']

  useGsap(root, () => {
    const rows = gsap.utils.toArray<HTMLElement>('.tk-row')
    const tweens = rows.map((r, i) =>
      gsap.fromTo(r, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 30, ease: 'none', repeat: -1 }),
    )
    let dir = 1
    ScrollTrigger.create({
      onUpdate: (self) => {
        const v = self.getVelocity()
        if (self.direction !== dir) dir = self.direction
        const boost = 1 + Math.min(Math.abs(v) / 300, 6)
        tweens.forEach((t) => {
          gsap.to(t, { timeScale: dir * boost, duration: 0.2, overwrite: true })
          gsap.to(t, { timeScale: dir, duration: 1.2, delay: 0.2 })
        })
      },
    })
    gsap.to('.tk-skew', {
      skewX: 0,
      scrollTrigger: {
        onUpdate: (self) => gsap.to('.tk-skew', { skewX: gsap.utils.clamp(-12, 12, self.getVelocity() / -150), duration: 0.4 }),
      },
    })
  })

  const Row = ({ items, outline }: { items: string[]; outline?: boolean }) => (
    <div className="tk-row flex w-max">
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center">
          {items.map((t) => (
            <span key={t + k} className="flex items-center">
              <span className={`px-6 text-5xl font-semibold tracking-[-0.04em] md:text-8xl ${outline ? 'outline-text' : ''}`}>{t}</span>
              <img src="/inertia-mark.png" alt="" className="h-8 w-auto md:h-14" />
            </span>
          ))}
        </div>
      ))}
    </div>
  )

  return (
    <div ref={root} className="tk-skew overflow-hidden py-16 md:py-24" aria-hidden>
      <Row items={a} />
      <div className="mt-4" />
      <Row items={b} outline />
    </div>
  )
}

/* ---------------- Featured work (horizontal scroll) ---------------- */
function Featured() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const featured = projects.filter((p) => p.featured)

  useGsap(root, () => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      const t = track.current!
      const dist = () => t.scrollWidth - window.innerWidth
      gsap.to(t, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${dist()}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set('.fw-bar', { scaleX: self.progress }),
        },
      })
      gsap.utils.toArray<HTMLElement>('.fw-cover').forEach((c) => {
        gsap.fromTo(c, { xPercent: -8 }, {
          xPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${dist()}`, scrub: true },
        })
      })
    })
  })

  return (
    <section ref={root} id="work" className="relative overflow-hidden md:h-[100svh]">
      <div ref={track} className="flex h-full flex-col gap-16 px-6 py-24 md:w-max md:flex-row md:items-center md:gap-10 md:px-10 md:py-0">
        <div className="shrink-0 md:w-[38vw]">
          <Label n="01">Selected projects</Label>
          <h2 className="font-wide text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] md:text-7xl">
            <Lines lines={['Identities and', 'products,', <G>built to move.</G>]} />
          </h2>
          <p data-reveal className="mt-8 max-w-sm text-paper/60">
            A few projects across brand, product and web. Keep scrolling, or see everything on the work page.
          </p>
        </div>
        {featured.map((p, i) => (
          <TLink key={p.slug} to={`/work/${p.slug}`} className="group block shrink-0 md:w-[46vw] lg:w-[40vw]" data-cursor="View">
            <TiltCard className="overflow-hidden rounded-3xl">
              <div className="aspect-[4/3] overflow-hidden md:aspect-[5/4]">
                <div className="fw-cover h-full w-full md:-ml-[8%] md:w-[116%] transition-transform duration-[1.2s] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-105">
                  <Cover project={p} />
                </div>
              </div>
            </TiltCard>
            <div className="mt-5 flex items-start justify-between gap-6">
              <div>
                <p className="text-sm text-mute">
                  {String(i + 1).padStart(2, '0')} / {p.categories.join(', ')}
                </p>
                <h3 className="mt-1 text-2xl font-medium tracking-tight md:text-4xl">{p.title}</h3>
                <p className="mt-1 text-paper/60">{p.tagline}</p>
              </div>
              <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-lg transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-rose group-hover:text-ink">
                ↗
              </span>
            </div>
          </TLink>
        ))}
        <div className="flex shrink-0 items-center md:w-[30vw] md:justify-center">
          <TLink to="/work" className="group flex items-center gap-4 text-3xl font-semibold tracking-tight md:text-5xl" data-cursor="All">
            <span>
              See all <G>work</G>
            </span>
            <span className="transition-transform duration-500 group-hover:translate-x-3">→</span>
          </TLink>
        </div>
      </div>
      <div className="absolute inset-x-10 bottom-10 hidden h-px bg-line md:block">
        <div className="fw-bar bg-gradient h-px origin-left scale-x-0" />
      </div>
    </section>
  )
}

/* ---------------- Statement (scroll highlighted words) ---------------- */
function Statement() {
  const root = useRef<HTMLElement>(null)
  const text =
    'I turn complex ideas into simple, memorable brands and products. Strategy first, then a visual system, then a product or website built to carry it. One designer, from the first sketch to the live site.'
  useGsap(root, () => {
    gsap.fromTo(
      '.st-w',
      { opacity: 0.12 },
      {
        opacity: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 55%', scrub: true },
      },
    )
  })
  const accent = new Set(['simple,', 'memorable', 'live'])
  return (
    <section ref={root} className="px-6 py-28 md:px-10 md:py-40">
      <p className="mx-auto max-w-6xl text-3xl font-semibold leading-[1.12] tracking-[-0.03em] md:text-6xl">
        {text.split(' ').map((w, i) => (
          <span key={i} className={`st-w inline-block pr-[0.25em] ${accent.has(w) ? 'font-serif font-normal italic text-gradient' : ''}`}>
            {w}
          </span>
        ))}
      </p>
    </section>
  )
}

/* ---------------- Experience ---------------- */
function Experience() {
  const root = useRef<HTMLElement>(null)
  useGsap(root, () => {
    gsap.fromTo('.ex-line', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 70%', scrub: true } })
  })
  useReveals(root)
  return (
    <section ref={root} className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1.6fr]">
        <div>
          <Label n="02">Experience</Label>
          <h2 className="font-wide text-4xl font-extrabold leading-[0.95] tracking-[-0.04em] md:text-6xl">
            <Lines lines={['Where I’ve', <G>made things.</G>]} />
          </h2>
        </div>
        <ol className="relative pl-8">
          <span className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-line">
            <span className="ex-line bg-gradient absolute inset-0 origin-top" />
          </span>
          {experience.map((e) => (
            <li key={e.org} data-reveal className="group relative pb-14 last:pb-0">
              <span className="bg-gradient absolute -left-[38px] top-2 h-3 w-3 rounded-full ring-4 ring-ink" />
              <p className="text-sm text-mute">{e.period}</p>
              <h3 className="font-wide mt-2 text-2xl font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">
                {e.org}
              </h3>
              <p className="mt-1 text-paper/70">{e.role}</p>
              <p className="mt-3 max-w-xl leading-relaxed text-paper/55">{e.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Services (gradient, numbered) ---------------- */
function Services() {
  const root = useRef<HTMLElement>(null)
  useGsap(root, () => {
    gsap.fromTo(
      '.sv-bg',
      { clipPath: 'inset(12% 6% 12% 6% round 48px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 15%', scrub: true } },
    )
    gsap.utils.toArray<HTMLElement>('.sv-count').forEach((el) => {
      const end = Number(el.dataset.to)
      const o = { v: 0 }
      gsap.to(o, { v: end, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('en-US')) })
    })
    gsap.from('.sv-row', { y: 50, opacity: 0, stagger: 0.08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.sv-list', start: 'top 80%' } })
  })
  useReveals(root)

  return (
    <section ref={root} id="services" className="relative">
      <div className="sv-bg bg-gradient-anim absolute inset-0" />
      <div className="relative px-6 py-28 text-ink md:px-10 md:py-40">
        <div className="mx-auto max-w-7xl">
          <Label n="03" dark>
            My services
          </Label>
          <h2 className="font-wide max-w-4xl text-5xl font-extrabold leading-[0.92] tracking-[-0.045em] md:text-8xl">
            <Lines lines={['Everything a', <>brand needs to <span className="font-serif font-normal">move.</span></>]} />
          </h2>
          <ol className="sv-list mt-20 border-t border-ink/20">
            {services.map((s, i) => (
              <li key={s.title} className="sv-row group grid grid-cols-[3.5rem_1fr] items-baseline gap-4 border-b border-ink/20 py-7 md:grid-cols-[6rem_1.1fr_1fr] md:py-9">
                <span className="font-wide text-lg font-bold md:text-2xl">0{i + 1}</span>
                <h3 className="font-wide text-2xl font-bold tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-3 md:text-5xl">
                  {s.title}
                </h3>
                <p className="col-start-2 max-w-md text-ink/75 md:col-start-auto md:text-lg">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-24 grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((st) => {
              const num = Number(st.value.replace(/[^0-9]/g, ''))
              return (
                <div key={st.label} data-reveal>
                  <p className="font-wide text-5xl font-extrabold tracking-[-0.05em] md:text-7xl">
                    <span className="sv-count" data-to={num}>
                      {reduced ? num.toLocaleString('en-US') : 0}
                    </span>
                    +
                  </p>
                  <p className="mt-2 max-w-[14rem] text-sm text-ink/70">{st.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
function Faq() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState<number | null>(0)
  useReveals(root)
  return (
    <section ref={root} className="px-6 pb-28 md:px-10 md:pb-40">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1.6fr]">
        <div>
          <Label n="05">Questions</Label>
          <h2 className="font-wide text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] md:text-6xl">
            <Lines lines={['Good to', <G>know.</G>]} />
          </h2>
        </div>
        <ul className="border-t border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} data-reveal className="border-b border-line">
                <button
                  className="flex w-full items-center justify-between gap-6 py-7 text-left text-lg font-medium md:text-xl"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  {f.q}
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-xl transition-all duration-500 ${
                      isOpen ? 'bg-gradient rotate-45 border-transparent text-ink' : 'border-line'
                    }`}
                  >
                    +
                  </span>
                </button>
                <div className={`grid transition-all duration-500 ${isOpen ? 'grid-rows-[1fr] pb-7' : 'grid-rows-[0fr]'}`}>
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

export default function Home({ ready }: { ready: boolean }) {
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => clearTimeout(id)
  }, [])
  return (
    <main>
      <Hero ready={ready} />
      <Ticker />
      <Featured />
      <Statement />
      <Experience />
      <Services />
      <Faq />
      <Contact />
    </main>
  )
}
