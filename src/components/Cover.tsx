import { img } from '../cloudinary'
import type { Project } from '../data'

export default function Cover({ project, size = 'md' }: { project: Project; size?: 'sm' | 'md' | 'lg' }) {
  const { bg, fg, mark } = project.cover
  const src = img(project.image, size === 'lg' ? 2400 : 1400)
  if (src) {
    return <img src={src} alt={`${project.title} cover`} className="h-full w-full object-cover" loading="lazy" />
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
      <span className={`font-wide relative font-bold tracking-[-0.03em] ${text}`}>{mark}</span>
      <span className="absolute bottom-4 left-4 text-xs uppercase tracking-[0.2em] opacity-70">{project.categories.join(' / ')}</span>
      <span className="absolute bottom-4 right-4 text-xs opacity-70">{project.year}</span>
    </div>
  )
}
