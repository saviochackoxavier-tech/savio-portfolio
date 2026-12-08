import { motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router'

import { achievements, level, nextLevel, quests, skills, snapshot, snapshotLabel, totalBytes, joinedLabel } from '../../data/github'
import { projects, site } from '../../data/site'
import { Corners, ChapterLabel, Reveal } from '../components/motion'
import { SkillUniverse } from '../components/SkillUniverse'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

const mb = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="flex flex-col gap-1 border-l border-line-strong/70 pl-3">
      <span className="label text-faint">{label}</span>
      <span className="font-display text-2xl text-fg sm:text-3xl">{value}</span>
      {note ? <span className="label text-[8.5px] text-faint/80">{note}</span> : null}
    </div>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line/70">
      <div aria-hidden className="pointer-events-none absolute inset-0 speed-lines opacity-[0.16]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 halftone opacity-[0.09]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgb(217_163_94/0.18),transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />

      <div className="relative mx-auto max-w-[1400px] px-5 pb-14 pt-28 sm:px-8 sm:pb-20 sm:pt-36">
        <ChapterLabel>SIDE QUEST — GITHUB RAID</ChapterLabel>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-8">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 28, skewY: 2 }}
              animate={{ opacity: 1, y: 0, skewY: 0 }}
              transition={{ duration: 0.9, ease }}
              className="font-display text-[clamp(3.2rem,12vw,8.5rem)] uppercase leading-[0.82]"
            >
              <span className="relative block">
                <span aria-hidden className="absolute left-0 top-0 stroke-gold translate-x-[0.045em] translate-y-[0.03em]">
                  GitHub
                </span>
                GitHub
              </span>
              <span className="block italic text-gold">Raid</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3, ease }}
              className="mt-6 max-w-xl text-pretty text-[15px] leading-relaxed text-muted sm:text-base"
            >
              {snapshot.publicRepos} public repositories pulled from the GitHub API and turned into a run: every build,
              every language, every date. No stars begged for, no forks faked — the archive is the scoreboard.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.35, ease }}
            className="relative shrink-0 border border-gold/40 bg-bg/60 px-6 py-4 backdrop-blur-sm"
          >
            <span aria-hidden className="absolute -left-px -top-px size-3 border-l border-t border-gold" />
            <span aria-hidden className="absolute -bottom-px -right-px size-3 border-b border-r border-gold" />
            <span className="label block text-faint">player level</span>
            <span className="font-display block text-5xl text-gold-soft">LV.{level}</span>
            <span className="label mt-1 block text-[8.5px] text-faint">since {joinedLabel}</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function PlayerCard() {
  const xp = Math.min(100, Math.round((level / nextLevel) * 100))
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
      <Reveal className="relative border border-line-strong/80 bg-surface/70">
        <span aria-hidden className="absolute inset-0 grain pointer-events-none" />
        <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center">
          <div className="flex items-center gap-5">
            <span className="relative size-16 shrink-0 overflow-hidden border border-gold/40 sm:size-20">
              <img src="/images/savio-avatar.jpg" alt="" width={80} height={80} className="size-full object-cover [filter:grayscale(0.5)_sepia(0.2)]" />
            </span>
            <div className="min-w-0">
              <span className="label block text-gold/70">status window</span>
              <p className="font-display mt-1 truncate text-3xl text-fg sm:text-4xl">{site.name}</p>
              <p className="label mt-2 text-[9px] text-muted">class: AI engineer / support: security</p>
              <p className="label mt-1 text-[9px] text-faint">guild: {snapshot.login}</p>
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <span className="label text-faint">experience</span>
              <span className="label text-[9px] text-gold">
                {level} / {nextLevel} builds
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden border border-line-strong bg-bg">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${xp}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease }}
                className="h-full bg-gradient-to-r from-gold/40 via-gold to-gold-soft"
              />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Stat label="builds" value={String(snapshot.publicRepos)} />
              <Stat label="languages" value={String(skills.length)} />
              <Stat label="code" value={mb(totalBytes)} />
              <Stat label="stars" value={String(snapshot.repos.reduce((n, r) => n + r.stars, 0))} note="public, unpaid" />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function Universe() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-14 sm:px-8 sm:pb-20">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line/70 pb-3">
          <h2 className="font-display text-4xl text-fg sm:text-5xl">Skill universe</h2>
          <p className="label text-[9px] text-faint">languages as stars, shared repositories as the lines</p>
        </div>
      </Reveal>
      <Reveal className="mt-8">
        <SkillUniverse />
      </Reveal>
    </section>
  )
}

function SkillTree() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-14 sm:px-8 sm:pb-20">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line/70 pb-3">
          <h2 className="font-display text-4xl text-fg sm:text-5xl">Skill tree</h2>
          <p className="label text-[9px] text-faint">ranked by bytes committed to the public archive</p>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-x-10 gap-y-1 sm:grid-cols-2">
        {skills.map((skill, i) => (
          <Reveal key={skill.name} delay={i * 0.03}>
            <div className="group flex items-center gap-3 border-b border-line/50 py-3">
              <span
                className={cx(
                  'label flex size-6 shrink-0 items-center justify-center border text-[10px]',
                  skill.rank === 'S' && 'border-gold bg-gold/15 text-gold-soft',
                  skill.rank === 'A' && 'border-gold/50 text-gold',
                  skill.rank === 'B' && 'border-line-strong text-muted',
                  skill.rank === 'C' && 'border-line text-faint',
                )}
              >
                {skill.rank}
              </span>
              <span className="w-32 shrink-0 truncate text-[14px] text-fg sm:w-40">{skill.name}</span>
              <span className="relative h-1 flex-1 overflow-hidden bg-line/60">
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: `${Math.max(2, skill.share * 100)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.03, ease }}
                  className="absolute inset-y-0 left-0 bg-gold/70 group-hover:bg-gold"
                />
              </span>
              <span className="label w-16 shrink-0 text-right text-[8.5px] text-faint">
                {skill.repos} repo{skill.repos === 1 ? '' : 's'}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

const threatTone: Record<string, string> = {
  S: 'border-gold bg-gold/15 text-gold-soft',
  A: 'border-gold/50 text-gold',
  B: 'border-line-strong text-muted',
  C: 'border-line text-faint',
  D: 'border-line text-faint/80',
  '—': 'border-line/60 text-faint/60',
}

function QuestLog() {
  const families = useMemo(() => {
    const counts = new Map<string, number>()
    for (const quest of quests) counts.set(quest.language, (counts.get(quest.language) ?? 0) + 1)
    return [...counts.entries()].sort((a, b) => b[1] - a[1])
  }, [])
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? quests : quests.filter((quest) => quest.language === filter)

  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-14 sm:px-8 sm:pb-20">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line/70 pb-3">
          <h2 className="font-display text-4xl text-fg sm:text-5xl">Quest log</h2>
          <p className="label text-[9px] text-faint">
            {visible.length} of {quests.length} · {quests.filter((quest) => quest.project).length} with case files
          </p>
        </div>
      </Reveal>

      <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
        {[{ name: 'All', count: quests.length }, ...families.map(([name, count]) => ({ name, count }))].map((option) => (
          <button
            key={option.name}
            type="button"
            onClick={() => setFilter(option.name)}
            aria-pressed={filter === option.name}
            className={cx(
              'chip shrink-0 transition-colors',
              filter === option.name ? 'border-gold text-gold-soft' : 'hover:border-gold/50 hover:text-fg',
            )}
          >
            {option.name}
            <span className="text-faint">{String(option.count).padStart(2, '0')}</span>
          </button>
        ))}
      </div>

      <ol className="mt-4 divide-y divide-line/50 border-y border-line/50">
        {visible.map((quest) => (
          <li key={quest.repo} className="group relative">
            <div className="absolute left-0 top-0 h-full w-px scale-y-0 bg-gold transition-transform duration-500 group-hover:scale-y-100" />
            <div className="grid items-center gap-3 px-2 py-4 transition-colors duration-300 group-hover:bg-gold/[0.04] sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:gap-5 sm:px-4">
              <span className="label text-[10px] text-faint">#{String(quest.index).padStart(2, '0')}</span>

              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <a
                    href={quest.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-[15px] text-fg transition-colors hover:text-gold-soft"
                  >
                    {quest.label}
                    <span aria-hidden className="ml-1 text-[10px] text-faint">↗</span>
                  </a>
                  <span className="label text-[8.5px] text-faint">{quest.repo}</span>
                </div>
                <p className="mt-1 line-clamp-1 max-w-2xl text-[13px] leading-relaxed text-muted">{quest.description}</p>
              </div>

              <div className="flex items-center gap-3 sm:justify-end">
                <span className="label text-[8.5px] text-faint">{quest.dateLabel}</span>
                <span className="chip border-line-strong/70 text-[8.5px] text-muted">{quest.language}</span>
                <span className={cx('label flex size-6 items-center justify-center border text-[9px]', threatTone[quest.threat])} title={`${quest.languageCount} languages detected`}>
                  {quest.threat}
                </span>
                {quest.project ? (
                  <Link to={`/work/${quest.project.slug}`} className="label text-[8.5px] text-gold/80 hover:text-gold">
                    case file →
                  </Link>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <p className="label mt-4 text-[8.5px] leading-relaxed text-faint/80">
        Rank = languages GitHub detected in the repository. “—” means the repository holds no code languages yet.
      </p>
    </section>
  )
}

function Bosses() {
  const bosses = projects.filter((project) => project.featured)
  return (
    <section className="relative overflow-hidden border-y border-line/70 bg-surface/40">
      <div aria-hidden className="pointer-events-none absolute inset-0 halftone opacity-[0.06]" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line/70 pb-3">
            <h2 className="font-display text-4xl text-fg sm:text-5xl">Raid bosses</h2>
            <p className="label text-[9px] text-faint">six builds that took the longest</p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bosses.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.05}>
              <Link to={`/work/${project.slug}`} className="group relative block overflow-hidden border border-line/80">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface-2">
                  {project.poster ? (
                    <img
                      src={project.poster}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover opacity-80 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
                  <Corners />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <span className="label text-[8.5px] text-gold/80">{project.category}</span>
                    <p className="font-display mt-1 text-2xl text-fg">{project.title}</p>
                    <p className="label mt-2 line-clamp-2 text-[8.5px] leading-relaxed text-muted">{project.stack.join(' · ')}</p>
                  </div>
                  <span className="label absolute right-3 top-3 border border-gold/40 bg-bg/70 px-2 py-1 text-[8.5px] text-gold-soft">
                    {project.date}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Achievements() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line/70 pb-3">
          <h2 className="font-display text-4xl text-fg sm:text-5xl">Achievements</h2>
          <p className="label text-[9px] text-faint">unlocked, not aspirational</p>
        </div>
      </Reveal>
      <div className="mt-6 grid gap-px bg-line/60 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((achievement, i) => (
          <Reveal key={achievement.title} delay={i * 0.04}>
            <div className="group flex h-full items-start gap-4 bg-bg p-5">
              <span className="label flex size-9 shrink-0 items-center justify-center border border-gold/40 text-[10px] text-gold-soft transition-colors group-hover:border-gold group-hover:bg-gold/10">
                {achievement.rank}
              </span>
              <div>
                <p className="text-[15px] text-fg">{achievement.title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{achievement.note}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function MainQuest() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-20 sm:px-8 sm:pb-28">
      <Reveal>
        <div className="relative overflow-hidden border border-gold/30 bg-gradient-to-br from-surface-2/80 to-bg p-6 sm:p-10">
          <div aria-hidden className="pointer-events-none absolute inset-0 scanlines opacity-[0.12]" />
          <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center">
            <div>
              <ChapterLabel>MAIN QUEST</ChapterLabel>
              <h2 className="font-display mt-4 text-[clamp(2rem,4.6vw,3.4rem)] leading-[0.95]">
                The portfolio that <span className="italic text-gold">started</span> the raid.
              </h2>
              <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-muted">
                This raid page lives inside the portfolio itself: the case files, the six featured builds, the papers and
                the credits. One site, one worker, no CMS and no database — so there is nothing to log into and nothing
                for anyone else to edit.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/" className="btn-gold">
                  Back to the portfolio
                </Link>
                <a href={`https://github.com/${snapshot.login}`} target="_blank" rel="noreferrer noopener" className="btn-ghost">
                  Open the GitHub profile ↗
                </a>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-4 border-l border-gold/20 pl-5">
              <div>
                <dt className="label text-faint">snapshot</dt>
                <dd className="font-display mt-1 text-2xl text-fg">{snapshotLabel}</dd>
              </div>
              <div>
                <dt className="label text-faint">repositories</dt>
                <dd className="font-display mt-1 text-2xl text-fg">{snapshot.publicRepos}</dd>
              </div>
              <div>
                <dt className="label text-faint">languages</dt>
                <dd className="font-display mt-1 text-2xl text-fg">{skills.length}</dd>
              </div>
              <div>
                <dt className="label text-faint">case files</dt>
                <dd className="font-display mt-1 text-2xl text-fg">{projects.length}</dd>
              </div>
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export function GithubQuest() {
  return (
    <>
      <Hero />
      <PlayerCard />
      <Universe />
      <SkillTree />
      <QuestLog />
      <Bosses />
      <Achievements />
      <MainQuest />
    </>
  )
}
