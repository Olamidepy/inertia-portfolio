import { useEffect, useRef, useState } from 'react'
import { rs } from '../responsive'

/** Cover that cuts through a project's images with a quick wipe. Pauses when off screen. */
export default function Slideshow({ slides, title, hold = 1500 }: { slides: string[]; title: string; hold?: number }) {
  const root = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setPlaying(e.isIntersecting), { threshold: 0.15 })
    if (root.current) io.observe(root.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), hold)
    return () => clearTimeout(t)
  }, [i, playing, hold, slides.length])

  // warm the next image so each cut is instant
  useEffect(() => {
    const img = new Image()
    const r = rs(slides[(i + 1) % slides.length])
    if (r.srcSet) {
      img.sizes = r.sizes
      img.srcset = r.srcSet
    }
    img.src = r.src!
  }, [i, slides])

  const prev = (i - 1 + slides.length) % slides.length
  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-black">
      <img loading="lazy" decoding="async" key={`p${prev}-${i}`} {...rs(slides[prev])} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <img loading="lazy" decoding="async" key={`c${i}`} {...rs(slides[i])} alt={`${title} ${i + 1}`} className="ss-in absolute inset-0 h-full w-full object-cover" />
    </div>
  )
}
