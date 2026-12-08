import raw from './github.json'
import { projects, type Project } from './site'

/**
 * A build-time snapshot of github.com/saviochackoxavier-tech. Nothing here is
 * fetched in the browser: the page ships as static HTML, so there is no API to
 * hit and no token anywhere near the client.
 */

export interface GithubRepo {
  name: string
  description: string | null
  language: string | null
  topics: string[]
  stars: number
  forks: number
  createdAt: string
  pushedAt: string
  homepage: string
  fork: boolean
  archived: boolean
  sizeKb: number
  languages: Record<string, number>
}

interface Snapshot {
  fetchedAt: string
  login: string
  htmlUrl: string
  publicRepos: number
  followers: number
  createdAt: string
  repos: GithubRepo[]
  languages: { name: string; bytes: number; repos: number }[]
}

export const snapshot = raw as Snapshot

export const totalBytes = snapshot.languages.reduce((sum, language) => sum + language.bytes, 0)

export type Rank = 'S' | 'A' | 'B' | 'C'

export interface Skill {
  name: string
  bytes: number
  repos: number
  share: number
  rank: Rank
}

/** Rank is share of the archive's bytes — a measurement, not a vibe. */
export const skills: Skill[] = snapshot.languages.map((language) => {
  const share = language.bytes / totalBytes
  const rank: Rank = share >= 0.2 ? 'S' : share >= 0.07 ? 'A' : share >= 0.015 ? 'B' : 'C'
  return { ...language, share, rank }
})

export type Threat = 'S' | 'A' | 'B' | 'C' | 'D' | '—'

export interface Quest {
  index: number
  label: string
  repo: string
  description: string
  language: string
  languageCount: number
  codeBytes: number
  date: string
  dateLabel: string
  threat: Threat
  href: string
  homepage: string
  project?: Project
}

const byHref = new Map(projects.map((project) => [project.href.toLowerCase().replace(/\/$/, ''), project]))

const dateFormatter = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' })

const threatFor = (languageCount: number): Threat => {
  if (languageCount >= 6) return 'S'
  if (languageCount >= 4) return 'A'
  if (languageCount === 3) return 'B'
  if (languageCount === 2) return 'C'
  if (languageCount === 1) return 'D'
  return '—'
}

export const quests: Quest[] = [...snapshot.repos]
  .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
  .map((repo, i) => {
    const href = `https://github.com/${snapshot.login}/${repo.name}`
    const project = byHref.get(href.toLowerCase())
    const languageCount = Object.keys(repo.languages).length
    return {
      index: i + 1,
      label: project?.title ?? repo.name,
      repo: repo.name,
      description: repo.description ?? project?.tagline ?? 'No description on the repository.',
      language: repo.language ?? 'Docs',
      languageCount,
      codeBytes: Object.values(repo.languages).reduce((sum, n) => sum + n, 0),
      date: repo.createdAt,
      dateLabel: dateFormatter.format(new Date(repo.createdAt)),
      threat: threatFor(languageCount),
      href,
      homepage: repo.homepage,
      project,
    }
  })

export const level = snapshot.repos.length
export const nextLevel = 30
export const joinedLabel = dateFormatter.format(new Date(snapshot.createdAt))
export const snapshotLabel = dateFormatter.format(new Date(snapshot.fetchedAt))

export interface Achievement {
  rank: string
  title: string
  note: string
}

export const achievements: Achievement[] = [
  { rank: 'I', title: 'First blood', note: `First public repository, ${quests[0]?.dateLabel ?? 'May 2026'}.` },
  { rank: 'II', title: `${level} clears`, note: 'Every build is public, newest last, nothing archived.' },
  { rank: 'III', title: 'Polyglot', note: `${skills.length} languages across the archive, ranked by bytes.` },
  { rank: 'IV', title: 'Scholar', note: 'Two SSRN papers on record, 2026.' },
  { rank: 'V', title: 'Certified', note: 'Twenty-seven certifications completed.' },
  { rank: 'VI', title: 'Security path', note: 'MCA in cybersecurity, in progress.' },
]

export const featuredBosses = projects.filter((project) => project.featured)

export const gh = { snapshot, quests, skills, achievements, level, nextLevel, totalBytes, joinedLabel, snapshotLabel, featuredBosses }
