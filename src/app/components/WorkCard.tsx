import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import type { Project } from '../../data/site'
import { Corners } from './motion'

export function WorkCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/work/${project.slug}`} className="group block">
        <div className="relative aspect-[3/4] overflow-hidden border border-line bg-surface-2 transition-colors duration-700 group-hover:border-gold/55">
          <img
            src={project.poster}
            alt={`${project.title} — key art for the ${project.category} case file`}
            loading="lazy"
            className="size-full object-cover opacity-85 transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/25 to-bg/10" />
          <div className="absolute inset-0 bg-[radial-gradient(80%_50%_at_50%_0%,transparent,rgba(11,7,5,0.55))]" />

          <div className="absolute inset-x-5 top-5 flex items-start justify-between">
            <span className="label text-gold-soft/70">{String(index + 1).padStart(2, '0')}</span>
            <span className="label max-w-[9rem] text-right text-faint">{project.category}</span>
          </div>

          <Corners />

          <div className="absolute inset-x-5 bottom-5">
            <h3 className="font-display text-[30px] leading-[0.95] text-fg">{project.title}</h3>
            <p className="label mt-3 flex items-center gap-2 text-gold/0 transition-colors duration-500 group-hover:text-gold">
              Open case file
              <ArrowUpRight className="size-3" />
            </p>
          </div>
        </div>
        <p className="label mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-faint">
          <span>{project.date}</span>
          <span aria-hidden className="text-gold/40">
            —
          </span>
          <span className="text-muted/70">{project.stack.slice(0, 3).join(' / ')}</span>
        </p>
      </Link>
    </motion.article>
  )
}
