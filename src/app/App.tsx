import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'

import { AskPortfolio } from './components/AskPortfolio'
import { Footer } from './components/Footer'
import { Hud } from './components/Hud'
import { Nav } from './components/Nav'
import { Seo } from './components/Seo'
import { TitleSequence } from './components/TitleSequence'
import { Home } from './pages/Home'
import { Work } from './pages/Work'

// The two long read-only pages carry the GitHub snapshot and the skill graph,
// so they load on demand instead of in the first paint.
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })))
const GithubQuest = lazy(() => import('./pages/GithubQuest').then((m) => ({ default: m.GithubQuest })))

function PageFallback() {
  return (
    <div aria-busy="true" className="flex min-h-[70vh] items-center justify-center">
      <span className="label text-faint">Loading</span>
    </div>
  )
}

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 50)
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

/** A single gold hairline that tracks how far through the story you are. */
function Progress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-50 h-px origin-left bg-gradient-to-r from-gold/20 via-gold to-gold-soft" />
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={location.pathname}
        id="main"
        tabIndex={-1}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<PageFallback />}>
          <Routes location={location}>
            <Route index element={<Home />} />
            <Route path="work/:slug" element={<Work />} />
            <Route path="about" element={<About />} />
            <Route path="github" element={<GithubQuest />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <TitleSequence />
      <Seo />
      <ScrollManager />
      <Progress />
      <Hud />
      <Nav />
      <Pages />
      <Footer />
      <AskPortfolio />
    </BrowserRouter>
  )
}
