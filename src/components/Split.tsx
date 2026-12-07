import type { ReactNode } from 'react'

/** Wraps each line in an overflow mask so it can slide up. Pass lines as an array. */
export function Lines({ lines, className = '' }: { lines: ReactNode[]; className?: string }) {
  return (
    <span data-lines className={className}>
      {lines.map((l, i) => (
        <span key={i} className="ln block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <span className="inline-block will-change-transform">{l}</span>
        </span>
      ))}
    </span>
  )
}

export function G({ children }: { children: ReactNode }) {
  return <span className="font-serif font-normal italic text-gradient pr-[0.06em]">{children}</span>
}
