import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The Cloudflare plugin bundles the Worker for production. It is build-only:
// its dev handshake fails against this Vite version on Windows, and the site
// itself is a client-side SPA with no API calls, so plain Vite serves it.
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss(), ...(command === 'build' ? [cloudflare()] : [])],
  server: { port: 5173, strictPort: false },
}))
