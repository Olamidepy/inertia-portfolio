import { useEffect, useRef, useState } from 'react'
import BlobField from '../components/BlobField'
import Contact from '../components/Contact'
import Cover from '../components/Cover'
import Magnetic from '../components/Magnetic'
import { G, Lines } from '../components/Split'
import TiltCard from '../components/TiltCard'
import { TLink } from '../components/Transition'
import { type Category, education, experience, faqs, process, profile, projects, services, stats, tools } from '../data'
import { useGsap, useLagosTime, useReveals } from '../hooks'
import { gsap, reduced, ScrollTrigger } from '../motion'

function Label({ n, children, dark }: { n: string; children: string; dark?: boolean }) {
  return (
    <p data-reveal className={`mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.25em] ${dark ? 'text-ink/70' : 'text-mute'}`}>
      <span className={dark ? 'text-ink' : 'text-gradient'}>({n})</span>
      <span className={`h-px w-10 ${dark ? 'bg-ink/30' : 'bg-line'}`} />
      {children}
    </p>
  )
}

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
        .from('.h-line > span', { yPercent: 120, rotate: 6, duration: 1.5, stagger: 0.1, ease: 'expo.out' })
        .from('.h-fade', { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out' }, '-=1.1')
        .from('.h-canvas', { scale: 1.3, opacity: 0, duration: 2.2, ease: 'expo.out' }, 0)

      gsap.to('.h-content', {
        yPercent: -30,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.h-canvas', {
        scale: 1.25,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })

      const xTo = gsap.quickTo('.h-title', 'x', { duration: 1.2, ease: 'power3' })
      const yTo = gsap.quickTo('.h-title', 'y', { duration: 1.2, ease: 'power3' })
      const onMove = (e: PointerEvent) => {
        xTo((e.clientX / window.innerWidth - 0.5) * -24)
        yTo((e.clientY / window.innerHeight - 0.5) * -16)
      }
      window.addEventListener('pointermove', onMove)
      return () => window.removeEventListener('pointermove', onMove)
    },
    [ready],
  )

  const lines = [
    <>Brands people</>,
    <G>remember.</G>,
    <>Products people</>,
    <G>use.</G>,
  ]

  return (
    <section ref={root} id="top" className="relative min-h-[100svh] overflow-hidden">
      <div className="h-canvas absolute inset-0 md:left-[25%]">
        <BlobField />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="h-content relative flex min-h-[100svh] flex-col justify-end px-6 pb-10 pt-32 md:px-10">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-paper/80">
            <span className="h-fade inline-flex items-center gap-2 rounded-full border border-line bg-ink/40 px-3 py-1.5 backdrop-blur">
              <span className="live-dot h-2 w-2 rounded-full bg-green-400" />
              Available for new projects
            </span>
            <span className="h-fade rounded-full border border-line bg-ink/40 px-3 py-1.5 backdrop-blur">
              {profile.location} · {time}
            </span>
          </div>
          <h1 className="h-title text-[clamp(3.2rem,min(10.5vw,15vh),10.5rem)] font-semibold leading-[0.88] tracking-[-0.055em]">
            {lines.map((l, i) => (
              <span key={i} className="h-line block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <span className="inline-block">{l}</span>
              </span>
            ))}
          </h1>
          <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-[1.2fr_1fr] md:items-end">
            <p className="h-fade max-w-xl text-lg leading-relaxed text-paper/75 md:text-xl">
              I’m {profile.name}, a brand identity and product designer and the founder of {profile.studio}. I build
              identities, design the products they live in, and write the frontend that takes them live.
            </p>
            <div className="h-fade flex flex-wrap items-center gap-3 md:justify-end">
              <Magnetic>
                <TLink
                  to="/#work"
                  className="bg-gradient-anim block rounded-full px-7 py-4 font-medium text-ink transition-transform hover:scale-105"
                >
                  See selected work
                </TLink>
              </Magnetic>
              <Magnetic>
                <TLink to="/#contact" className="block rounded-full border border-paper/25 px-7 py-4 font-medium backdrop-blur hover:border-paper">
                  Get in touch
                </TLink>
              </Magnetic>
            </div>
          </div>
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
          <Label n="01">Selected work</Label>
          <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.045em] md:text-7xl">
            <Lines lines={['Identities and', 'products,', <G>built to move.</G>]} />
          </h2>
          <p data-reveal className="mt-8 max-w-sm text-paper/60">
            A few projects across brand, product and web. Keep scrolling.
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
          <TLink to="/#index" className="group flex items-center gap-4 text-3xl font-semibold tracking-tight md:text-5xl" data-cursor="All">
            <span>
              Every <G>project</G>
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

/* ---------------- Project index with floating preview ---------------- */
function Index() {
  const root = useRef<HTMLElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const filters: ('All' | Category)[] = ['All', 'Brand', 'Product', 'Web']
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [hover, setHover] = useState<string | null>(null)
  const list = projects.filter((p) => filter === 'All' || p.categories.includes(filter))
  const hovered = projects.find((p) => p.slug === hover)

  useEffect(() => {
    const el = preview.current
    if (!el) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })
    const rTo = gsap.quickTo(el, 'rotate', { duration: 0.8, ease: 'power3' })
    let lastX = 0
    const move = (e: PointerEvent) => {
      xTo(e.clientX)
      yTo(e.clientY)
      rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6))
      lastX = e.clientX
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useReveals(root, [filter])

  return (
    <section ref={root} id="index" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Label n="02">Project index</Label>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] md:text-6xl">
              <Lines lines={[<>Everything, <G>in one place.</G></>]} />
            </h2>
          </div>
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
        <ul className="border-t border-line" onMouseLeave={() => setHover(null)}>
          {list.map((p, i) => (
            <li key={p.slug} onMouseEnter={() => setHover(p.slug)} data-reveal data-delay={i * 0.03}>
              <TLink
                to={`/work/${p.slug}`}
                className={`group relative grid grid-cols-[auto_1fr_auto] items-center gap-6 overflow-hidden border-b border-line py-7 transition-opacity duration-300 md:grid-cols-[3rem_1.3fr_1.4fr_1fr_auto] ${
                  hover && hover !== p.slug ? 'opacity-30' : ''
                }`}
              >
                <span className="bg-gradient absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-y-100 max-md:hidden" />
                <span className="relative text-sm text-mute transition-colors group-hover:text-ink">{String(i + 1).padStart(2, '0')}</span>
                <span className="relative text-2xl font-medium tracking-tight transition-all duration-500 group-hover:translate-x-3 group-hover:text-ink md:text-4xl">
                  {p.title}
                </span>
                <span className="relative hidden text-paper/60 transition-colors group-hover:text-ink/80 md:block">{p.client}</span>
                <span className="relative hidden text-sm text-mute transition-colors group-hover:text-ink/70 md:block">{p.categories.join(', ')}</span>
                <span className="relative pr-2 text-sm text-mute transition-colors group-hover:text-ink">{p.year}</span>
              </TLink>
            </li>
          ))}
        </ul>
      </div>
      <div ref={preview} className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block">
        <div
          className={`-translate-x-1/2 -translate-y-[110%] aspect-[4/3] w-80 overflow-hidden rounded-2xl shadow-2xl transition-all duration-500 ${
            hovered ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
        >
          {hovered && <Cover project={hovered} size="sm" />}
        </div>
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
      <p className="mx-auto max-w-6xl text-3xl font-medium leading-[1.15] tracking-[-0.03em] md:text-6xl">
        {text.split(' ').map((w, i) => (
          <span key={i} className={`st-w inline-block pr-[0.25em] ${accent.has(w) ? 'font-serif font-normal italic text-gradient' : ''}`}>
            {w}
          </span>
        ))}
      </p>
    </section>
  )
}

/* ---------------- Services (gradient section) ---------------- */
function Services() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(0)

  useGsap(root, () => {
    gsap.fromTo(
      '.sv-bg',
      { clipPath: 'inset(12% 6% 12% 6% round 48px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 15%', scrub: true },
      },
    )
    gsap.utils.toArray<HTMLElement>('.sv-count').forEach((el) => {
      const end = Number(el.dataset.to)
      const o = { v: 0 }
      gsap.to(o, {
        v: end,
        duration: 2,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%' },
        onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('en-US')),
      })
    })
  })
  useReveals(root)

  return (
    <section ref={root} id="services" className="relative">
      <div className="sv-bg bg-gradient-anim absolute inset-0" />
      <div className="relative px-6 py-28 text-ink md:px-10 md:py-40">
        <div className="mx-auto max-w-7xl">
          <Label n="03" dark>
            What I do
          </Label>
          <h2 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.045em] md:text-8xl">
            <Lines lines={['From the first sketch', <>to the <span className="font-serif font-normal italic">live site.</span></>]} />
          </h2>

          <ul className="mt-20 border-t border-ink/20">
            {services.map((s, i) => {
              const isOpen = open === i
              return (
                <li key={s.title} className="border-b border-ink/20" onMouseEnter={() => setOpen(i)}>
                  <button
                    className="grid w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-8 text-left md:grid-cols-[5rem_1fr_auto]"
                    onClick={() => setOpen(i)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-2xl italic md:text-4xl">0{i + 1}</span>
                    <span className="text-3xl font-semibold tracking-[-0.04em] md:text-6xl">{s.title}</span>
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full border border-ink/30 text-2xl transition-all duration-500 ${
                        isOpen ? 'rotate-45 bg-ink text-paper' : ''
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <div className={`grid transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <div className="grid gap-6 pb-10 md:grid-cols-[5rem_1fr_1fr]">
                        <span />
                        <p className="max-w-md text-lg leading-relaxed text-ink/80">{s.body}</p>
                        <ul className="flex flex-wrap content-start gap-2">
                          {s.items.map((it) => (
                            <li key={it} className="rounded-full border border-ink/25 px-4 py-1.5 text-sm">
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="mt-24 grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((s) => {
              const num = Number(s.value.replace(/[^0-9]/g, ''))
              return (
                <div key={s.label} data-reveal>
                  <p className="text-5xl font-semibold tracking-[-0.05em] md:text-7xl">
                    <span className="sv-count" data-to={num}>
                      {reduced ? num.toLocaleString('en-US') : 0}
                    </span>
                    +
                  </p>
                  <p className="mt-2 max-w-[14rem] text-sm text-ink/70">{s.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Process (pinned progress) ---------------- */
function Process() {
  const root = useRef<HTMLElement>(null)
  useGsap(root, () => {
    const steps = gsap.utils.toArray<HTMLElement>('.pr-step')
    const tl = gsap.timeline({
      scrollTrigger: { trigger: root.current, start: 'top 60%', end: 'bottom 70%', scrub: true },
    })
    tl.fromTo('.pr-line', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: steps.length })
    steps.forEach((s, i) => {
      tl.fromTo(s, { opacity: 0.2, y: 40 }, { opacity: 1, y: 0, duration: 0.6 }, i)
      tl.fromTo(s.querySelector('.pr-dot'), { scale: 0 }, { scale: 1, duration: 0.3 }, i)
    })
  })
  useReveals(root)

  return (
    <section ref={root} className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <Label n="04">Process</Label>
        <h2 className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.045em] md:text-7xl">
          <Lines lines={['How we work', <G>together.</G>]} />
        </h2>
        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-[7px] hidden h-px bg-line md:block">
            <div className="pr-line bg-gradient h-px origin-left" />
          </div>
          <ol className="grid gap-12 md:grid-cols-4 md:gap-8">
            {process.map((p, i) => (
              <li key={p.step} className="pr-step relative">
                <span className="pr-dot bg-gradient mb-8 block h-4 w-4 rounded-full" />
                <span className="font-serif text-7xl italic text-paper/15">0{i + 1}</span>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight">{p.step}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-mute">{p.time}</p>
                <p className="mt-4 leading-relaxed text-paper/65">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/* ---------------- About ---------------- */
function About() {
  const root = useRef<HTMLElement>(null)
  useGsap(root, () => {
    gsap.fromTo(
      '.ab-img',
      { clipPath: 'inset(100% 0 0 0)' },
      { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.ab-img', start: 'top 80%' } },
    )
    gsap.to('.ab-mark', { rotate: 360, ease: 'none', scrollTrigger: { trigger: root.current, scrub: true } })
  })
  useReveals(root)

  return (
    <section ref={root} id="about" className="border-t border-line px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-[1fr_1.3fr]">
        <div>
          <Label n="05">About</Label>
          <div className="relative">
            <div className="ab-img relative aspect-[4/5] overflow-hidden rounded-3xl">
              <div className="h-full w-full">
                <BlobField />
              </div>
              <p className="absolute bottom-5 left-5 text-sm text-paper/70">Portrait coming soon</p>
            </div>
            <img src="/inertia-mark.png" alt="" className="ab-mark absolute -right-6 -top-6 w-20 md:w-28" />
          </div>
        </div>
        <div className="md:pt-16">
          <p className="text-3xl font-medium leading-[1.15] tracking-[-0.03em] md:text-4xl">
            <Lines
              lines={[
                <>I’m {profile.fullName},</>,
                <>founder of {profile.studio}.</>,
              ]}
            />
          </p>
          <p data-reveal className="mt-8 text-lg leading-relaxed text-paper/65">
            For over four years I’ve helped startups, businesses and entrepreneurs turn complex ideas into simple,
            memorable brands and products. I trained as a computer engineer, so I design with the build in mind. I can
            take a brand from strategy to guidelines, carry it into a product or website, and ship the frontend myself.
            I’ve worked inside a branding agency and independently, with clients in fashion, finance, technology and
            cosmetics.
          </p>

          <h3 data-reveal className="mt-16 text-xs uppercase tracking-[0.25em] text-mute">
            Experience
          </h3>
          <ul className="mt-4 border-t border-line">
            {experience.map((e) => (
              <li key={e.org} data-reveal className="group grid gap-2 border-b border-line py-7 md:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-xl font-medium transition-transform duration-500 group-hover:translate-x-2">{e.org}</p>
                  <p className="text-paper/60">{e.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/50">{e.body}</p>
                </div>
                <p className="text-sm text-mute">{e.period}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <div data-reveal>
              <h3 className="text-xs uppercase tracking-[0.25em] text-mute">Education</h3>
              <ul className="mt-4 space-y-3">
                {education.map((e) => (
                  <li key={e.org}>
                    <p className="font-medium">{e.org}</p>
                    <p className="text-sm text-paper/60">{e.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal>
              <h3 className="text-xs uppercase tracking-[0.25em] text-mute">Toolbox</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {tools.map((t) => (
                  <li
                    key={t}
                    className="hover:bg-gradient rounded-full border border-line px-3 py-1 text-sm text-paper/70 transition-colors duration-300 hover:border-transparent hover:text-ink"
                  >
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

/* ---------------- FAQ ---------------- */
function Faq() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState<number | null>(0)
  useReveals(root)
  return (
    <section ref={root} className="px-6 pb-28 md:px-10 md:pb-40">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1.6fr]">
        <div>
          <Label n="06">Questions</Label>
          <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.045em] md:text-6xl">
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
      <Index />
      <Services />
      <Process />
      <About />
      <Faq />
      <Contact />
    </main>
  )
}
