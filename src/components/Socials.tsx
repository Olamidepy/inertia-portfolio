import { profile, socials } from '../data'

export default function Socials({ className = '' }: { className?: string }) {
  const list = [...socials.filter((s) => s.label !== 'Facebook'), { label: 'WhatsApp', handle: '', href: `https://wa.me/${profile.whatsapp}` }]
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {list.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noreferrer"
            className="hover:bg-gradient block rounded-full border border-line px-4 py-2 text-sm text-paper/75 transition-all duration-300 hover:border-transparent hover:text-ink"
          >
            {s.label}
          </a>
        </li>
      ))}
    </ul>
  )
}
