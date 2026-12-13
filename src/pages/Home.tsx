import { useEffect, useRef, useState } from 'react'
import Contact from '../components/Contact'
import Cover from '../components/Cover'
import FieldLines from '../components/FieldLines'
import Magnetic from '../components/Magnetic'
import { G, Lines } from '../components/Split'
import { TLink } from '../components/Transition'
import { Label } from '../components/ui'
import { experience, faqs, profile, projects, services, stats } from '../data'
import { useGsap, useLagosTime, useReveals } from '../hooks'
import { gsap, ScrollTrigger } from '../motion'

const waLink = (text: string) => `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`

function nextMonth() {
  const d = new Date()
  d.setDate(1)
  d.setMonth(d.getMonth() + 1)
  return d.toLocaleString('en-GB', { month: 'long', year: 'numeric' })
}

/* ---------------- Hero ---------------- */
const roles = ['brand identities', 'digital products', 'websites', 'design systems']

function RollingWord() {
  const [i, setI] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const id = setInterval(() => {
      const el = ref.current
      if (!el) return
      gsap
        .timeline()
        .to(el, { yPercent: -110, opacity: 0, duration: 0.45, ease: 'power3.in' })
        .add(() => setI((n) => (n + 1) % roles.length))
        .fromTo(el, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: 'expo.out' })
    }, 2600)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="relative inline-block overflow-hidden align-bottom">
      <span ref={ref} className="inline-block font-serif text-paper">
        {roles[i]}
      </span>
    </span>
  )
}

function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)
  const time = useLagosTime()

  useGsap(
    root,
    () => {
      if (!ready) return
      gsap
        .timeline()
        .from('.h-field', { opacity: 0, duration: 2.4, ease: 'power2.out' }, 0)
        .from('.h-line > span', { yPercent: 115, skewY: 6, duration: 1.5, stagger: 0.1, ease: 'expo.out' }, 0.1)
        .from('.h-rule', { scaleX: 0, transformOrigin: '0% 50%', duration: 1.4, ease: 'expo.inOut' }, 0.5)
        .from('.h-fade', { y: 24, opacity: 0, duration: 1, stagger: 0.07, ease: 'expo.out' }, 0.7)
      gsap.to('.h-inner', {
        yPercent: -12,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.h-clients', { xPercent: -50, ease: 'none', duration: 40, repeat: -1 })
    },
    [ready],
  )

  const clients = projects.map((p) => p.title)

  return (
    <section ref={root} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="h-field absolute inset-0">
        <FieldLines />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_75%,#050505_30%,transparent_72%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />

      <div className="h-inner relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pb-14 pt-36 md:px-10">
        <div className="h-fade mb-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-paper/60">
          <span className="inline-flex items-center gap-2">
            <span className="live-dot h-2 w-2 rounded-full bg-green-400" />
            Booking projects for {nextMonth()}
          </span>
          <span>
            {profile.location} · {time}
          </span>
        </div>

        <h1 className="font-wide text-[clamp(2.6rem,min(5.3vw,13vh),7rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">
          <span className="h-line block overflow-hidden pb-[0.06em] md:whitespace-nowrap">
            <span className="inline-block origin-bottom-left">
              Brands people <G>remember.</G>
            </span>
          </span>
          <span className="h-line block overflow-hidden pb-[0.06em] md:whitespace-nowrap">
            <span className="inline-block origin-bottom-left">
              Products people <G>use.</G>
            </span>
          </span>
        </h1>

        <div className="h-rule mt-12 h-px w-full bg-line" />

        <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <p className="h-fade max-w-xl text-lg leading-relaxed text-paper/70 md:text-xl">
            I’m {profile.name}, founder of {profile.studio}. I design <RollingWord />
            <br className="hidden md:block" /> and build the frontend that takes them live.
          </p>
          <div className="h-fade flex flex-wrap items-center gap-3 md:justify-end">
            <Magnetic>
              <a
                href={waLink("Hi Olamide, I'd like to book a call about a project.")}
                target="_blank"
                rel="noreferrer"
                className="group relative block overflow-hidden rounded-full border border-paper bg-paper px-7 py-4 font-semibold text-ink"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-y-0" />
                <span className="relative transition-colors duration-500 group-hover:text-paper">Book a call →</span>
              </a>
            </Magnetic>
            {profile.cv && (
              <Magnetic>
                <a
                  href={profile.cv}
                  download
                  className="block rounded-full border border-paper/30 px-7 py-4 font-medium transition-colors hover:border-paper"
                >
                  Download CV ↓
                </a>
              </Magnetic>
            )}
          </div>
        </div>
      </div>

      <div className="h-fade relative border-t border-line py-5" aria-hidden>
        <div className="h-clients flex w-max">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {clients.map((c) => (
                <span key={c + k} className="font-wide flex items-center gap-10 px-5 text-sm font-semibold uppercase tracking-[0.25em] text-paper/45">
                  {c}
                  <img src="/inertia-mark-mono.png" alt="" className="h-3 opacity-40" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Scroll band ---------------- */
function Band() {
  const root = useRef<HTMLDivElement>(null)
  useGsap(root, () => {
    gsap.fromTo('.bd-a', { xPercent: 0 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    gsap.fromTo('.bd-b', { xPercent: -30 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
  })
  const words = ['Brand', 'Product', 'Web', 'Identity', 'Interface', 'Motion']
  const row = (cls: string, outline: boolean) => (
    <div className={`${cls} flex w-max gap-8 whitespace-nowrap`}>
      {[...words, ...words, ...words].map((w, i) => (
        <span key={i} className={`font-wide text-[clamp(3rem,9vw,8rem)] font-extrabold leading-none tracking-[-0.04em] ${outline ? 'outline-text' : 'text-paper'}`}>
          {w}
          <span className="px-6 text-paper/30">/</span>
        </span>
      ))}
    </div>
  )
  return (
    <div ref={root} className="overflow-hidden py-16 md:py-24" aria-hidden>
      {row('bd-a', false)}
      <div className="mt-2" />
      {row('bd-b', true)}
    </div>
  )
}

/* ---------------- Selected work ---------------- */
function Work() {
  const root = useRef<HTMLElement>(null)
  const featured = projects.filter((p) => p.featured)
  useGsap(root, () => {
    gsap.utils.toArray<HTMLElement>('.fw-card').forEach((c, i) => {
      const media = c.querySelector('.fw-media')
      const inner = c.querySelector('.fw-inner')
      gsap.fromTo(media, { clipPath: 'inset(100% 0% 0% 0% round 16px)' }, { clipPath: 'inset(0% 0% 0% 0% round 16px)', duration: 1.4, ease: 'expo.inOut', delay: (i % 2) * 0.12, scrollTrigger: { trigger: c, start: 'top 85%' } })
      gsap.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'expo.out', delay: (i % 2) * 0.12, scrollTrigger: { trigger: c, start: 'top 85%' } })
      gsap.fromTo(inner, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from(c.querySelectorAll('.fw-meta'), { y: 20, opacity: 0, duration: 1, ease: 'expo.out', delay: 0.4 + (i % 2) * 0.12, scrollTrigger: { trigger: c, start: 'top 85%' } })
    })
  })
  useReveals(root)

  return (
    <section ref={root} id="work" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Label n="01">Selected work</Label>
            <h2 className="font-wide text-4xl font-extrabold leading-[0.95] tracking-[-0.04em] md:text-6xl">
              <Lines lines={['Read the', <G>case studies.</G>]} />
            </h2>
          </div>
          <TLink to="/work" className="group inline-flex items-center gap-2 text-paper/70 hover:text-paper">
            See all work <span className="transition-transform group-hover:translate-x-1">→</span>
          </TLink>
        </div>
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
          {featured.map((p) => (
            <TLink key={p.slug} to={`/work/${p.slug}`} className="fw-card group block" data-cursor="View">
              <div className="fw-media aspect-[4/3] overflow-hidden rounded-2xl">
                <div className="fw-inner h-[112%] w-full -mt-[6%]">
                  <div className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04]">
                    <Cover project={p} />
                  </div>
                </div>
              </div>
              <div className="fw-meta mt-5 flex items-baseline justify-between gap-6">
                <h3 className="font-wide text-xl font-bold tracking-tight md:text-2xl">{p.title}</h3>
                <span className="text-sm text-mute">{p.categories.join(', ')}</span>
              </div>
              <p className="fw-meta mt-1 text-paper/60">{p.tagline}</p>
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
        <h2 className="font-wide max-w-4xl text-4xl font-extrabold leading-[0.95] tracking-[-0.04em] md:text-7xl">
          <Lines lines={['Everything a brand', <>needs to <span className="font-serif font-normal">move.</span></>]} />
        </h2>
        <ol className="sv-list mt-16 border-t border-ink/15">
          {services.map((s, i) => (
            <li key={s.title} className="sv-row group relative grid grid-cols-[3rem_1fr] items-baseline gap-4 overflow-hidden border-b border-ink/15 py-7 md:grid-cols-[5rem_1.1fr_1fr]">
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-y-100" />
              <span className="relative pl-2 text-sm font-semibold text-ink/50 transition-colors group-hover:text-paper/50">0{i + 1}</span>
              <h3 className="font-wide relative text-2xl font-bold tracking-[-0.03em] transition-all duration-500 group-hover:translate-x-3 group-hover:text-paper md:text-4xl">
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
                <p className="font-wide text-5xl font-extrabold tracking-[-0.05em] md:text-6xl">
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
        <h2 className="font-wide max-w-3xl text-4xl font-extrabold leading-[0.95] tracking-[-0.04em] md:text-6xl">
          <Lines lines={['What to expect', <G>from the call.</G>]} />
        </h2>
        <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal data-delay={i * 0.08} className="bg-ink p-8 md:p-10">
              <span className="text-sm text-mute">0{i + 1}</span>
              <h3 className="font-wide mt-12 text-2xl font-bold tracking-tight">{s.title}</h3>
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
    'I turn complex ideas into simple, memorable brands and products. Strategy first, then a visual system, then a product or website built to carry it. One designer, from the first sketch to the live site.'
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
          <h2 className="font-wide text-4xl font-extrabold leading-[0.95] tracking-[-0.04em] md:text-5xl">
            <Lines lines={['Where I’ve', <G>made things.</G>]} />
          </h2>
        </div>
        <ul className="border-t border-line">
          {experience.map((e) => (
            <li key={e.org} data-reveal className="grid gap-2 border-b border-line py-8 md:grid-cols-[1fr_auto]">
              <div>
                <h3 className="font-wide text-xl font-bold tracking-tight md:text-2xl">{e.org}</h3>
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
          <h2 className="font-wide text-4xl font-extrabold leading-[0.95] tracking-[-0.04em] md:text-5xl">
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

export default function Home({ ready }: { ready: boolean }) {
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => clearTimeout(id)
  }, [])
  return (
    <main>
      <Hero ready={ready} />
      <Work />
      <Band />
      <Services />
      <HowItStarts />
      <Statement />
      <Experience />
      <Faq />
      <Contact />
    </main>
  )
}
