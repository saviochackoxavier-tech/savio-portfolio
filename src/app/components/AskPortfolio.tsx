import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'

import { education, experience, projects, publications, site, skills, stats } from '../../data/site'
import { snapshot } from '../../data/github'

interface Doc {
  id: string
  kind: string
  title: string
  text: string
  answer: string
  links: { label: string; href: string }[]
}

const docs: Doc[] = [
  ...projects.map((project) => ({
    id: `project-${project.slug}`,
    kind: 'Case file',
    title: project.title,
    text: [project.title, project.category, project.tagline, project.stack.join(' '), project.summary, project.body?.join(' ')].filter(Boolean).join(' '),
    answer: `${project.tagline}${project.stack.length ? ` Stack: ${project.stack.join(', ')}.` : ''}`,
    links: [
      { label: 'Case file', href: `/work/${project.slug}` },
      { label: 'Repository', href: project.href },
    ],
  })),
  ...experience.map((job) => ({
    id: `job-${job.title}`,
    kind: 'Experience',
    title: job.title,
    text: `${job.title} ${job.period} ${job.detail}`,
    answer: `${job.period} — ${job.title}: ${job.detail}`,
    links: [{ label: 'About', href: '/about' }],
  })),
  ...education.map((study) => ({
    id: `edu-${study.title}`,
    kind: 'Education',
    title: study.title,
    text: `${study.title} ${study.period} ${study.detail}`,
    answer: `${study.period} — ${study.title}, ${study.detail}`,
    links: [{ label: 'About', href: '/about' }],
  })),
  ...publications.map((paper) => ({
    id: `paper-${paper.id}`,
    kind: 'Paper',
    title: paper.title,
    text: `${paper.title} ${paper.subtitle} ${paper.venue} ${paper.year}`,
    answer: `${paper.title} — ${paper.subtitle} (${paper.venue}, ${paper.year}).`,
    links: [{ label: 'Read on SSRN', href: paper.href }],
  })),
  ...skills.map((group) => ({
    id: `skill-${group.label}`,
    kind: 'Toolkit',
    title: group.label,
    text: `${group.label} ${group.items}`,
    answer: `${group.label}: ${group.items}.`,
    links: [{ label: 'Toolkit', href: '/about' }],
  })),
  {
    id: 'availability',
    kind: 'Hiring',
    title: site.availability,
    text: `available availability hiring job role internship start date January 2027 entry level ${site.location}`,
    answer: `${site.availability}. Based in ${site.location}; email ${site.email}.`,
    links: [{ label: 'Contact', href: '/#contact' }],
  },
  {
    id: 'contact',
    kind: 'Contact',
    title: 'Contact details',
    text: `contact email mail phone call hire reach ${site.email} ${site.phone} linkedin github`,
    answer: `Email ${site.email} or call ${site.phone}. LinkedIn and GitHub are in the footer.`,
    links: [{ label: 'Email', href: `mailto:${site.email}` }],
  },
  {
    id: 'stats',
    kind: 'Record',
    title: 'The record',
    text: `record numbers builds papers certifications repositories github ${stats.map((stat) => `${stat.value} ${stat.label}`).join(' ')}`,
    answer: `${stats.map((stat) => `${stat.value} ${stat.label}`).join(', ')}. The GitHub raid page counts ${snapshot.repos.length} public repositories.`,
    links: [{ label: 'GitHub raid', href: '/github' }],
  },
  {
    id: 'raid',
    kind: 'GitHub',
    title: 'GitHub raid',
    text: 'github repositories languages quest log commits stars profile code',
    answer: `${snapshot.repos.length} public repositories across ${new Set(snapshot.repos.flatMap((repo) => Object.keys(repo.languages))).size} languages, dated in build order on the raid page.`,
    links: [{ label: 'GitHub raid', href: '/github' }],
  },
]

const normalise = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9+#. ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const tokenise = (value: string) => normalise(value).split(' ').filter((word) => word.length > 2)

const count = (haystack: string, needle: string) => haystack.split(needle).length - 1

function search(query: string): Doc[] {
  const tokens = tokenise(query)
  if (!tokens.length) return []
  // "papers" should hit the Paper documents, "jobs" the experience ones.
  const terms = [...new Set(tokens.flatMap((token) => (token.length > 4 && token.endsWith('s') ? [token, token.slice(0, -1)] : [token])))]
  const scored = docs.map((doc) => {
    const title = normalise(doc.title)
    const kind = normalise(doc.kind)
    const text = normalise(doc.text)
    let score = 0
    for (const token of terms) {
      if (title.includes(token)) score += 6
      if (kind.includes(token)) score += 4
      score += Math.min(4, count(text, token))
    }
    return { doc, score }
  })
  return scored
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((row) => row.doc)
}

const starters = ['What has he built with Python?', 'Papers', 'Is he available?', 'Security work']

export function AskPortfolio() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const restoreRef = useRef<HTMLElement | null>(null)

  const openModal = () => {
    restoreRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : triggerRef.current
    setOpen(true)
  }

  // Focus stays inside the dialog while it is open, and goes back to whatever
  // opened it on close — including a close triggered by Escape from anywhere.
  useEffect(() => {
    if (!open) {
      restoreRef.current?.focus()
      restoreRef.current = null
      return
    }
    const panel = panelRef.current
    if (!panel) return
    const focusable = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])'),
      ).filter((element) => element.offsetParent !== null)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const items = focusable()
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    panel.addEventListener('keydown', onKeyDown)
    return () => panel.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const typing = target && ['INPUT', 'TEXTAREA'].includes(target.tagName)
      if ((event.key === '/' && !typing) || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
        event.preventDefault()
        setOpen(true)
      }
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const results = useMemo(() => search(query), [query])

  const go = (href: string) => {
    setOpen(false)
    setQuery('')
    if (href.startsWith('http') || href.startsWith('mailto')) {
      window.open(href, '_blank', 'noreferrer,noopener')
      return
    }
    navigate(href)
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openModal}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 border border-gold/40 bg-bg/90 px-3 py-2.5 backdrop-blur-md transition-colors hover:border-gold hover:bg-surface sm:bottom-5 sm:right-5 sm:px-4 sm:py-3"
        aria-label="Ask this portfolio"
      >
        <span className="size-1.5 animate-pulse rounded-full bg-gold" />
        <span className="label text-[9px] text-gold-soft">Ask this portfolio</span>
        <kbd className="label ml-1 border border-line-strong px-1.5 py-0.5 text-[8px] text-faint">/</kbd>
      </button>

      {open ? (
        <div className="fixed inset-0 z-[80] flex items-start justify-center bg-bg/80 px-4 pt-[12vh] backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Ask this portfolio"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-2xl border border-gold/30 bg-surface shadow-[0_40px_120px_-40px_rgb(0_0_0/0.9)]"
          >
            <p role="status" aria-live="polite" className="sr-only">
              {query.trim()
                ? results.length
                  ? `${results.length} match${results.length === 1 ? '' : 'es'} for ${query.trim()}`
                  : `No matches for ${query.trim()}`
                : 'Type a topic, or pick one of the suggestions.'}
            </p>
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <span className="label text-[8.5px] text-gold/80">ask</span>
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && results[0]) go(results[0].links[0].href)
                }}
                placeholder="What has he shipped, and with what?"
                aria-label="Search this portfolio"
                className="flex-1 bg-transparent text-[15px] text-fg outline-none placeholder:text-faint"
              />
              <button type="button" onClick={() => setOpen(false)} className="label text-[8.5px] text-faint hover:text-gold">
                esc
              </button>
            </div>

            <div className="max-h-[52vh] overflow-y-auto">
              {!query.trim() ? (
                <div className="p-4">
                  <p className="label text-[8.5px] text-faint">answers come only from this site's content</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {starters.map((starter) => (
                      <button key={starter} type="button" onClick={() => setQuery(starter)} className="chip hover:border-gold/60 hover:text-fg">
                        {starter}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length ? (
                <ul className="divide-y divide-line/60">
                  {results.map((doc) => (
                    <li key={doc.id} className="p-4 transition-colors hover:bg-gold/[0.04]">
                      <p className="label text-[8px] text-gold/70">{doc.kind}</p>
                      <p className="mt-1 text-[15px] text-fg">{doc.title}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted">{doc.answer}</p>
                      <div className="mt-2 flex gap-3">
                        {doc.links.map((link) => (
                          <button key={link.href} type="button" onClick={() => go(link.href)} className="label text-[8.5px] text-gold/80 hover:text-gold">
                            {link.label} →
                          </button>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="p-4">
                  <p className="text-[14px] text-muted">
                    Nothing on this site matches “{query.trim()}”. It only knows the projects, stack, papers, background, availability and contact details.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
