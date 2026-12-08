import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

import { SITE_ORIGIN } from './src/data/origin'

// index.html names the origin in its canonical and share tags; keep it from
// becoming a fifth copy of the domain by filling it from the shared constant.
const siteOrigin = {
  name: 'site-origin',
  transformIndexHtml: (html: string) => html.replaceAll('%SITE_ORIGIN%', SITE_ORIGIN),
}

// The Cloudflare plugin bundles the Worker for production. It is build-only:
// its dev handshake fails against this Vite version on Windows, and the site
// itself is a client-side SPA with no API calls, so plain Vite serves it.
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss(), siteOrigin, ...(command === 'build' ? [cloudflare()] : [])],
  server: { port: 5173, strictPort: false },
}))
