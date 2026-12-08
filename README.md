# Portfolio

A personal site for an engineer: a counted preloader, an oversized name, a
skills marquee, a selected-work grid with parallax and a cursor-following
label, an about teaser, an expanding services list, published research and a
contact section with real details. Each project has a case-study page with a
next-project link, and there is a full about page.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
```

The build needs Node.js 20.19 or newer on `PATH` (Vite and the Wrangler build
step run under it); `node scripts/fetch-github.mjs` refreshes the GitHub
snapshot.

## Make it yours

- `src/data/site.ts` is the whole site: your name, role, location, socials,
  projects, services, publications, experience, education and skills. Images
  live in `public/images`; each project has one cover and the case-study page
  crops it for detail shots until you add more.
- `src/app/pages/*` are the three pages; `src/app/components/motion.tsx` holds
  the reusable animation pieces (masked line reveals, parallax, magnetic
  buttons, the rotating badge).
- `src/styles.css` holds the tokens: an obsidian canvas, one antique-gold
  accent, Cormorant for display type, Inter for text and IBM Plex Mono for the
  HUD labels. Film grain, letterboxing and the sprocket strips are utilities.
- Contact is a plain `mailto:` link and a details list in
  `src/app/components/Footer.tsx`; there is no server API. `src/worker/index.ts`
  serves the built assets and sets the security headers (CSP, HSTS, frame
  denial, permissions policy).

## The GitHub raid (`/github`)

`scripts/fetch-github.mjs` pulls `github.com/saviochackoxavier-tech` from the
public API into `src/data/github.json`: every repository, its languages with
byte counts, dates and descriptions. `src/data/github.ts` ranks languages by
share of bytes and turns each repository into a quest; the page in
`src/app/pages/GithubQuest.tsx` renders that as a player card, skill tree,
quest log, raid bosses and achievements.

The snapshot is baked in at build time. The browser never calls the GitHub API,
so the page works with the CSP locked to `'self'` and needs no token.

Motion respects `prefers-reduced-motion`, and the title sequence runs once per tab.

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy with
the `sites_deploy` tool from this directory.
