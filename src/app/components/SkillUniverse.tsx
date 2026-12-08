import { motion } from 'motion/react'
import { useMemo, useState } from 'react'

import { edges, maxWeight, nodes } from '../../data/skillGraph'
import { cx } from '../lib/cx'

const tone: Record<string, string> = {
  core: 'fill-gold-soft',
  inner: 'fill-gold',
  outer: 'fill-muted',
}

/** The skill graph: languages as stars, co-occurrence as the lines between them. */
export function SkillUniverse() {
  const [active, setActive] = useState<string | null>(null)
  const [pinned, setPinned] = useState<string | null>(null)
  const focus = pinned ?? active

  const byName = useMemo(() => new Map(nodes.map((node) => [node.name, node])), [])

  return (
    <div className="relative">
      <svg viewBox="0 0 100 100" className="mx-auto block w-full max-w-[560px]" role="img" aria-label="Skill universe graph of languages connected by the repositories they share">
        <defs>
          <radialGradient id="universe-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgb(217 163 94 / 0.22)" />
            <stop offset="70%" stopColor="rgb(217 163 94 / 0.04)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="46" fill="url(#universe-glow)" />
        {[24, 41].map((r) => (
          <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="rgb(217 163 94 / 0.12)" strokeWidth="0.15" strokeDasharray="0.6 1.6" />
        ))}

        <g stroke="rgb(217 163 94 / 0.35)" fill="none" strokeLinecap="round">
          {edges.map((edge) => {
            const a = byName.get(edge.a)
            const b = byName.get(edge.b)
            if (!a || !b) return null
            const connected = focus === null || focus === edge.a || focus === edge.b
            const mx = (a.x + b.x) / 2
            const my = (a.y + b.y) / 2
            const cx = 50 + (mx - 50) * 0.55
            const cy = 50 + (my - 50) * 0.55
            return (
              <motion.path
                key={`${edge.a}-${edge.b}`}
                d={`M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`}
                strokeWidth={0.14 + (edge.weight / maxWeight) * 0.5}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: connected ? 0.85 : 0.12 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              />
            )
          })}
        </g>

        {nodes.map((node, i) => {
          const isFocus = focus === node.name
          const dim = focus !== null && !isFocus
          return (
            <motion.g
              key={node.name}
              initial={{ opacity: 0, scale: 0.4 }}
              whileInView={{ opacity: dim ? 0.35 : 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
              onMouseEnter={() => setActive(node.name)}
              onMouseLeave={() => setActive(null)}
              onClick={() => setPinned((current) => (current === node.name ? null : node.name))}
              className="cursor-pointer"
            >
              {isFocus ? <circle cx={node.x} cy={node.y} r={node.radius + 2.4} fill="none" stroke="rgb(241 213 169 / 0.6)" strokeWidth="0.25" /> : null}
              <circle cx={node.x} cy={node.y} r={node.radius} className={cx(tone[node.ring], 'transition-opacity duration-300')} />
              <text
                x={node.x}
                y={node.y + node.radius + 3.4}
                textAnchor="middle"
                className={cx('fill-fg', isFocus ? 'opacity-100' : 'opacity-70')}
                style={{ fontSize: 2.6, fontFamily: 'IBM Plex Mono, monospace', letterSpacing: '0.06em' }}
              >
                {node.name}
              </text>
            </motion.g>
          )
        })}
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <span className="label flex items-center gap-2 text-[8.5px] text-faint">
          <span className="size-2 rounded-full bg-gold-soft" /> core
        </span>
        <span className="label flex items-center gap-2 text-[8.5px] text-faint">
          <span className="size-1.5 rounded-full bg-gold" /> major
        </span>
        <span className="label flex items-center gap-2 text-[8.5px] text-faint">
          <span className="size-1 rounded-full bg-muted" /> satellite
        </span>
        <span className="label text-[8.5px] text-faint/70">size = bytes · lines = shared repositories</span>
      </div>
    </div>
  )
}
