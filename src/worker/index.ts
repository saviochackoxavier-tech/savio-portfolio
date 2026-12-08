import { Hono } from 'hono'

import { seoFor, seoTags } from '../data/seo'
import { projects } from '../data/site'

type Env = { ASSETS: Fetcher }

const ORIGIN = 'https://savio-chacko-xavier-portfolio-oasaox.freebuff.site'

// Built from the same list the router renders, so a new case file can never be
// missing from the sitemap.
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...['/', '/about', '/github', ...projects.map((p) => `/work/${p.slug}`)].map((path) => `  <url><loc>${ORIGIN}${path}</loc></url>`),
  '</urlset>',
  '',
].join('\n')

const app = new Hono<{ Bindings: Env }>()

// Everything this site needs is same-origin: no CDN scripts, no third-party
// fonts, no analytics, no inline script. That makes a strict policy cheap.
// style-src allows inline styles only because Motion writes style attributes.
const securityHeaders: Record<string, string> = {
  'Content-Security-Policy': [
    "default-src 'self'",
    "base-uri 'none'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'none'",
    "img-src 'self' data:",
    "font-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    // Freebuff Sites injects Cloudflare Web Analytics into the HTML.
    "script-src 'self' https://static.cloudflareinsights.com",
    "connect-src 'self' https://cloudflareinsights.com",
    "manifest-src 'self'",
    'upgrade-insecure-requests',
  ].join('; '),
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), midi=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
}

app.use('*', async (c, next) => {
  await next()
  for (const [key, value] of Object.entries(securityHeaders)) c.header(key, value)
})

// Served from code rather than public/ because the Sites uploader drops dot
// directories, and a security.txt belongs at /.well-known/.
app.get('/.well-known/security.txt', (c) =>
  c.text('Contact: mailto:saviochackoxavier@gmail.com\nExpires: 2027-12-31T23:59:00.000Z\nPreferred-Languages: en, ml, hi\n', 200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'public, max-age=86400',
  }),
)

// Without this route the SPA fallback answers /robots.txt with the app's HTML,
// which a crawler reads as an invalid rule file.
app.get('/robots.txt', (c) =>
  c.text(`User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${ORIGIN}/sitemap.xml\n`, 200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'public, max-age=86400',
  }),
)

app.get('/sitemap.xml', (c) =>
  c.body(sitemap, 200, {
    'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'public, max-age=3600',
  }),
)

// There is no API here: the site is static, the contact links are mailto and
// tel. Anything under /api is a 404 so the app has no writable surface.
app.all('/api/*', (c) => c.json({ error: 'Not found.' }, 404))

// The shell is the same file for every route, so the per-route head is spliced
// in here: crawlers and share bots never run the app and would otherwise see
// the home page's title on all thirty URLs.
const HEAD_START = '<!--seo:start-->'
const HEAD_END = '<!--seo:end-->'

function withRouteHead(html: string, pathname: string) {
  const start = html.indexOf(HEAD_START)
  const end = html.indexOf(HEAD_END)
  if (start === -1 || end === -1 || end < start) return html
  const head = seoTags(seoFor(pathname))
  return `${html.slice(0, start + HEAD_START.length)}\n${head}\n    ${html.slice(end)}`
}

app.all('*', async (c) => {
  const asset = await c.env.ASSETS.fetch(c.req.raw)
  if (!(asset.headers.get('content-type') ?? '').includes('text/html')) return asset

  const html = withRouteHead(await asset.text(), new URL(c.req.url).pathname)
  const headers = new Headers(asset.headers)
  headers.delete('content-length')
  headers.delete('etag')
  return new Response(html, { status: asset.status, headers })
})

export default app
