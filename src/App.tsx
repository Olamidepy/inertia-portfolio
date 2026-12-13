import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { BookingProvider } from './components/BookCall'
import Cursor from './components/Cursor'
import Footer from './components/Footer'
import Nav from './components/Nav'
import Preloader from './components/Preloader'
import { TransitionProvider } from './components/Transition'
import { startSmoothScroll } from './motion'
import CaseStudy from './pages/CaseStudy'
import About from './pages/About'
import Home from './pages/Home'
import Intro from './pages/Intro'
import Work from './pages/Work'
import NotFound from './pages/NotFound'

export default function App() {
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    startSmoothScroll()
  }, [])

  return (
    <TransitionProvider>
      <BookingProvider>
      <div className="grain">
        {loading && <Preloader onReveal={() => setReady(true)} onDone={() => setLoading(false)} />}
        <Cursor />
        <Nav />
        <Routes>
          <Route path="/" element={<Home ready={ready} />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="/about" element={<About />} />
          <Route path="/intro" element={<Intro />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
      </BookingProvider>
    </TransitionProvider>
  )
}
