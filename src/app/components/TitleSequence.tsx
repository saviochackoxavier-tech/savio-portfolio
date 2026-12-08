import { AnimatePresence, animate, motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { site } from '../../data/site'

// The opening titles: black, a slate, the name, a counter. Once per tab, and
// never when the visitor prefers reduced motion. Click or scroll to skip.
export function TitleSequence() {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !sessionStorage.getItem('preloaded')
  })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!show) return
    document.body.style.overflow = 'hidden'
    const controls = animate(0, 100, { duration: 1.6, ease: [0.4, 0, 0.2, 1], onUpdate: (v) => setCount(Math.round(v)) })
    const timer = window.setTimeout(() => finish(), 2200)
    const skip = () => finish()
    window.addEventListener('wheel', skip, { passive: true, once: true })
    window.addEventListener('touchstart', skip, { passive: true, once: true })
    return () => {
      controls.stop()
      window.clearTimeout(timer)
      window.removeEventListener('wheel', skip)
      window.removeEventListener('touchstart', skip)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show])

  function finish() {
    setShow(false)
    sessionStorage.setItem('preloaded', '1')
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="titles"
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-black"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_50%_58%,rgb(217_163_94/0.13),transparent_72%)]" />
          <div aria-hidden className="grain absolute inset-0" />

          {/* letterbox */}
          <div aria-hidden className="absolute inset-x-0 top-0 h-[7vh] bg-black" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[7vh] bg-black" />

          <div className="relative flex h-full flex-col justify-between px-6 py-[9vh] sm:px-10">
            <div className="label flex items-center justify-between text-faint">
              <span>A Savio Chacko Xavier picture</span>
              <span className="hidden sm:inline">Kochi · MMXXVI</span>
            </div>

            <div>
              <p className="label text-gold/70">| Original portfolio |</p>
              <p className="font-display mt-5 animate-flicker text-[clamp(40px,7.5vw,92px)] leading-[0.92] text-fg">
                {site.name.split(' ')[0]}
                <span className="block italic text-gold-soft">{site.name.split(' ').slice(1).join(' ')}</span>
              </p>
              <div className="mt-7 h-px w-full max-w-md bg-line-strong">
                <div className="h-full bg-gold transition-[width] duration-150 ease-linear" style={{ width: `${count}%` }} />
              </div>
            </div>

            <div className="label flex items-end justify-between text-faint">
              <span className="max-w-[16rem] leading-relaxed">AI engineering · Security · Research</span>
              <div className="flex items-end gap-5">
                <span className="font-display text-[46px] leading-none tabular-nums text-gold-soft sm:text-[64px]">{count}</span>
                <button type="button" onClick={finish} className="label mb-2 border border-line-strong px-3 py-2 text-muted transition-colors hover:border-gold/60 hover:text-gold">
                  Skip
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
