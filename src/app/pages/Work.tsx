import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'

import { bySlug, projects, trackLabel, trackOf } from '../../data/site'
import { ChapterLabel, Lines, Reveal } from '../components/motion'

const ease = [0.22, 1, 0.36, 1] as const

export function Work() {
  const { slug } = useParams()
  const project = slug ? bySlug(slug) : undefined
  if (!project) return <Navigate to="/" replace />

  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]
  const related = projects.filter((p) => p.slug !== project.slug && trackOf(p) === trackOf(project)).slice(0, 3)

  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <Link to="/#chronicle" className="label inline-flex items-center gap-2 text-muted transition-colors hover:text-gold">
        <ArrowLeft className="size-3.5" />
        All work
      </Link>

      <div className="mt-8">
        <ChapterLabel>
          Case file {String(index + 1).padStart(2, '0')} / {projects.length} — {project.category}
        </ChapterLabel>
      </div>

      <div className="mt-5 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <Lines as="h1" className="font-display text-[42px] sm:text-[clamp(48px,9vw,140px)]" lines={[project.title]} />
        <Reveal delay={0.2} className="max-w-md text-pretty text-[15.5px] leading-relaxed text-muted lg:pb-3">
          {project.summary ?? project.tagline}
        </Reveal>
      </div>

      {project.poster ? (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease }}
          className="relative mx-auto mt-12 max-w-[760px] overflow-hidden border border-line bg-surface-2"
        >
          <div className="relative aspect-[3/4]">
            <img src={project.poster} alt={`${project.title} — key art`} className="size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
              <p className="label text-gold-soft/80">
                {project.title} · {project.date}
              </p>
              <p className="label text-faint">One-sheet</p>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease }}
          className="relative mt-12 overflow-hidden border border-line bg-surface/60 px-6 py-14 sm:px-12 sm:py-20"
        >
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-[360px] rounded-full bg-[radial-gradient(closest-side,rgb(217_163_94/0.14),transparent)] blur-2xl" />
          <div className="grain absolute inset-0" />
          <div className="relative flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="label text-gold/60">Archive entry · {project.date}</p>
              <p className="font-display mt-4 text-balance text-[clamp(28px,4vw,46px)] leading-[1.05]">{project.tagline}</p>
            </div>
            <p className="font-display text-[100px] leading-none text-gold/15 sm:text-[150px]">{String(index + 1).padStart(2, '0')}</p>
          </div>
        </motion.div>
      )}

      <div className="mt-16 grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-24">
        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-7 text-[14px] lg:grid-cols-1">
            <div className="border-t border-line pt-3">
              <dt className="label text-faint">Date</dt>
              <dd className="mt-1.5 text-fg/90">{project.date}</dd>
            </div>
            <div className="border-t border-line pt-3">
              <dt className="label text-faint">Reel</dt>
              <dd className="mt-1.5 text-fg/90">{trackLabel(trackOf(project))}</dd>
            </div>
            <div className="border-t border-line pt-3">
              <dt className="label text-faint">Built with</dt>
              <dd className="mt-1.5 leading-relaxed text-fg/90">{project.stack.join(', ')}</dd>
            </div>
            {project.role && (
              <div className="border-t border-line pt-3">
                <dt className="label text-faint">My role</dt>
                <dd className="mt-1.5 leading-relaxed text-fg/90">{project.role.join(', ')}</dd>
              </div>
            )}
            <div className="col-span-2 flex flex-wrap gap-2 border-t border-line pt-3 lg:col-span-1">
              <a href={project.href} target="_blank" rel="noreferrer" className="btn-ghost h-10 px-3.5">
                Source
                <ArrowUpRight className="size-3.5" />
              </a>
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" className="btn-gold h-10 px-3.5">
                  Live build
                  <ArrowUpRight className="size-3.5" />
                </a>
              )}
            </div>
          </dl>
        </Reveal>

        <div className="max-w-2xl">
          {project.body ? (
            project.body.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className={i === 0 ? 'font-display text-pretty text-[26px] leading-[1.2] text-fg sm:text-[34px]' : 'mt-6 text-pretty text-[16px] leading-relaxed text-muted'}>
                  {paragraph}
                </p>
              </Reveal>
            ))
          ) : (
            <Reveal>
              <p className="font-display text-pretty text-[26px] leading-[1.2] text-fg sm:text-[32px]">{project.tagline}</p>
              <p className="mt-6 text-[15px] leading-relaxed text-muted">
                This one is in the archive: the repository is the record. {project.stack.length} technologies, {project.date}, part of the{' '}
                {trackLabel(trackOf(project)).toLowerCase()} reel.
              </p>
              <a href={project.href} target="_blank" rel="noreferrer" className="btn-gold mt-7 h-11">
                Read the source
                <ArrowUpRight className="size-3.5" />
              </a>
            </Reveal>
          )}
        </div>
      </div>

      {project.poster && (
        <div className="mt-16 grid gap-4 sm:grid-cols-2 sm:gap-6">
          <Reveal>
            <div className="image-frame frame-line relative aspect-[4/3]">
              <img src={project.poster} alt="" className="size-full object-cover" style={{ transform: 'scale(1.7)', transformOrigin: '32% 38%' }} />
            </div>
            <p className="label mt-2 text-faint">Frame detail 01</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="image-frame frame-line relative aspect-[4/3]">
              <img src={project.poster} alt="" className="size-full object-cover" style={{ transform: 'scale(2.3)', transformOrigin: '68% 66%' }} />
            </div>
            <p className="label mt-2 text-faint">Frame detail 02</p>
          </Reveal>
        </div>
      )}

      {related.length > 0 && (
        <div className="mt-24 border-t border-line pt-8">
          <p className="label text-faint">More in the {trackLabel(trackOf(project)).toLowerCase()} reel</p>
          <ul className="mt-4 divide-y divide-line">
            {related.map((p) => (
              <li key={p.slug}>
                <Link to={`/work/${p.slug}`} className="group flex items-baseline justify-between gap-6 py-4">
                  <span className="font-display text-[22px] leading-none transition-colors group-hover:text-gold-soft sm:text-[26px]">{p.title}</span>
                  <span className="label shrink-0 text-faint">
                    {p.date.replace(' 2026', '')}
                    <ArrowUpRight className="ml-2 inline size-3.5 transition-colors group-hover:text-gold" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Link to={`/work/${next.slug}`} className="group mt-24 block border-t border-line pt-8">
        <p className="label text-faint">Next case file</p>
        <div className="mt-4 flex items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(42px,7.5vw,112px)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
            {next.title}
          </h2>
          {next.poster && (
            <span className="image-frame hidden aspect-[3/4] w-[150px] shrink-0 border border-line sm:block">
              <img src={next.poster} alt="" className="size-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100" />
            </span>
          )}
        </div>
      </Link>
    </article>
  )
}
