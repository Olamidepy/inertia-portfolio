import { useRef } from 'react'
import BlobField from '../components/BlobField'
import ProcessSteps from '../components/ProcessSteps'
import Socials from '../components/Socials'
import { G, Lines } from '../components/Split'
import { Label } from '../components/ui'
import { img } from '../cloudinary'
import { education, experience, profile, tools } from '../data'
import { useGsap, useReveals } from '../hooks'
import { gsap } from '../motion'

export default function About() {
  const root = useRef<HTMLElement>(null)
  const portrait = img(profile.portrait, 1200)
  const reels = profile.reels.map((r) => img(r, 900)).filter(Boolean) as string[]

  useGsap(root, () => {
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
      <section className="px-6 pb-20 pt-40 md:px-10">
        <div className="mx-auto grid max-w-7xl items-end gap-12 lg:grid-cols-[1.4fr_1fr]">
          <h1 className="ab-h font-wide text-[clamp(2.2rem,4.4vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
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
          <div className="ab-img relative aspect-[4/5] overflow-hidden rounded-[28px]">
            <div className="ab-img-inner -mt-[6%] h-[112%]">
              {portrait ? <img src={portrait} alt={profile.fullName} className="h-full w-full object-cover" /> : <BlobField />}
            </div>
            {!portrait && <img src="/inertia-mark.png" alt="" className="absolute left-1/2 top-1/2 w-28 -translate-x-1/2 -translate-y-1/2" />}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1.6fr]">
          <Label n="01">A bit about me</Label>
          <div className="space-y-6 text-lg leading-relaxed text-paper/70 md:text-xl">
            <p data-reveal>
              I’m {profile.fullName}, founder of {profile.studio} in Lagos. For over four years I’ve helped startups,
              businesses and entrepreneurs build brands and digital products, first inside a branding agency and now
              independently.
            </p>
            <p data-reveal>
              I trained as a computer engineer, so I design with the build in mind. I can take a brand from strategy to
              guidelines, carry it into a product or website, and ship the frontend myself. Clients have included
              companies in fashion, finance, technology, cosmetics and web3.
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
              <h2 className="font-wide text-4xl font-extrabold tracking-[-0.04em] md:text-6xl">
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
                <span className="font-wide relative text-4xl font-extrabold tracking-tight transition-colors group-hover:text-ink">
                  {t.name.slice(0, 2)}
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
                  <p className="font-wide mt-1 text-xl font-bold">{e.org}</p>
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
                  <p className="font-wide text-xl font-bold">{e.org}</p>
                  <p className="text-paper/60">{e.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ProcessSteps n="05" />

      {reels.length > 0 && (
        <section className="overflow-hidden py-24">
          <div className="mx-auto mb-12 max-w-7xl px-6 md:px-10">
            <Label n="06">Random reels</Label>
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
