import { useRef, useState } from 'react'
import { useReveals } from '../hooks'
import Magnetic from './Magnetic'
import { G, Lines } from './Split'
import { profile, socials } from '../data'

const needs = ['Brand identity', 'Rebrand', 'Product / UI/UX', 'Website', 'Web app', 'Something else']
const budgets = ['Under $500', '$500 to $1.5k', '$1.5k to $5k', '$5k+']

function Chips({
  options,
  value,
  onChange,
  multi,
}: {
  options: string[]
  value: string[]
  onChange: (v: string[]) => void
  multi?: boolean
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o)
        return (
          <button
            type="button"
            key={o}
            aria-pressed={on}
            onClick={() => onChange(multi ? (on ? value.filter((v) => v !== o) : [...value, o]) : on ? [] : [o])}
            className={`rounded-full px-4 py-2 text-sm transition-colors ${
              on ? 'bg-gradient text-ink scale-105' : 'border border-line text-paper/70 hover:border-paper/40 hover:text-paper'
            }`}
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}

export default function Contact() {
  const root = useRef<HTMLElement>(null)
  useReveals(root)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [need, setNeed] = useState<string[]>([])
  const [budget, setBudget] = useState<string[]>([])
  const [details, setDetails] = useState('')
  const [ready, setReady] = useState(false)

  const brief = [
    `Hi Olamide, I'm ${name || '(name)'}.`,
    need.length ? `I need: ${need.join(', ')}.` : '',
    budget.length ? `Budget: ${budget[0]}.` : '',
    details ? `\n${details}` : '',
    email ? `\nYou can reach me at ${email}.` : '',
  ]
    .filter(Boolean)
    .join(' ')

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`Project brief from ${name || 'a new client'}`)}&body=${encodeURIComponent(brief)}`
  const wa = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(brief)}`

  const input =
    'w-full border-b border-line bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-paper/30 focus:border-rose'

  return (
    <section ref={root} id="contact" className="relative overflow-hidden border-t border-line px-6 py-28 md:px-10 md:py-40">
      <div className="pointer-events-none absolute -left-40 top-20 h-[36rem] w-[36rem] rounded-full bg-rose/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[28rem] w-[28rem] rounded-full bg-sun/15 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl gap-16 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p data-reveal className="mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-mute">
            <span className="text-gradient">(06)</span>
            <span className="h-px w-10 bg-line" />
            Contact
          </p>
          <h2 className="font-wide text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] md:text-7xl">
            <Lines lines={['Have something', <G>in mind?</G>]} />
          </h2>
          <p data-reveal className="mt-6 max-w-sm leading-relaxed text-paper/60">
            Tell me a little about it and I’ll get back to you. Prefer a quick chat? Message me on
            WhatsApp.
          </p>
          <ul data-reveal className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {[
              { label: 'Email', handle: profile.email, href: `mailto:${profile.email}` },
              { label: 'WhatsApp', handle: 'Chat with me', href: `https://wa.me/${profile.whatsapp}` },
              ...socials,
            ].map((s) => (
              <li key={s.label} className="bg-ink">
                <a
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="group flex h-full flex-col justify-between gap-6 p-5 transition-colors hover:bg-panel"
                >
                  <span className="flex items-center justify-between font-medium">
                    {s.label}
                    <span className="text-mute transition-all group-hover:rotate-45 group-hover:text-rose">↗</span>
                  </span>
                  <span className="truncate text-xs text-mute">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          data-reveal className="rounded-3xl border border-line bg-panel/70 p-6 backdrop-blur-xl md:p-10"
          onSubmit={(e) => {
            e.preventDefault()
            setReady(true)
          }}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-mute">Project brief</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <label className="block">
              <span className="sr-only">Your name</span>
              <input required className={input} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="block">
              <span className="sr-only">Your email</span>
              <input
                required
                type="email"
                className={input}
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>
          <p className="mb-3 mt-10 text-sm text-paper/60">What do you need?</p>
          <Chips options={needs} value={need} onChange={setNeed} multi />
          <p className="mb-3 mt-8 text-sm text-paper/60">Budget</p>
          <Chips options={budgets} value={budget} onChange={setBudget} />
          <label className="mt-10 block">
            <span className="sr-only">Project details</span>
            <textarea
              rows={4}
              className={`${input} resize-none`}
              placeholder="Tell me about the project, goals and timeline"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </label>

          {ready ? (
            <div className="mt-10 rounded-2xl border border-rose/40 bg-ink p-6">
              <p className="font-medium">Your brief is ready. How would you like to send it?</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={mailto} className="bg-gradient-anim rounded-full px-5 py-3 font-medium text-ink">
                  Send by email
                </a>
                <a href={wa} target="_blank" rel="noreferrer" className="rounded-full border border-line px-5 py-3 font-medium hover:border-paper">
                  Send on WhatsApp
                </a>
                <button type="button" onClick={() => setReady(false)} className="px-2 text-sm text-mute hover:text-paper">
                  Edit brief
                </button>
              </div>
            </div>
          ) : (
            <Magnetic strength={0.15} className="mt-10 w-full">
              <button
                type="submit"
                className="group relative w-full overflow-hidden rounded-full bg-paper py-4 font-medium text-ink"
              >
                <span className="bg-gradient absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-y-0" />
                <span className="relative">Prepare my brief</span>
              </button>
            </Magnetic>
          )}
        </form>
      </div>
    </section>
  )
}
