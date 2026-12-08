import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'

import { cx } from '../lib/cx'

const chapters = [
  { id: 'top', scene: '01', label: 'Cold open' },
  { id: 'work', scene: '02', label: 'Case files' },
  { id: 'chronicle', scene: '03', label: 'Chronicle' },
  { id: 'operator', scene: '04', label: 'Operator' },
  { id: 'disciplines', scene: '05', label: 'Disciplines' },
  { id: 'record', scene: '06', label: 'Record' },
  { id: 'contact', scene: '07', label: 'Contact' },
]

/** The chapter rail, the projector light, and the scene counter. */
export function Hud() {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const [active, setActive] = useState('top')

  useEffect(() => {
    if (!onHome) return
    const targets = chapters.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[]
    if (!targets.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.15, 0.5, 1] },
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [onHome])

  return (
    <>
      <ProjectorLight />
      <ChapterRail items={chapters} active={active} hidden={!onHome} />
    </>
  )
}

function ChapterRail({ items, active, hidden }: { items: typeof chapters; active: string; hidden: boolean }) {
  return (
    <nav
      aria-label="Chapters"
      className={cx(
        'fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 transition-opacity duration-500 2xl:flex',
        hidden && 'pointer-events-none opacity-0',
      )}
    >
      {items.map((c) => {
        const isActive = active === c.id
        return (
          <a key={c.id} href={`#${c.id}`} aria-current={isActive ? 'true' : undefined} className="group flex items-center gap-3">
            <span className={cx('label text-right transition-all duration-500', isActive ? 'text-gold' : 'text-faint opacity-0 group-hover:opacity-100')}>{c.label}</span>
            <span className={cx('block h-px transition-all duration-500', isActive ? 'w-8 bg-gold' : 'w-4 bg-line-strong group-hover:w-6 group-hover:bg-gold/60')} />
          </a>
        )
      })}
    </nav>
  )
}

function ProjectorLight() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    let raf = 0
    let tx = window.innerWidth * 0.65
    let ty = window.innerHeight * 0.4
    let x = tx
    let y = ty
    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
    }
    const tick = () => {
      x += (tx - x) * 0.06
      y += (ty - y) * 0.06
      if (ref.current) ref.current.style.transform = `translate3d(${x - 320}px, ${y - 320}px, 0)`
      raf = window.requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    raf = window.requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <motion.div
      ref={ref}
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, delay: 1.6 }}
      className="pointer-events-none fixed left-0 top-0 z-30 hidden size-[640px] rounded-full bg-[radial-gradient(closest-side,rgb(217_163_94/0.055),transparent)] mix-blend-screen xl:block"
    />
  )
}
