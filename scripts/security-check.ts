// Checks the worker's security surface without a browser or workerd:
//   bun scripts/security-check.ts
// It exercises the real Hono app with a stub ASSETS binding.
import { SITE_ORIGIN } from '../src/data/origin'
import { projects } from '../src/data/site'
import app from '../src/worker/index'

type Env = { ASSETS: { fetch: (req: Request) => Promise<Response> } }

// The real shell, so the SEO splice is exercised against the shipped markers.
const shell = await Bun.file(new URL('../index.html', import.meta.url)).text()

const assets: Env['ASSETS'] = {
  fetch: async () =>
    new Response(shell, {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=0' },
    }),
}

const env = { ASSETS: assets } as unknown as Parameters<typeof app.request>[2]

const expected: Record<string, string | RegExp> = {
  'content-security-policy': /^(?=[\s\S]*default-src 'self')(?=[\s\S]*script-src 'self')(?=[\s\S]*frame-ancestors 'none')(?=[\s\S]*object-src 'none')/,
  'strict-transport-security': /max-age=31536000/,
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': /camera=\(\).*microphone=\(\)/,
  'cross-origin-opener-policy': 'same-origin',
  'cross-origin-resource-policy': 'same-origin',
}

let failures = 0
const ok = (name: string, pass: boolean, detail = '') => {
  if (!pass) failures++
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`)
}

const page = await app.request('/', {}, env)
ok('asset response is 200', page.status === 200, `got ${page.status}`)
ok('shell keeps its SEO markers', shell.includes('<!--seo:start-->') && shell.includes('<!--seo:end-->'))

const headOf = async (path: string) => {
  const response = await app.request(path, {}, env)
  const html = await response.text()
  const json = html.match(/<script type="application\/ld\+json" data-route-jsonld>([\s\S]*?)<\/script>/)?.[1]
  return {
    status: response.status,
    html,
    title: html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '',
    canonical: html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? '',
    ogUrl: html.match(/<meta property="og:url" content="([^"]+)"/)?.[1] ?? '',
    ogImage: html.match(/<meta property="og:image" content="([^"]+)"/)?.[1] ?? '',
    jsonLd: json ? (JSON.parse(json) as Record<string, unknown>) : undefined,
  }
}

const home = await headOf('/')
ok('home title is unchanged', home.title === 'Savio Chacko Xavier — AI engineer and security builder', home.title)
ok('home is Person JSON-LD', home.jsonLd?.['@type'] === 'Person', String(home.jsonLd?.['@type']))
ok('home canonical', home.canonical === `${SITE_ORIGIN}/`, home.canonical)

const aboutPage = await headOf('/about')
ok('about has its own title', aboutPage.title === 'About — Savio Chacko Xavier', aboutPage.title)
ok('about canonical + og:url agree', aboutPage.canonical === `${SITE_ORIGIN}/about` && aboutPage.ogUrl === aboutPage.canonical, aboutPage.canonical)
ok('about is ProfilePage JSON-LD', aboutPage.jsonLd?.['@type'] === 'ProfilePage', String(aboutPage.jsonLd?.['@type']))

const githubPage = await headOf('/github')
ok('github has its own title', githubPage.title === `GitHub raid — ${projects.length} public builds`, githubPage.title)
ok('github is CollectionPage JSON-LD', githubPage.jsonLd?.['@type'] === 'CollectionPage', String(githubPage.jsonLd?.['@type']))
const listed = ((githubPage.jsonLd?.hasPart as { itemListElement?: unknown[] } | undefined)?.itemListElement ?? []).length
ok('github JSON-LD lists every case file', listed === projects.length, `got ${listed}`)

const withPoster = projects.find((p) => p.poster)
const withoutPoster = projects.find((p) => !p.poster)
if (withPoster) {
  const art = await headOf(`/work/${withPoster.slug}`)
  ok('case file title names the project', art.title.startsWith(`${withPoster.title} — `), art.title)
  ok('case file canonical is its own URL', art.canonical === `${SITE_ORIGIN}/work/${withPoster.slug}`, art.canonical)
  ok('case file shares its poster', art.ogImage === `${SITE_ORIGIN}${withPoster.poster}`, art.ogImage)
  ok('case file is CreativeWork JSON-LD', art.jsonLd?.['@type'] === 'CreativeWork', String(art.jsonLd?.['@type']))
  ok('case file JSON-LD links its repository', art.jsonLd?.codeRepository === withPoster.href)
  ok('case file description differs from home', art.jsonLd?.description !== home.jsonLd?.description)
}
if (withoutPoster) {
  const plain = await headOf(`/work/${withoutPoster.slug}`)
  ok('poster-less case file falls back to the site card', plain.ogImage === `${SITE_ORIGIN}/images/og.jpg`, plain.ogImage)
}
const missing = await headOf('/work/not-a-real-project')
ok('unknown route falls back to the home card', missing.canonical === `${SITE_ORIGIN}/`, missing.canonical)

const uniqueTitles = new Set(await Promise.all(['/', '/about', '/github', ...projects.map((p) => `/work/${p.slug}`)].map(async (p) => (await headOf(p)).title)))
ok('all 30 routes have distinct titles', uniqueTitles.size === 30, `${uniqueTitles.size} unique`)

for (const [header, want] of Object.entries(expected)) {
  const got = page.headers.get(header) ?? ''
  ok(`header ${header}`, typeof want === 'string' ? got === want : want.test(got), got ? '' : 'missing')
}

const api = await app.request('/api/contact', { method: 'POST' }, env)
ok('POST /api/contact is 404', api.status === 404, `got ${api.status}`)

const sitemap = await app.request('/sitemap.xml', {}, env)
const sitemapBody = await sitemap.text()
const locs = [...sitemapBody.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
ok('sitemap.xml is XML', sitemap.status === 200 && (sitemap.headers.get('content-type') ?? '').startsWith('application/xml'), sitemap.headers.get('content-type') ?? 'missing')
ok('sitemap lists 30 URLs', locs.length === 30, `got ${locs.length}`)
ok('sitemap covers the fixed pages', ['/', '/about', '/github'].every((p) => locs.includes(`${SITE_ORIGIN}${p}`)))
ok('sitemap covers every case file', locs.filter((u) => u.includes('/work/')).length === 27, `got ${locs.filter((u) => u.includes('/work/')).length}`)

const cv = Bun.file('public/cv.pdf')
const cvBytes = new Uint8Array(await cv.arrayBuffer())
ok('downloadable CV exists', await cv.exists())
ok('CV starts with a PDF header', new TextDecoder().decode(cvBytes.subarray(0, 5)) === '%PDF-', new TextDecoder().decode(cvBytes.subarray(0, 5)))
ok('CV is a real document, not a stub', cvBytes.byteLength > 20_000, `${Math.round(cvBytes.byteLength / 1024)} kB`)

const robots = await app.request('/robots.txt', {}, env)
ok('robots.txt is plain text, not the SPA', robots.status === 200 && (robots.headers.get('content-type') ?? '').startsWith('text/plain'), robots.headers.get('content-type') ?? 'missing')
const robotsBody = await robots.text()
ok('robots.txt disallows the API', robotsBody.includes('Disallow: /api/'))
ok('robots.txt points at the sitemap', robotsBody.includes(`Sitemap: ${SITE_ORIGIN}/sitemap.xml`))

const sec = await app.request('/.well-known/security.txt', {}, env)
const secBody = await sec.text()
ok('security.txt is 200', sec.status === 200, `got ${sec.status}`)
ok('security.txt names a contact', /^Contact: mailto:/m.test(secBody))

console.log(failures === 0 ? '\nAll security checks passed.' : `\n${failures} check(s) failed.`)
process.exit(failures === 0 ? 0 : 1)
