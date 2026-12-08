import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { featured } from '../../data/site'

/** The showreel: the six case files cut together as a title sequence. */
export function Reel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [index, setIndex] = useState(0)
  const project = featured[index]
  const startX = useRef<number | null>(null)

  const go = useCallback((step: number) => {
    setIndex((v) => (v + step + featured.length) % featured.length)
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    // Never autoplay for someone who asked for less motion.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = reduced ? undefined : window.setInterval(() => go(1), 5200)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
      if (timer) window.clearInterval(timer)
    }
  }, [open, index, go, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Showreel of selected builds"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[90] overflow-hidden bg-black"
          onPointerDown={(e) => {
            startX.current = e.clientX
          }}
          onPointerUp={(e) => {
            if (startX.current === null) return
            const dx = e.clientX - startX.current
            if (Math.abs(dx) > 50) go(dx > 0 ? -1 : 1)
            startX.current = null
          }}
          onPointerCancel={() => {
            startX.current = null
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={project.slug}
              src={project.poster}
              alt=""
              initial={{ opacity: 0, scale: 1.07 }}
              animate={{ opacity: 0.6, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 size-full object-cover"
            />
          </AnimatePresence>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/75" />
          <div aria-hidden className="grain absolute inset-0" />
          <div aria-hidden className="absolute inset-x-0 top-0 h-[6vh] bg-black" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[6vh] bg-black" />

          <div className="relative flex h-full flex-col justify-between px-6 py-[8vh] sm:px-10">
            <div className="flex items-center justify-between">
              <p className="label text-gold/70">Showreel · sc 02 · 2026</p>
              <button type="button" onClick={onClose} aria-label="Close showreel" className="group flex items-center gap-2 border border-line-strong/70 px-3 py-2">
                <span className="label text-muted transition-colors group-hover:text-gold">Close</span>
                <X className="size-3.5 text-faint transition-colors group-hover:text-gold" />
              </button>
            </div>

            <div className="flex items-end justify-between gap-8">
              <div className="max-w-3xl">
                <p className="label text-faint">
                  {String(index + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')} · {project.category}
                </p>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={project.slug}
                    aria-live="polite"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h2 className="font-display text-shadow-film mt-3 text-[36px] leading-[0.92] sm:text-[clamp(42px,7.4vw,104px)]">{project.title}</h2>
                    <p className="mt-4 max-w-xl text-pretty text-[14.5px] leading-relaxed text-muted">{project.tagline}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.slice(0, 4).map((s) => (
                        <span key={s} className="chip">
                          {s}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <Link to={`/work/${project.slug}`} className="btn-gold mt-7">
                  Open case file
                  <ArrowUpRight className="size-3.5" />
                </Link>
                <p className="label mt-4 text-faint sm:hidden">Swipe to cut</p>
              </div>

              <div className="hidden shrink-0 gap-3 sm:flex">
                <button type="button" onClick={() => go(-1)} aria-label="Previous build" className="grid size-12 place-items-center border border-line-strong/70 text-muted transition-colors hover:border-gold/60 hover:text-gold">
                  <ArrowLeft className="size-4" />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next build" className="grid size-12 place-items-center border border-line-strong/70 text-muted transition-colors hover:border-gold/60 hover:text-gold">
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>

            <div className="flex gap-1.5">
              {featured.map((p, i) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${p.title}`}
                  aria-current={i === index ? 'true' : undefined}
                  className="group flex-1 py-3"
                >
                  <span className="block h-px w-full bg-line-strong transition-colors group-hover:bg-gold/50">
                    <span className={`block h-px bg-gold transition-[width] duration-700 ${i === index ? 'w-full' : i < index ? 'w-full opacity-40' : 'w-0'}`} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
