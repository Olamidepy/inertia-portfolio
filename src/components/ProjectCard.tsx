import { Link } from 'react-router-dom'
import type { Project } from '../data'
import Cover from './Cover'

export default function ProjectCard({ project, index, tall }: { project: Project; index: number; tall?: boolean }) {
  return (
    <Link to={`/work/${project.slug}`} className="reveal group block" data-cursor="View">
      <div className={`overflow-hidden rounded-2xl ${tall ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
        <div className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04]">
          <Cover project={project} />
        </div>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="text-xl font-medium tracking-tight md:text-2xl">
            <span className="mr-3 text-sm text-mute">{String(index + 1).padStart(2, '0')}</span>
            {project.title}
          </h3>
          <p className="mt-1 text-paper/60">{project.tagline}</p>
        </div>
        <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-flame group-hover:bg-flame group-hover:text-ink">
          ↗
        </span>
      </div>
    </Link>
  )
}
