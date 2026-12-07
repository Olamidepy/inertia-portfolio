import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-serif text-8xl italic text-gradient">404</p>
      <p className="mt-4 text-paper/60">This page doesn’t exist.</p>
      <Link to="/" className="mt-8 rounded-full bg-paper px-6 py-3 font-medium text-ink">
        Back home
      </Link>
    </main>
  )
}
