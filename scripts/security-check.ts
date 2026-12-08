// Checks the worker's security surface without a browser or workerd:
//   bun scripts/security-check.ts
// It exercises the real Hono app with a stub ASSETS binding.
import app from '../src/worker/index'

type Env = { ASSETS: { fetch: (req: Request) => Promise<Response> } }

const assets: Env['ASSETS'] = {
  fetch: async () =>
    new Response('<!doctype html><html><body>ok</body></html>', {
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
ok('asset body still reaches the client', (await page.text()).includes('ok'))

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
ok('sitemap covers the fixed pages', ['/', '/about', '/github'].every((p) => locs.includes(`https://savio-chacko-xavier-portfolio-oasaox.freebuff.site${p}`)))
ok('sitemap covers every case file', locs.filter((u) => u.includes('/work/')).length === 27, `got ${locs.filter((u) => u.includes('/work/')).length}`)

const robots = await app.request('/robots.txt', {}, env)
ok('robots.txt is plain text, not the SPA', robots.status === 200 && (robots.headers.get('content-type') ?? '').startsWith('text/plain'), robots.headers.get('content-type') ?? 'missing')
const robotsBody = await robots.text()
ok('robots.txt disallows the API', robotsBody.includes('Disallow: /api/'))
ok('robots.txt points at the sitemap', robotsBody.includes('Sitemap: https://savio-chacko-xavier-portfolio-oasaox.freebuff.site/sitemap.xml'))

const sec = await app.request('/.well-known/security.txt', {}, env)
const secBody = await sec.text()
ok('security.txt is 200', sec.status === 200, `got ${sec.status}`)
ok('security.txt names a contact', /^Contact: mailto:/m.test(secBody))

console.log(failures === 0 ? '\nAll security checks passed.' : `\n${failures} check(s) failed.`)
process.exit(failures === 0 ? 0 : 1)
