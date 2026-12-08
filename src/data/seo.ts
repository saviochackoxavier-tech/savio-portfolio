// One source of truth for what each URL says about itself. The worker renders
// these tags into the HTML shell so crawlers and share bots see them without
// running the app, and the router reapplies them on client-side navigation.
import { SITE_ORIGIN } from './origin'
import { projects, site } from './site'

export interface RouteSeo {
  title: string
  description: string
  canonical: string
  image: string
  imageAlt: string
  type: 'website' | 'article' | 'profile'
  jsonLd: Record<string, unknown>
}

const DEFAULT_IMAGE = '/images/og.jpg'
const DEFAULT_IMAGE_ALT = 'Portrait of Savio Chacko Xavier, AI engineer and security builder'

const trim = (text: string, max = 155) => {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

const person = {
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  url: `${SITE_ORIGIN}/`,
  image: `${SITE_ORIGIN}/images/savio.webp`,
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Kochi', addressCountry: 'IN' },
  sameAs: site.socials.filter((s) => s.label !== 'Email').map((s) => s.href),
  knowsAbout: site.marquee,
}

const MONTHS = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
]

/** "May 2026" → "2026-05"; anything else is left out rather than guessed. */
const monthOf = (label: string) => {
  const [month, year] = label.toLowerCase().split(' ')
  const index = MONTHS.indexOf(month)
  return index === -1 || !/^\d{4}$/.test(year ?? '') ? undefined : `${year}-${String(index + 1).padStart(2, '0')}`
}

const home: RouteSeo = {
  title: `${site.name} — AI engineer and security builder`,
  description: trim(`${projects.length} public builds in AI, security and data. RAG agents, deepfake defence and quantum-ML research from Kochi, India.`),
  canonical: `${SITE_ORIGIN}/`,
  image: DEFAULT_IMAGE,
  imageAlt: DEFAULT_IMAGE_ALT,
  type: 'website',
  jsonLd: { '@context': 'https://schema.org', ...person },
}

const about: RouteSeo = {
  title: `About — ${site.name}`,
  description: trim(
    `${site.role}. Based in ${site.location}. Experience, education and the stack behind ${projects.length} public builds in AI, security and data.`,
  ),
  canonical: `${SITE_ORIGIN}/about`,
  image: DEFAULT_IMAGE,
  imageAlt: DEFAULT_IMAGE_ALT,
  type: 'profile',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: `About ${site.name}`,
    url: `${SITE_ORIGIN}/about`,
    mainEntity: { '@context': 'https://schema.org', ...person },
  },
}

const github: RouteSeo = {
  title: `GitHub raid — ${projects.length} public builds`,
  description: trim(
    `Every public repository turned into a skill tree: languages, a quest log, featured bosses and achievements, built from a GitHub API snapshot.`,
  ),
  canonical: `${SITE_ORIGIN}/github`,
  image: '/images/profile-banner.jpg',
  imageAlt: 'Savio Chacko Xavier profile banner',
  type: 'website',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `GitHub raid — ${projects.length} public builds`,
    url: `${SITE_ORIGIN}/github`,
    about: { '@context': 'https://schema.org', ...person },
    hasPart: {
      '@type': 'ItemList',
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_ORIGIN}/work/${project.slug}`,
        name: project.title,
      })),
    },
  },
}

/** Metadata for a pathname; unknown paths (which the app redirects to /) get the home card. */
export function seoFor(pathname: string): RouteSeo {
  if (pathname === '/' || pathname === '') return home
  if (pathname === '/about') return about
  if (pathname === '/github') return github

  const slug = pathname.startsWith('/work/') ? decodeURIComponent(pathname.slice('/work/'.length)).replace(/\/+$/, '') : ''
  const project = projects.find((p) => p.slug === slug)
  if (!project) return home

  const description = trim(
    `${project.tagline}${project.stack.length ? ` Stack: ${project.stack.join(', ')}.` : ''}`,
  )
  const image = project.poster ?? DEFAULT_IMAGE
  const created = monthOf(project.date)

  return {
    title: `${project.title} — ${project.category} | ${site.name}`,
    description,
    canonical: `${SITE_ORIGIN}/work/${project.slug}`,
    image,
    imageAlt: `${project.title} — ${project.category}`,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      headline: project.title,
      description,
      url: `${SITE_ORIGIN}/work/${project.slug}`,
      ...(image.startsWith('/images/og.jpg') ? {} : { image: `${SITE_ORIGIN}${image}` }),
      ...(created ? { datePublished: created } : {}),
      keywords: [...project.stack, project.category].join(', '),
      genre: project.category,
      author: { '@context': 'https://schema.org', ...person },
      codeRepository: project.href,
      ...(project.live ? { sameAs: [project.live] } : {}),
    },
  }
}

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const absolute = (path: string) => (path.startsWith('http') ? path : `${SITE_ORIGIN}${path}`)

/** The meta tags for a route, shared by the worker's HTML and the client router. */
export function seoMeta(seo: RouteSeo): { attr: 'name' | 'property'; key: string; value: string }[] {
  const tags: [string, string, string][] = [
    ['property', 'og:title', seo.title],
    ['property', 'og:description', seo.description],
    ['property', 'og:type', seo.type],
    ['property', 'og:url', seo.canonical],
    ['property', 'og:site_name', site.name],
    ['property', 'og:image', absolute(seo.image)],
    ['property', 'og:image:alt', seo.imageAlt],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', seo.title],
    ['name', 'twitter:description', seo.description],
    ['name', 'twitter:image', absolute(seo.image)],
    ['name', 'description', seo.description],
  ]

  return tags.map(([attr, key, value]) => ({ attr: attr as 'name' | 'property', key, value }))
}

/** The <head> block the worker splices into the shell between its SEO markers. */
export function seoTags(seo: RouteSeo): string {
  const lines = [
    `<title>${escape(seo.title)}</title>`,
    `<link rel="canonical" href="${escape(seo.canonical)}" />`,
    ...seoMeta(seo).map(({ attr, key, value }) => `<meta ${attr}="${key}" content="${escape(value)}" />`),
    `<script type="application/ld+json" data-route-jsonld>${JSON.stringify(seo.jsonLd).replace(/<\//g, '<\\/')}</script>`,
  ]

  return lines.map((line) => `    ${line}`).join('\n')
}
