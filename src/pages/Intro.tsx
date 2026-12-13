import { useEffect, useRef } from 'react'
import { BookingBody } from '../components/BookCall'
import { profile } from '../data'
import { useGsap } from '../hooks'
import { gsap } from '../motion'

export default function Intro() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    document.title = `Book an intro call, ${profile.name}`
  }, [])
  useGsap(root, () => {
    gsap.from('.in-fade', { y: 18, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', delay: 0.1 })
  })

  return (
    <main ref={root} className="px-6 pb-24 pt-36 md:px-10 md:pt-40">
      <div className="mx-auto max-w-2xl text-center">
        <p className="in-fade text-sm text-mute">A 30-minute intro call with {profile.name}</p>
        <h1 className="in-fade title mt-4 text-[clamp(2.2rem,4.4vw,3.6rem)]">
          Let’s talk it <span className="tone">through.</span>
        </h1>
        <p className="in-fade mx-auto mt-5 max-w-lg leading-relaxed text-paper/55 md:text-lg">
          Tell me about the brand or product and what isn’t working yet. You’ll get an honest answer on whether I’m the right fit, and
          where I’d start.
        </p>
      </div>

      <div className={`in-fade mx-auto mt-14 overflow-hidden rounded-2xl bg-paper text-ink ${profile.calLink ? 'max-w-5xl' : 'max-w-[560px]'}`}>
        <BookingBody />
      </div>
    </main>
  )
}
