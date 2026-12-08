import { expect, test } from 'bun:test'
import app from '../src/worker/index'

// The site has no API: contact is mailto/tel only, so /api exists solely to
// answer 404 instead of letting the SPA asset handler serve HTML for it.

test('every /api method answers JSON 404, never the SPA fallback', async () => {
  for (const route of ['/api/contact', '/api/missing', '/api']) {
    for (const method of ['GET', 'POST', 'PUT', 'DELETE']) {
      const response = await app.request(`https://example.test${route}`, { method })
      expect(response.status).toBe(404)
      expect(response.headers.get('content-type')).toContain('application/json')
      expect((await response.json()).error).toBeString()
    }
  }
})

test('malformed and oversized bodies never reach a server error or HTML', async () => {
  for (const body of ['null', '[]', '{}', '{', '{"email": {}}', 'x'.repeat(20_000)]) {
    const response = await app.request('https://example.test/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    })
    expect(response.status).toBe(404)
    expect((await response.json()).error).toBeString()
  }
})
