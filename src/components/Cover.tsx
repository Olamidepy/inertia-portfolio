import { img } from '../cloudinary'
import MotionGrid from './MotionGrid'
import Slideshow from './Slideshow'
import LaptopScroll from './LaptopScroll'
import { type Project, projects } from '../data'
import { rs } from '../responsive'

export default function Cover({ project, size = 'md', bare = false }: { project: Project; size?: 'sm' | 'md' | 'lg'; bare?: boolean }) {
  const { mark } = project.cover
  const tones = [
    ['#f5f1ea', '#050505'],
    ['#1c1c1c', '#f5f1ea'],
    ['#2a2a2a', '#f5f1ea'],
    ['#d9d5ce', '#050505'],
  ]
  const [bg, fg] = tones[Math.max(0, projects.findIndex((p) => p.slug === project.slug)) % tones.length]
  if (project.grid) return <MotionGrid spec={project.grid} />
  if (project.laptop) return <LaptopScroll spec={project.laptop} />
  if (project.slides) return <Slideshow slides={project.slides} title={project.title} />
  const src = img(project.image, size === 'lg' ? 2400 : 1400)
  if (src) {
    return <img {...rs(src)} alt={`${project.title} cover`} className="h-full w-full object-cover" loading="lazy" />
  }
  const text = size === 'lg' ? 'text-[clamp(3rem,10vw,9rem)]' : size === 'sm' ? 'text-3xl' : 'text-[clamp(2.25rem,5vw,4.5rem)]'
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden" style={{ background: bg, color: fg }}>
      <svg className="absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden>
        <defs>
          <pattern id={`g-${project.slug}-${size}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#g-${project.slug}-${size})`} />
      </svg>
      <span className={`title relative font-bold tracking-[-0.03em] ${text}`}>{mark}</span>
      {!bare && <span className="absolute bottom-4 left-4 text-xs uppercase tracking-[0.2em] opacity-70">{project.categories.join(' / ')}</span>}
      {!bare && <span className="absolute bottom-4 right-4 text-xs opacity-70">{project.year}</span>}
    </div>
  )
}
