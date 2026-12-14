import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useBooking } from '../components/BookCall'
import Contact from '../components/Contact'
import Cover from '../components/Cover'
import { IntroCuts, type Cut } from '../components/HeroReel'
import { G, Lines } from '../components/Split'
import { TLink } from '../components/Transition'
import { Label } from '../components/ui'
import { experience, faqs, profile, projects, services, showcase, stats } from '../data'
import { useGsap, useReveals } from '../hooks'
import { gsap, reduced, ScrollTrigger } from '../motion'



/* ---------------- Hero ---------------- */
let introPlayed = false

// Opening sequence: brand boards cut fast, then the mobile UI moves: app screens slide, then a long UI scrolls.
const introFrames: Cut[] = [
  ...showcase.filter((p) => !p.motion && !p.scroll).slice(0, 8).map((p) => ({ src: p.image, hold: 160 })),
  { src: '/work/stackwise-screens.mp4', hold: 1500, kind: 'video', rate: 2.2 },
  { src: '/work/spotlight-ui.webp', hold: 1900, kind: 'scroll' },
]

function Hero() {
  const booking = useBooking()
  const root = useRef<HTMLElement>(null)
  // First visit: a fast cut-through of projects, then the headline. Later visits skip it.
  const [intro, setIntro] = useState(() => !introPlayed && !reduced && !window.location.hash)
  const [cuts] = useState(intro)

  useLayoutEffect(() => {
    const nav = document.querySelector('header')
    if (intro && nav) gsap.set(nav, { autoAlpha: 0 })
    return () => {
      if (nav) gsap.set(nav, { autoAlpha: 1 })
    }
  }, [intro])

  useGsap(
    root,
    () => {
      if (intro) return
      const nav = document.querySelector('header')
      gsap
        .timeline()
        .from('.h-ribbon', { opacity: 0, duration: 1.4, ease: 'power2.out' }, 0)
        .from('.h-line', { yPercent: 110, duration: 1.05, stagger: 0.08, ease: 'power4.out' }, 0.1)
        .from('.h-fade', { y: 18, opacity: 0, duration: 0.85, stagger: 0.07, ease: 'power3.out' }, 0.45)
        .fromTo(nav, { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.5)
    },
    [intro],
  )

  return (
    <section ref={root} id="top" className="relative flex h-[100svh] min-h-[600px] flex-col overflow-hidden bg-ink">
      {/* Ribbon backdrop, kept low so the text stays clean */}
      <div aria-hidden className="h-ribbon absolute inset-0 overflow-hidden">
        <img src="/hero-ribbon.webp" alt="" className="hr-ribbon h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_center,rgba(0,0,0,0.75)_0%,rgba(0,0,0,0.35)_60%,transparent_100%)]" />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-ink to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent" />
      </div>

      {cuts && (
        <div className={`absolute inset-0 z-20 transition-opacity duration-[800ms] ease-out ${intro ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
          <IntroCuts
            frames={introFrames}
            onDone={() => {
              introPlayed = true
              setIntro(false)
            }}
          />
        </div>
      )}

      <div style={{ visibility: intro ? 'hidden' : 'visible' }} className="relative z-30 flex flex-1 flex-col items-center justify-center px-6 pt-20 text-center md:px-10">
        <h1 className="title text-[clamp(2.3rem,4.6vw,4.4rem)] leading-[1.04] tracking-[-0.035em]">
          <span className="block overflow-hidden pb-[0.04em]"><span className="h-line block">I design brands</span></span>
          <span className="block overflow-hidden pb-[0.04em]"><span className="h-line block">and products people</span></span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="h-line hero-accent block">remember.</span>
          </span>
        </h1>

        <div className="h-fade mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={booking.open}
            className="rounded-full bg-paper px-6 py-3.5 font-semibold text-ink transition-opacity hover:opacity-85"
          >
            Book an intro call ↗
          </button>
          <a
            href={profile.cv}
            download
            className="rounded-full border border-paper/25 bg-black/30 px-6 py-3.5 font-medium text-paper backdrop-blur-sm transition-colors hover:bg-black/50"
          >
            Download my CV ↓
          </a>
        </div>
      </div>

      <div style={{ visibility: intro ? 'hidden' : 'visible' }} className="h-fade relative z-30 flex items-end justify-between gap-6 px-6 pb-6 text-xs text-paper/60 md:px-10 md:pb-8 md:text-sm">
        <span />
        <a href="#work" className="shrink-0 hover:text-paper">
          Scroll ↓
        </a>
      </div>
    </section>
  )
}

/* ---------------- Selected work ---------------- */
function Work() {
  const root = useRef<HTMLElement>(null)
  const featured = projects.filter((p) => p.featured)
  useGsap(root, () => {
    gsap.utils.toArray<HTMLElement>('.fw-card').forEach((c, i) => {
      gsap.from(c, { y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', delay: (i % 2) * 0.08, scrollTrigger: { trigger: c, start: 'top 88%' } })
    })
  })
  useReveals(root)

  return (
    <section ref={root} id="work" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Label n="01">Selected work</Label>
            <h2 className="title text-3xl md:text-[2.9rem]">
              <Lines lines={['Read the', <G>case studies.</G>]} />
            </h2>
          </div>
          <TLink to="/work" className="group inline-flex items-center gap-2 text-paper/70 hover:text-paper">
            See all work <span className="transition-transform group-hover:translate-x-1">→</span>
          </TLink>
        </div>
        <div className="grid gap-x-10 gap-y-24 md:grid-cols-2 md:gap-y-32">
          {featured.map((p) => (
            <TLink key={p.slug} to={`/work/${p.slug}`} className="fw-card group block" data-cursor="View">
              <div className="fw-media aspect-[4/3] overflow-hidden rounded-2xl">
                <div className="fw-inner h-full w-full">
                  <div className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04]">
                    <Cover project={p} />
                  </div>
                </div>
              </div>
              <div className="fw-meta mt-7 flex items-center justify-between gap-6 border-t border-line pt-5 text-[11px] uppercase tracking-[0.22em] text-mute">
                <span>{p.categories.join(' · ')}</span>
                <span>{p.year}</span>
              </div>
              <h3 className="fw-meta title mt-4 text-[1.75rem] leading-[1.1] md:text-[2.1rem]">{p.title}</h3>
              <p className="fw-meta mt-2.5 max-w-md text-[15px] leading-relaxed text-paper/55">{p.tagline}</p>
            </TLink>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Services (inverted) ---------------- */
function Services() {
  const root = useRef<HTMLElement>(null)
  useGsap(root, () => {
    gsap.from('.sv-row', { y: 40, opacity: 0, stagger: 0.07, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.sv-list', start: 'top 80%' } })
    gsap.utils.toArray<HTMLElement>('.sv-count').forEach((el) => {
      const end = Number(el.dataset.to)
      const o = { v: 0 }
      gsap.to(o, { v: end, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('en-US')) })
    })
  })
  useReveals(root)

  return (
    <section ref={root} id="services" className="bg-paper px-6 py-24 text-ink md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Label n="02" dark>
          Services
        </Label>
        <h2 className="title max-w-4xl text-3xl md:text-[2.9rem]">
          <Lines lines={['Everything a brand', <>needs to <span className="font-serif font-normal">move.</span></>]} />
        </h2>
        <ol className="sv-list mt-16 border-t border-ink/15">
          {services.map((s, i) => (
            <li key={s.title} className="sv-row group relative grid grid-cols-[3rem_1fr] items-baseline gap-4 overflow-hidden border-b border-ink/15 py-7 md:grid-cols-[5rem_1.1fr_1fr]">
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-y-100" />
              <span className="relative pl-2 text-sm font-semibold text-ink/50 transition-colors group-hover:text-paper/50">0{i + 1}</span>
              <h3 className="title relative text-2xl font-bold tracking-[-0.03em] transition-all duration-500 group-hover:translate-x-3 group-hover:text-paper md:text-4xl">
                {s.title}
              </h3>
              <p className="relative col-start-2 max-w-md pr-2 text-ink/65 transition-colors group-hover:text-paper/70 md:col-start-auto">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((st) => {
            const num = Number(st.value.replace(/[^0-9]/g, ''))
            return (
              <div key={st.label} data-reveal>
                <p className="title text-5xl font-extrabold tracking-[-0.05em] md:text-6xl">
                  <span className="sv-count" data-to={num}>
                    {num.toLocaleString('en-US')}
                  </span>
                  +
                </p>
                <p className="mt-2 max-w-[14rem] text-sm text-ink/60">{st.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------- How it starts ---------------- */
const steps = [
  { title: 'A short call', body: 'You speak with me directly about the business, the audience and what isn’t working yet.' },
  { title: 'Straight answers', body: 'What to fix first, what it involves, and whether I’m the right designer for it.' },
  { title: 'One next step', body: 'If it’s a fit, you get a clear scope, timeline and quote before any work starts.' },
]

function HowItStarts() {
  const root = useRef<HTMLElement>(null)
  useReveals(root)
  return (
    <section ref={root} className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Label n="03">How it starts</Label>
        <h2 className="title max-w-3xl text-3xl md:text-[2.9rem]">
          <Lines lines={['What to expect', <G>from the call.</G>]} />
        </h2>
        <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal data-delay={i * 0.08} className="bg-ink p-8 md:p-10">
              <span className="text-sm text-mute">0{i + 1}</span>
              <h3 className="title mt-12 text-2xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-paper/60">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Statement ---------------- */
function Statement() {
  const root = useRef<HTMLElement>(null)
  const text =
    'I turn complex ideas into simple, memorable brands and products. Strategy first, then a visual system, then a product or website built to carry it.'
  useGsap(root, () => {
    gsap.fromTo('.st-w', { opacity: 0.15 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 55%', scrub: true } })
  })
  return (
    <section ref={root} className="border-y border-line px-6 py-28 md:px-10 md:py-36">
      <p className="mx-auto max-w-6xl text-3xl font-semibold leading-[1.15] tracking-[-0.03em] md:text-5xl">
        {text.split(' ').map((w, i) => (
          <span key={i} className="st-w inline-block pr-[0.25em]">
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
  useReveals(root)
  return (
    <section ref={root} className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1.6fr]">
        <div>
          <Label n="04">Experience</Label>
          <h2 className="title text-3xl md:text-[2.9rem]">
            <Lines lines={['Where I’ve', <G>made things.</G>]} />
          </h2>
        </div>
        <ul className="border-t border-line">
          {experience.map((e) => (
            <li key={e.org} data-reveal className="grid gap-2 border-b border-line py-8 md:grid-cols-[1fr_auto]">
              <div>
                <h3 className="title text-xl font-bold tracking-tight md:text-2xl">{e.org}</h3>
                <p className="mt-1 text-paper/70">{e.role}</p>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper/50">{e.body}</p>
              </div>
              <p className="text-sm text-mute">{e.period}</p>
            </li>
          ))}
        </ul>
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
    <section ref={root} className="px-6 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1.6fr]">
        <div>
          <Label n="05">Questions</Label>
          <h2 className="title text-3xl md:text-[2.9rem]">
            <Lines lines={['Good to', <G>know.</G>]} />
          </h2>
        </div>
        <ul className="border-t border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} data-reveal className="border-b border-line">
                <button
                  className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  {f.q}
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-lg transition-all duration-500 ${
                      isOpen ? 'rotate-45 border-paper bg-paper text-ink' : 'border-line'
                    }`}
                  >
                    +
                  </span>
                </button>
                <div className={`grid transition-all duration-500 ${isOpen ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]'}`}>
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
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => clearTimeout(id)
  }, [])
  return (
    <main>
      <Hero />
      <Work />
      <Services />
      <HowItStarts />
      <Statement />
      <Experience />
      <Faq />
      <Contact />
    </main>
  )
}
