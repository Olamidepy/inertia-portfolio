import type { ReactNode } from 'react'

export function Label({ n, children, dark }: { n: string; children: ReactNode; dark?: boolean }) {
  return (
    <p data-reveal className={`mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.25em] ${dark ? 'text-ink/70' : 'text-mute'}`}>
      <span className={dark ? 'text-ink' : 'text-gradient'}>({n})</span>
      <span className={`h-px w-10 ${dark ? 'bg-ink/30' : 'bg-line'}`} />
      {children}
    </p>
  )
}

export function Pill({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-line px-3 py-1 text-xs text-paper/70">{children}</span>
}
