import { useState } from 'react'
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
              on ? 'bg-flame text-ink' : 'border border-line text-paper/70 hover:border-paper/40 hover:text-paper'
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
    'w-full border-b border-line bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-paper/30 focus:border-flame'

  return (
    <section id="contact" className="border-t border-line px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="reveal mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-mute">
            <span className="text-flame">06</span>
            <span className="h-px w-8 bg-line" />
            Contact
          </p>
          <h2 className="reveal text-4xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-6xl">
            Have something <span className="font-serif font-normal italic text-flame">in mind?</span>
          </h2>
          <p className="reveal mt-6 max-w-sm leading-relaxed text-paper/60">
            Tell me a little about it and I’ll get back to you. Prefer a quick chat? Message me on
            WhatsApp.
          </p>
          <ul className="reveal mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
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
                    <span className="text-mute transition-all group-hover:rotate-45 group-hover:text-flame">↗</span>
                  </span>
                  <span className="truncate text-xs text-mute">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          className="reveal rounded-3xl border border-line bg-panel p-6 md:p-10"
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
            <div className="mt-10 rounded-2xl border border-flame/40 bg-ink p-6">
              <p className="font-medium">Your brief is ready. How would you like to send it?</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={mailto} className="rounded-full bg-flame px-5 py-3 font-medium text-ink">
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
            <button
              type="submit"
              className="mt-10 w-full rounded-full bg-paper py-4 font-medium text-ink transition-colors hover:bg-flame"
            >
              Prepare my brief
            </button>
          )}
        </form>
      </div>
    </section>
  )
}
