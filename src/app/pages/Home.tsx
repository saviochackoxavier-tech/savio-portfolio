import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight, Play, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { disciplines, education, experience, featured, honours, projects, publications, site, skills, stats, trackLabel, trackOf, tracks, type Track } from '../../data/site'
import { ChapterLabel, Lines, Parallax, Reveal } from '../components/motion'
import { Reel } from '../components/Reel'
import { WorkCard } from '../components/WorkCard'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

export function Home() {
  const [reel, setReel] = useState(false)
  return (
    <>
      <Hero onReel={() => setReel(true)} />
      <Marquee />
      <Featured />
      <FilmStrip />
      <Chronicle />
      <AboutTeaser />
      <Disciplines />
      <FilmStrip />
      <Credits />
      <Toolkit />
      <Published />
      <Reel open={reel} onClose={() => setReel(false)} />
    </>
  )
}

function Hero({ onReel }: { onReel: () => void }) {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.2, ease }}
          className="absolute inset-0 lg:left-auto lg:right-0 lg:w-[56%]"
        >
          <img
            src="/images/savio.webp"
            alt={`Portrait of ${site.name}`}
            className="size-full object-cover object-[50%_10%] opacity-30 [filter:grayscale(0.6)_sepia(0.24)_contrast(1.03)_brightness(0.88)] lg:object-[50%_8%] lg:opacity-90 lg:[mask-image:linear-gradient(to_right,transparent_0%,black_34%)]"
          />
          <div aria-hidden className="absolute inset-y-0 left-0 hidden w-px bg-gold/20 lg:block" />
        </motion.div>
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_76%_38%,rgb(217_163_94/0.16),transparent_62%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/90 via-bg/75 to-bg lg:bg-gradient-to-r lg:from-bg lg:via-bg/90 lg:to-transparent" />
        <div className="absolute inset-y-0 right-0 hidden w-[30%] bg-gradient-to-l from-bg via-bg/75 to-transparent lg:block" />
        {[
          { l: '18%', t: '68%', d: '0s' },
          { l: '32%', t: '52%', d: '3s' },
          { l: '48%', t: '74%', d: '7s' },
          { l: '62%', t: '44%', d: '1.5s' },
          { l: '71%', t: '62%', d: '9s' },
          { l: '86%', t: '38%', d: '5s' },
        ].map((m, i) => (
          <span
            key={i}
            className="absolute size-[2px] animate-dust rounded-full bg-gold-soft/70"
            style={{ left: m.l, top: m.t, animationDelay: m.d }}
          />
        ))}
        <div className="grain absolute inset-0" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-10 pt-28 sm:px-8 sm:pb-20 sm:pt-32">
        <div className="grid items-end gap-12 lg:grid-cols-[1.45fr_0.85fr] lg:gap-16">
          <div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.1 }} className="label flex items-center gap-3 text-gold/80">
              <span aria-hidden className="h-px w-7 bg-gold/50" />
              SC 01 · Cold open
              <span className="hidden sm:inline">· {site.role}</span>
            </motion.p>

            <h1 className="font-display mt-6 text-[54px] sm:text-[clamp(54px,9.6vw,156px)]">
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span className="block" initial={{ y: '108%' }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.2, ease }}>
                  AI engineer,
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span className="block italic text-gold-soft" initial={{ y: '108%' }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.34, ease }}>
                  security builder
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7, ease }}
              className="mt-7 max-w-md text-pretty text-[15.5px] leading-relaxed text-muted sm:text-[17px]"
            >
              {site.intro}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.85, ease }} className="mt-9 flex flex-wrap items-center gap-3">
              <button type="button" onClick={onReel} className="btn-gold">
                <Play className="size-3 fill-current" />
                Watch the reel
              </button>
              <a href="#work" className="btn-ghost">
                The case files
                <ArrowDown className="size-3.5" />
              </a>
            </motion.div>
          </div>

        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-line pt-5 sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <p className="label flex items-center gap-2.5 text-muted">
            <span className="size-1.5 animate-pulse rounded-full bg-gold" />
            {site.availability}
          </p>

          <p className="label flex flex-wrap items-center gap-x-4 gap-y-2 text-faint">
            {stats.map((s, i) => (
              <span key={s.label} className="flex items-center gap-4">
                {i > 0 && <span aria-hidden className="h-3 w-px bg-line-strong" />}
                <span>
                  <span className="font-display mr-1 text-[17px] text-gold-soft">{s.value}</span>
                  {s.short}
                </span>
              </span>
            ))}
          </p>

          <div className="label hidden items-center gap-6 text-faint lg:flex">
            <span className="flex items-center gap-2 text-gold/60">
              Scroll to enter
              <ArrowDown className="size-3 animate-cue" />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  return (
    <div className="overflow-hidden border-y border-line bg-surface/40 py-4" aria-hidden>
      <ul className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {[...site.marquee, ...site.marquee].map((item, i) => (
          <li key={i} className="font-display flex items-center gap-8 text-[24px] italic text-muted/75 sm:text-[28px]">
            {item}
            <span className="text-[9px] not-italic text-gold/60">◆</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Sprocket holes: the cut between two acts. */
function FilmStrip() {
  return (
    <div aria-hidden className="relative mt-24 h-8 overflow-hidden border-y border-line sm:mt-32">
      <div className="sprockets absolute inset-x-0 top-1 h-2 opacity-40" />
      <div className="sprockets absolute inset-x-0 bottom-1 h-2 opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-surface/50 to-transparent" />
    </div>
  )
}

function Featured() {
  return (
    <section id="work" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-24 sm:px-8 sm:pt-32">
      <div className="flex flex-col gap-8 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <ChapterLabel>SC 02 — Case files</ChapterLabel>
          <h2 className="font-display mt-5 text-[clamp(40px,6vw,76px)]">
            Six <span className="italic text-gold-soft">one-sheets</span>
          </h2>
        </div>
        <p className="label flex items-center gap-4 text-faint">
          <span className="text-gold/70">06 featured</span>
          <span aria-hidden className="h-3 w-px bg-line-strong" />
          <span>{projects.length} total</span>
        </p>
      </div>

      <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
        {featured.map((p, i) => (
          <WorkCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}

function Chronicle() {
  const [track, setTrack] = useState<Track>('all')
  const list = track === 'all' ? projects : projects.filter((p) => trackOf(p) === track)

  return (
    <section id="chronicle" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-16 sm:px-8 sm:pt-20">
      <div className="grid gap-6 border-b border-line pb-7 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <ChapterLabel>SC 03 — The chronicle</ChapterLabel>
          <h2 className="font-display mt-5 text-balance text-[clamp(40px,6vw,76px)]">
            Everything, in <span className="italic text-gold-soft">build order</span>
          </h2>
        </div>
        <p className="max-w-sm text-pretty text-[14px] leading-relaxed text-muted">
          All {projects.length} public repositories, oldest first, May to November 2026. Filter by reel, then open a case file.
        </p>
      </div>

      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
        {tracks.map((t) => {
          const count = t.id === 'all' ? projects.length : projects.filter((p) => trackOf(p) === t.id).length
          const active = track === t.id
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTrack(t.id)}
              aria-pressed={active}
              className={cx(
                'label shrink-0 border px-3.5 py-2.5 transition-colors duration-300',
                active ? 'border-gold bg-gold text-bg' : 'border-line-strong text-muted hover:border-gold/50 hover:text-gold-soft',
              )}
            >
              {t.label}
              <span className={cx('ml-2 tabular-nums', active ? 'text-bg/60' : 'text-faint')}>{String(count).padStart(2, '0')}</span>
            </button>
          )
        })}
      </div>

      <ol className="mt-6 border-t border-line">
        {list.map((p) => (
            <motion.li
              key={p.slug}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="border-b border-line"
            >
              <div className="group -mx-2 grid grid-cols-[1.6rem_1fr_auto] items-baseline gap-x-4 gap-y-2 px-2 py-5 transition-colors duration-500 hover:bg-surface/70 sm:grid-cols-[2.4rem_5.5rem_1fr_auto] sm:gap-x-6">
                <span className="label text-gold/30 transition-colors group-hover:text-gold">{String(projects.indexOf(p) + 1).padStart(2, '0')}</span>
                <span className="label hidden text-faint sm:block">{p.date.replace(' 2026', '')}</span>
                <Link to={`/work/${p.slug}`} className="min-w-0">
                  <span className="font-display block text-[23px] leading-none transition-colors duration-500 group-hover:text-gold-soft sm:text-[27px]">{p.title}</span>
                  <span className="mt-2 block max-w-2xl text-pretty text-[13.5px] leading-relaxed text-faint transition-colors duration-500 group-hover:text-muted">{p.tagline}</span>
                  <span className="label mt-2 flex flex-wrap gap-x-2 text-gold/30 transition-colors group-hover:text-gold/60">{p.stack.join(' · ')}</span>
                </Link>
                <span className="flex items-center gap-1">
                  <span className="label mr-2 hidden text-faint lg:inline">{trackLabel(trackOf(p))}</span>
                  <a href={p.href} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`} className="label p-2 text-faint transition-colors hover:text-gold">
                    GH
                  </a>
                  <Link to={`/work/${p.slug}`} aria-label={`Open the ${p.title} case file`} className="p-2 text-faint transition-colors hover:text-gold">
                    <ArrowUpRight className="size-4" />
                  </Link>
                </span>
              </div>
            </motion.li>
          ))}
      </ol>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="label text-faint">
          Showing {String(list.length).padStart(2, '0')} of {projects.length} · {trackLabel(track)}
        </p>
        <a href={site.socials[0].href} target="_blank" rel="noreferrer" className="btn-ghost h-11">
          <span className="min-[400px]:hidden">GitHub profile</span>
          <span className="hidden min-[400px]:inline">github.com/saviochackoxavier-tech</span>
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </section>
  )
}

function AboutTeaser() {
  return (
    <section id="operator" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-28 sm:px-8 sm:pt-36">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <div className="relative">
            <Parallax src="/images/about.jpg" alt="" className="aspect-[3/4] frame-line" strength={6} />
            <p className="label mt-3 flex items-center justify-between text-faint">
              <span>Fig. 02 — the desk, Kochi</span>
              <span className="text-gold/50">35mm</span>
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col justify-center">
          <ChapterLabel>SC 04 — The operator</ChapterLabel>
          <Lines
            as="h2"
            className="font-display mt-5 text-balance text-[clamp(38px,5.4vw,64px)]"
            lines={['Builder first,', <span className="italic text-gold-soft">security always</span>]}
          />
          <Reveal delay={0.15} className="mt-7 max-w-xl text-pretty text-[15.5px] leading-relaxed text-muted">
            <p>
              I came to software through a BCA in computer science and stayed for the part where a system meets an adversary. My work runs from RAG agents
              and Django backends to quantum classifiers and deepfake defence, and the question underneath all of it is the same: does this still behave
              correctly when someone pushes it?
            </p>
            <p className="mt-4">
              I am in {site.location}, halfway through an MCA in cybersecurity at IGNOU, and looking for an entry-level role where shipping and hardening are
              the same job.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-9">
            <ul className="border-t border-line">
              {honours.map((h) => (
                <li key={h} className="flex items-start gap-3 border-b border-line py-2.5 text-[13.5px] leading-relaxed text-muted">
                  <span aria-hidden className="mt-1 text-[8px] text-gold">
                    ◆
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.25} className="mt-7">
            <Link to="/about" className="label inline-flex items-center gap-2 text-gold-soft transition-colors hover:text-gold">
              The full profile
              <ArrowUpRight className="size-3.5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Disciplines() {
  const [open, setOpen] = useState(0)
  return (
    <section id="disciplines" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-28 sm:px-8 sm:pt-36">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <ChapterLabel>SC 05 — Disciplines</ChapterLabel>
          <Lines as="h2" className="font-display mt-5 text-[clamp(38px,5.4vw,64px)]" lines={['Four things,', <span className="italic text-gold-soft">done properly</span>]} />
          <Reveal delay={0.1} className="mt-5 max-w-xs text-[14px] leading-relaxed text-muted">
            Most projects need two of them. None of them are worth doing without an evaluation.
          </Reveal>
        </div>

        <ul className="border-t border-line">
          {disciplines.map((d, i) => {
            const isOpen = open === i
            return (
              <li key={d.title} className="border-b border-line">
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)} className="group flex w-full items-center gap-5 py-6 text-left">
                  <span className="label w-6 shrink-0 text-gold/40 transition-colors group-hover:text-gold">0{i + 1}</span>
                  <span className={cx('font-display flex-1 text-[30px] leading-none transition-colors duration-500 sm:text-[38px]', isOpen ? 'text-gold-soft' : 'text-fg/70 group-hover:text-fg')}>
                    {d.title}
                  </span>
                  <span className={cx('grid size-8 shrink-0 place-items-center border transition-colors duration-500', isOpen ? 'border-gold bg-gold text-bg' : 'border-line-strong text-gold/70 group-hover:border-gold/60')}>
                    <Plus className={cx('size-3.5 transition-transform duration-500', isOpen && 'rotate-45')} />
                  </span>
                </button>
                <div className={cx('grid overflow-hidden transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                  <p className="min-h-0 max-w-xl pb-7 pl-11 text-pretty text-[14.5px] leading-relaxed text-muted">{d.body}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/** End-credit columns: the work, and the schooling behind it. */
function Credits() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 sm:pt-32">
      <div className="border-b border-line pb-5">
        <ChapterLabel>SC 06 — The record</ChapterLabel>
        <h2 className="font-display mt-4 text-[clamp(34px,5vw,58px)]">
          Six internships, <span className="italic text-gold-soft">one habit</span>
        </h2>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="label text-faint">Experience</p>
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {experience.map((e) => (
              <li key={`${e.title}-${e.period}`} className="grid gap-1 py-4 sm:grid-cols-[130px_1fr] sm:gap-5">
                <span className="label pt-1 text-gold/50">{e.period}</span>
                <span>
                  <span className="block text-[15px] font-medium text-fg/95">{e.title}</span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-muted">{e.detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <p className="label text-faint">Education</p>
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {education.map((e) => (
              <li key={e.title} className="grid gap-1 py-4 sm:grid-cols-[130px_1fr] sm:gap-5">
                <span className="label pt-1 text-gold/50">{e.period}</span>
                <span>
                  <span className="block text-[15px] font-medium text-fg/95">{e.title}</span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-muted">{e.detail}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-md text-pretty text-[13px] leading-relaxed text-faint">
            Alongside the coursework: two SSRN papers, an AI fellowship and twenty-seven public repositories. All of it is the same habit — learn by
            shipping something small and real.
          </p>
        </div>
      </div>
    </section>
  )
}

function Toolkit() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8 sm:pt-32">
      <div className="grid gap-8 border-b border-line pb-5 sm:flex sm:items-end sm:justify-between">
        <div>
          <ChapterLabel>Appendix A — Toolkit</ChapterLabel>
          <h2 className="font-display mt-4 text-[clamp(34px,5vw,58px)]">
            What I <span className="italic text-gold-soft">build with</span>
          </h2>
        </div>
        <p className="label text-faint">Production and research · 2026</p>
      </div>

      <dl className="mt-4 grid gap-x-12 md:grid-cols-2">
        {skills.map((group) => (
          <div key={group.label} className="border-b border-line py-5">
            <dt className="label text-gold/60">{group.label}</dt>
            <dd className="mt-3 flex flex-wrap gap-1.5">
              {group.items.split(', ').map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
        <div className="border-b border-line py-5 md:col-span-2">
          <dt className="label text-gold/60">Now</dt>
          <dd className="mt-2 text-[14px] leading-relaxed text-muted">MCA Cybersecurity at IGNOU · open to entry-level roles from January 2027</dd>
        </div>
      </dl>
    </section>
  )
}

function Published() {
  return (
    <section id="record" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-24 sm:px-8 sm:pt-32">
      <div className="relative overflow-hidden border border-line-strong/70 bg-surface/50">
        <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 size-[460px] animate-bloom rounded-full bg-[radial-gradient(closest-side,rgb(217_163_94/0.18),transparent)] blur-2xl" />
        <div className="grain absolute inset-0" />

        <div className="relative p-6 sm:p-12">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
            <div>
              <ChapterLabel>Appendix B — Published</ChapterLabel>
              <h2 className="font-display mt-4 text-[clamp(34px,5vw,60px)]">
                On the <span className="italic text-gold-soft">record</span>
              </h2>
            </div>
            <p className="label text-faint">SSRN · 2026 · peer circulated</p>
          </div>

          <ul>
            {publications.map((p, i) => (
              <li key={p.id} className="border-b border-line last:border-0">
                <a href={p.href} target="_blank" rel="noreferrer" className="group grid gap-4 py-7 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-10">
                  <div>
                    <p className="label text-gold/50">
                      Paper 0{i + 1} · {p.year}
                    </p>
                    <p className="font-display mt-2 text-balance text-[26px] leading-[1.08] transition-colors group-hover:text-gold-soft sm:text-[34px]">{p.title}</p>
                    <p className="mt-2 max-w-xl text-pretty text-[14px] leading-relaxed text-faint">{p.subtitle}</p>
                  </div>
                  <div className="label flex items-center gap-4 text-faint">
                    <span>
                      {p.venue} · ID {p.id}
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-display text-[44px] leading-none text-gold-soft">{s.value}</p>
            <p className="label mt-2 text-faint">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
