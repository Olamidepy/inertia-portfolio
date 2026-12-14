import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { profile } from '../data'
import { getLenis } from '../motion'
import CalEmbed from './CalEmbed'

/* ------------------------------------------------------------------ */
/* Settings                                                            */
/* ------------------------------------------------------------------ */

/** Lagos hours you take calls (24h, Lagos time). Slots are 30 minutes. */
const HOURS = { start: 10, end: 17 }
/** How far ahead people can book, in days. */
const AHEAD = 45
/** Lagos is UTC+1 all year. */
const LAGOS_OFFSET = 1

const ZONES = [
  'Africa/Lagos',
  'Europe/London',
  'Europe/Berlin',
  'America/New_York',
  'America/Chicago',
  'America/Los_Angeles',
  'Asia/Dubai',
  'Asia/Kolkata',
  'Asia/Singapore',
  'Australia/Sydney',
]

/* ------------------------------------------------------------------ */

type Ctx = { open: () => void }
const BookCtx = createContext<Ctx>({ open: () => {} })
export const useBooking = () => useContext(BookCtx)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  // Load the calendar in the background shortly after the page settles, so the panel opens ready.
  const [warm, setWarm] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setWarm(true), 5000)
    return () => clearTimeout(t)
  }, [])
  const open = useCallback(() => setOpen(true), [])

  useEffect(() => {
    const lenis = getLenis()
    if (isOpen) lenis?.stop()
    else lenis?.start()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  return (
    <BookCtx.Provider value={{ open }}>
      {children}
      <div
        className={`fixed inset-0 z-[90] bg-black/60 backdrop-blur-[2px] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Book a call"
        aria-hidden={!isOpen}
        className={`fixed inset-y-0 right-0 z-[91] flex w-full max-w-[520px] flex-col bg-paper text-ink shadow-2xl transition-transform duration-[650ms] ease-[cubic-bezier(0.22,0.8,0.2,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-ink/10 px-6 py-4">
          <p className="font-semibold">Book a call</p>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-lg transition-colors hover:bg-ink hover:text-paper"
          >
            ×
          </button>
        </header>
        <div className="flex-1 overflow-y-auto" data-lenis-prevent>
          {(isOpen || warm) && <BookingBody onDone={() => setOpen(false)} />}
        </div>
      </aside>
    </BookCtx.Provider>
  )
}

/* ------------------------------------------------------------------ */

/** Cal.com calendar when a link is set, otherwise the built-in request form. */
export function BookingBody({ onDone, theme = 'light' }: { onDone?: () => void; theme?: 'light' | 'dark' }) {
  if (profile.calLink) return <CalEmbed link={profile.calLink} theme={theme} className="min-h-[640px]" />
  return <Scheduler onDone={onDone ?? (() => {})} />
}

/* ------------------------------------------------------------------ */

const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

function slotsFor(day: Date) {
  const out: Date[] = []
  for (let h = HOURS.start; h < HOURS.end; h++) {
    for (const m of [0, 30]) {
      out.push(new Date(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), h - LAGOS_OFFSET, m)))
    }
  }
  return out
}

function Scheduler({ onDone }: { onDone: () => void }) {
  const today = useMemo(() => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    return d
  }, [])
  const last = useMemo(() => new Date(today.getTime() + AHEAD * 864e5), [today])
  const guessZone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const zones = ZONES.includes(guessZone) ? ZONES : [guessZone, ...ZONES]

  const [zone, setZone] = useState(guessZone)
  const [month, setMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [day, setDay] = useState<Date | null>(null)
  const [slot, setSlot] = useState<Date | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')

  const available = (d: Date) => d > today && d <= last && d.getDay() !== 0 && d.getDay() !== 6

  const cells = useMemo(() => {
    const first = new Date(month)
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
    return [...Array(first.getDay()).fill(null), ...Array.from({ length: count }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))]
  }, [month])

  const fmtTime = (d: Date) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: zone }).format(d)
  const fmtLong = (d: Date) =>
    new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: zone }).format(d)
  const lagos = (d: Date) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' }).format(d)

  const message = slot
    ? `Hi Olamide, I'd like to book a 30 min intro call.\n\nTime: ${fmtLong(slot)} (${zone}), ${lagos(slot)} Lagos time\nName: ${name}\nEmail: ${email}\n${
        notes ? `\nAbout the project:\n${notes}` : ''
      }`
    : ''
  const ready = slot && name.trim() && /\S+@\S+\.\S+/.test(email)

  const canPrev = month > new Date(today.getFullYear(), today.getMonth(), 1)
  const canNext = new Date(month.getFullYear(), month.getMonth() + 1, 1) <= last

  return (
    <div className="px-6 pb-10 pt-6">
      <img src={profile.portrait ? '/olamide-sm.webp' : '/inertia-mark-black.png'} alt={profile.name} className="h-12 w-12 rounded-full object-cover" />
      <p className="mt-3 text-sm text-ink/55">{profile.fullName}</p>
      <h2 className="title mt-1 text-2xl">30 Min Meeting</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
        A short call to learn about your business and where design can help. Pick a time, add a line about the project, and I’ll confirm
        with a meeting link.
      </p>
      <ul className="mt-5 space-y-3 text-[15px] text-ink/80">
        <li className="flex items-center gap-3">
          <span className="w-5 text-center">◷</span>30 min
        </li>
        <li className="flex items-center gap-3">
          <span className="w-5 text-center">▶</span>Google Meet
        </li>
        <li className="flex items-center gap-3">
          <span className="w-5 text-center">◍</span>
          <select
            value={zone}
            onChange={(e) => setZone(e.target.value)}
            className="cursor-pointer bg-transparent outline-none"
            aria-label="Time zone"
          >
            {zones.map((z) => (
              <option key={z} value={z}>
                {z.replace('_', ' ')}
              </option>
            ))}
          </select>
        </li>
      </ul>

      {/* Calendar */}
      <div className="mt-8">
        <div className="flex items-center justify-between">
          <p className="font-semibold">
            {month.toLocaleString('en-GB', { month: 'long' })} <span className="text-ink/45">{month.getFullYear()}</span>
          </p>
          <div className="flex gap-1">
            <button
              disabled={!canPrev}
              onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
              className="h-8 w-8 rounded-full text-ink/70 hover:bg-ink/5 disabled:opacity-25"
              aria-label="Previous month"
            >
              ‹
            </button>
            <button
              disabled={!canNext}
              onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
              className="h-8 w-8 rounded-full text-ink/70 hover:bg-ink/5 disabled:opacity-25"
              aria-label="Next month"
            >
              ›
            </button>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-1.5 border-t border-ink/10 pt-3 text-center">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <span key={d} className="pb-2 text-[11px] font-semibold uppercase tracking-wider text-ink/60">
              {d}
            </span>
          ))}
          {cells.map((d, i) =>
            d ? (
              <button
                key={i}
                disabled={!available(d)}
                onClick={() => {
                  setDay(d)
                  setSlot(null)
                }}
                className={`aspect-square rounded-md text-sm transition-colors ${
                  day && sameDay(d, day)
                    ? 'bg-ink text-paper'
                    : available(d)
                      ? 'bg-ink/[0.07] font-medium hover:bg-ink/15'
                      : 'text-ink/30'
                }`}
              >
                {d.getDate()}
              </button>
            ) : (
              <span key={i} />
            ),
          )}
        </div>
      </div>

      {/* Times */}
      {day && (
        <div className="mt-8">
          <p className="font-semibold">
            {day.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {slotsFor(day)
              .filter((s) => s.getTime() > Date.now() + 2 * 3600e3)
              .map((s) => (
                <button
                  key={s.toISOString()}
                  onClick={() => setSlot(s)}
                  className={`rounded-md border py-2 text-sm transition-colors ${
                    slot?.getTime() === s.getTime() ? 'border-ink bg-ink text-paper' : 'border-ink/15 hover:border-ink'
                  }`}
                >
                  {fmtTime(s)}
                </button>
              ))}
          </div>
        </div>
      )}

      {/* Details */}
      {slot && (
        <div className="mt-8 border-t border-ink/10 pt-6">
          <p className="text-sm text-ink/60">
            {fmtLong(slot)} · 30 min
          </p>
          <div className="mt-4 space-y-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-md border border-ink/15 bg-transparent px-3 py-2.5 outline-none focus:border-ink"
            />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              type="email"
              className="w-full rounded-md border border-ink/15 bg-transparent px-3 py-2.5 outline-none focus:border-ink"
            />
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What would you like to talk about?"
              rows={3}
              className="w-full resize-none rounded-md border border-ink/15 bg-transparent px-3 py-2.5 outline-none focus:border-ink"
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <a
              href={ready ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}` : undefined}
              target="_blank"
              rel="noreferrer"
              onClick={() => ready && setTimeout(onDone, 300)}
              aria-disabled={!ready}
              className={`rounded-full bg-ink py-3 text-center font-semibold text-paper ${ready ? 'hover:opacity-85' : 'pointer-events-none opacity-30'}`}
            >
              Confirm on WhatsApp
            </a>
            <a
              href={ready ? `mailto:${profile.email}?subject=${encodeURIComponent('Intro call request')}&body=${encodeURIComponent(message)}` : undefined}
              onClick={() => ready && setTimeout(onDone, 300)}
              aria-disabled={!ready}
              className={`rounded-full border border-ink/20 py-3 text-center font-medium ${ready ? 'hover:border-ink' : 'pointer-events-none opacity-30'}`}
            >
              Confirm by email
            </a>
          </div>
          <p className="mt-3 text-xs text-ink/50">I’ll reply to confirm the time and send a Google Meet link.</p>
        </div>
      )}
    </div>
  )
}
