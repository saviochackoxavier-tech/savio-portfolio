import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'

import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Lines of text that rise out of a mask, one after another. The wrapper is
 * what gets observed: a line translated out of its overflow-hidden mask has
 * no visible area, so observing the line itself would never fire.
 */
export function Lines({ lines, className, delay = 0, as: Tag = 'h1' }: { lines: ReactNode[]; className?: string; delay?: number; as?: 'h1' | 'h2' | 'p' }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -5% 0px' })
  const reduced = useReducedMotion()
  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="block"
            initial={reduced ? false : { y: '110%' }}
            animate={reduced || inView ? { y: 0 } : { y: '110%' }}
            transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : delay + i * 0.1, ease }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function Reveal({ children, delay = 0, className, y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/** An image that drifts slightly slower than the page while it scrolls past. */
export function Parallax({ src, alt, className, strength = 8 }: { src: string; alt: string; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])
  return (
    <div ref={ref} className={cx('image-frame relative', className)}>
      {reduced ? (
        <img src={src} alt={alt} className="absolute inset-0 size-full object-cover" loading="lazy" />
      ) : (
        <motion.img src={src} alt={alt} style={{ y }} className="absolute inset-0 size-full scale-[1.12] object-cover" loading="lazy" />
      )}
    </div>
  )
}

/** A button that leans toward the cursor. */
export function Magnetic({ children, className, strength = 0.25 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 })
  if (reduced) return <div className={cx('inline-block', className)}>{children}</div>
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={cx('inline-block', className)}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect()
        if (!rect) return
        x.set((e.clientX - rect.left - rect.width / 2) * strength)
        y.set((e.clientY - rect.top - rect.height / 2) * strength)
      }}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/** The four gold corner marks that appear when a poster is selected. */
export function Corners({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cx('pointer-events-none absolute inset-3', className)}>
      <span className="absolute left-0 top-0 size-3.5 border-l border-t border-gold opacity-0 transition-opacity duration-500 group-hover:opacity-90" />
      <span className="absolute right-0 top-0 size-3.5 border-r border-t border-gold opacity-0 transition-opacity duration-500 group-hover:opacity-90" />
      <span className="absolute bottom-0 left-0 size-3.5 border-b border-l border-gold opacity-0 transition-opacity duration-500 group-hover:opacity-90" />
      <span className="absolute bottom-0 right-0 size-3.5 border-b border-r border-gold opacity-0 transition-opacity duration-500 group-hover:opacity-90" />
    </span>
  )
}

/** A section label in the style of a film chapter card: | CHAPTER 01 — WORK | */
export function ChapterLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx('label flex items-center gap-3 text-gold/70', className)}>
      <span aria-hidden className="h-px w-6 bg-gold/40" />
      {children}
    </p>
  )
}
