import { useRef } from 'react'
import ProcessSteps from '../components/ProcessSteps'
import Socials from '../components/Socials'
import { G, Lines } from '../components/Split'
import { Label } from '../components/ui'
import { img } from '../cloudinary'
import ToolIcon from '../components/ToolIcon'
import { education, experience, openSource, profile, tools } from '../data'
import { useGsap, useReveals } from '../hooks'
import { gsap } from '../motion'
import { rs } from '../responsive'

export default function About() {
  const root = useRef<HTMLElement>(null)
  const portrait = img(profile.portrait, 1200)
  const reels = profile.reels.map((r) => img(r, 900)).filter(Boolean) as string[]

  useGsap(root, () => {
    gsap.from('.ab-ribbon', { opacity: 0, duration: 1.8, ease: 'power2.out', delay: 0.1 })
    gsap.from('.ab-ribbon-inner', { xPercent: -6, duration: 2.2, ease: 'expo.out', delay: 0.1 })
    gsap.to('.ab-ribbon-inner', { yPercent: -10, rotate: 3, scale: 1.2, ease: 'none', scrollTrigger: { trigger: '.ab-head', start: 'top top', end: 'bottom top', scrub: true } })
    gsap.from('.ab-h > span > span', { yPercent: 115, duration: 1.4, stagger: 0.08, ease: 'expo.out', delay: 0.4 })
    gsap.fromTo('.ab-img', { clipPath: 'inset(100% 0 0 0 round 28px)' }, { clipPath: 'inset(0% 0 0 0 round 28px)', duration: 1.8, ease: 'expo.inOut', delay: 0.5 })
    gsap.to('.ab-img-inner', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.ab-img', start: 'top top', end: 'bottom top', scrub: true } })
    gsap.from('.tool', { y: 60, opacity: 0, rotate: -6, stagger: 0.07, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.tools', start: 'top 85%' } })
    const track = document.querySelector<HTMLElement>('.reel-track')
    if (track) {
      gsap.to(track, { xPercent: -50, ease: 'none', duration: 40, repeat: -1 })
    }
  })
  useReveals(root)

  return (
    <main ref={root}>
      <section className="ab-head relative overflow-hidden px-6 pb-20 pt-40 md:px-10">
        <div aria-hidden className="ab-ribbon pointer-events-none absolute inset-0 overflow-hidden">
          <div className="ab-ribbon-inner absolute inset-0 scale-110">
            <img src="/about-ribbon.webp" alt="" decoding="async" className="hr-ribbon absolute inset-0 h-full w-full object-cover object-[40%_50%] opacity-75" />
            {/* Pre-blurred copy, revealed only around the portrait (cheaper than a live backdrop blur) */}
            <img
              src="/about-ribbon-blur.webp"
              alt=""
              decoding="async"
              className="hr-ribbon absolute inset-0 h-full w-full object-cover object-[40%_50%] opacity-75 [mask-image:radial-gradient(ellipse_70%_38%_at_50%_72%,#000_55%,transparent_100%)] lg:[mask-image:radial-gradient(ellipse_34%_50%_at_77%_53%,#000_60%,transparent_100%)]"
            />
          </div>
          {/* Shade behind the headline, and soft fades into black on every side */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_55%_at_22%_55%,rgba(0,0,0,0.72)_0%,transparent_100%)]" />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-ink to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <h1 className="ab-h title text-[clamp(2rem,3.6vw,3.4rem)]">
            {[
              <>I’m {profile.name},</>,
              <>a brand & product</>,
              <>designer who turns</>,
              <G>complex ideas into</G>,
              <G>simple, memorable work.</G>,
            ].map((l, i) => (
              <span key={i} className="block overflow-hidden pb-[0.08em]">
                <span className="inline-block">{l}</span>
              </span>
            ))}
          </h1>
          <div className="relative">
            {/* Soft blurred, darkened halo so the photo sits in the scene instead of floating on the ribbon */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-[38%] bg-black/60 [mask-image:radial-gradient(closest-side,#000_55%,transparent_100%)]"
            />
            <div className="ab-img relative aspect-[4/5] overflow-hidden rounded-[28px]">
              <div className="ab-img-inner -mt-[6%] h-[112%]">
                {portrait ? <img {...rs(portrait, 90)} alt={profile.fullName} className="h-full w-full object-cover" /> : <div className="h-full w-full bg-panel" />}
              </div>
              {!portrait && <img src="/inertia-mark-mono.png" alt="" className="absolute left-1/2 top-1/2 w-28 -translate-x-1/2 -translate-y-1/2" />}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1.6fr]">
          <div className="md:pt-2">
            <Label n="01">A bit about me</Label>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-paper/70 md:text-xl">
            <p data-reveal>
              I’m a brand and product designer with four years of work behind me, helping startups and businesses build
              brands that stand apart and digital products that make sense. My work covers brand identity, UI/UX, web and
              mobile. Strategy comes first, then the visuals, shaped until the result looks sharp, works properly and is
              easy to use.
            </p>
            <p data-reveal>
              The part I care about most is where brand meets product: one visual system that holds from the logo to the
              last screen, so an idea becomes something people actually enjoy using.
            </p>
            <Socials className="pt-4" />
          </div>
        </div>
      </section>

      <section className="tools px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Label n="02">Essential stack</Label>
              <h2 className="title text-3xl md:text-[2.9rem]">
                <Lines lines={[<>Tools I <G>live in.</G></>]} />
              </h2>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {tools.map((t) => (
              <li
                key={t.name}
                className="tool group relative flex aspect-square flex-col justify-between overflow-hidden rounded-3xl border border-line bg-panel p-5 transition-colors duration-500 hover:border-transparent"
              >
                <span className="bg-gradient absolute inset-0 scale-0 rounded-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-150" />
                <span className="relative text-paper transition-colors group-hover:text-ink">
                  <ToolIcon name={t.name} className="h-9 w-9 md:h-10 md:w-10" />
                </span>
                <span className="relative transition-colors group-hover:text-ink">
                  <span className="block font-semibold">{t.name}</span>
                  <span className="text-sm text-paper/55 transition-colors group-hover:text-ink/70">{t.use}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <Label n="03">Experience</Label>
            <ul className="border-t border-line">
              {experience.map((e) => (
                <li key={e.org} data-reveal className="border-b border-line py-7">
                  <p className="text-sm text-mute">{e.period}</p>
                  <p className="title mt-1 text-xl font-bold">{e.org}</p>
                  <p className="text-paper/60">{e.role}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Label n="04">Education</Label>
            <ul className="border-t border-line">
              {education.map((e) => (
                <li key={e.org} data-reveal className="border-b border-line py-7">
                  <p className="title text-xl font-bold">{e.org}</p>
                  <p className="text-paper/60">{e.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Label n="05">Open source</Label>
              <h2 className="title text-3xl md:text-[2.9rem]">
                <Lines lines={[<>I also <G>write code.</G></>]} />
              </h2>
              <p className="mt-5 max-w-xl text-paper/60">
                Since {openSource.since} I have had {openSource.merged} pull requests merged across {openSource.repos} open source repositories,
                mostly frontend, testing and smart contract work in the Stellar ecosystem.
              </p>
            </div>
            <a
              href={openSource.profile}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-paper/25 px-6 py-3 font-medium transition-colors hover:bg-paper hover:text-ink md:self-auto"
            >
              <ToolIcon name="GitHub" className="h-4 w-4" /> View my GitHub ↗
            </a>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {openSource.top.map((r) => (
              <li key={r.repo} className="bg-ink">
                <a
                  href={`https://github.com/${r.repo}/pulls?q=is%3Apr+author%3AOlamidepy+is%3Amerged`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full items-center justify-between gap-4 p-6 transition-colors hover:bg-panel"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm text-mute">{r.repo.split('/')[0]}</span>
                    <span className="title mt-1 block truncate text-xl">{r.repo.split('/')[1]}</span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="title block text-2xl">{r.prs}</span>
                    <span className="text-xs uppercase tracking-[0.18em] text-mute">merged</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps n="06" />

      {reels.length > 0 && (
        <section className="overflow-hidden py-24">
          <div className="mx-auto mb-12 max-w-7xl px-6 md:px-10">
            <Label n="07">Random reels</Label>
          </div>
          <div className="reel-track flex w-max gap-4">
            {[...reels, ...reels].map((r, i) => (
              <img key={i} src={r} alt="" className="h-72 w-auto rounded-3xl object-cover md:h-96" loading="lazy" />
            ))}
          </div>
        </section>
      )}

    </main>
  )
}
