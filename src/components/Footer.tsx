import { profile, socials } from '../data'
import { useLagosTime } from '../hooks'

export default function Footer() {
  const time = useLagosTime()
  return (
    <footer className="border-t border-line px-6 pb-10 pt-16 md:px-10">
      <div className="mx-auto max-w-6xl">
        <a
          href={`mailto:${profile.email}`}
          className="group block text-[clamp(2.5rem,8vw,7rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
        >
          Let’s make it <span className="font-serif font-normal italic text-flame">memorable</span>
          <span className="ml-3 inline-block transition-transform duration-500 group-hover:translate-x-3 group-hover:-translate-y-3">
            ↗
          </span>
        </a>
        <div className="mt-16 grid gap-10 text-sm text-paper/60 md:grid-cols-4">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-mute">Email</p>
            <a className="hover:text-paper" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-mute">Based in</p>
            <p>
              {profile.location}, {time} local
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-mute">Elsewhere</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a className="hover:text-paper" href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-line pt-6 text-xs text-mute md:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.fullName}. {profile.studio}.
          </p>
          <a href="#top" className="hover:text-paper">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
