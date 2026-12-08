// Builds public/cv.pdf from the same data the site renders, so the downloadable
// CV cannot drift from the portfolio. Run with: bun scripts/build-cv.ts
//
// The PDF is produced by headless Chrome/Edge printing an A4 HTML sheet. If no
// browser is found on the machine, an existing PDF is kept (the build stays
// green) and a missing one fails the script.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

import { SITE_ORIGIN } from '../src/data/origin'
import { education, experience, honours, projects, publications, site, skills } from '../src/data/site'

const OUT = resolve('public/cv.pdf')

// CVs get parsed by applicant-tracking systems before a person reads them, so
// typographic marks are reduced to ASCII rather than left to extract as junk.
const esc = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\u00b7/g, '|')
    .replace(/\u2014/g, '-')
    .replace(/\u2013/g, '-')
    .replace(/\u00b0/g, ' deg')

const link = (href: string, label: string) => `<a href="${esc(href)}">${esc(label)}</a>`

const section = (title: string, body: string) => `<section><h2>${esc(title)}</h2>${body}</section>`

const selected = projects.filter((project) => project.featured)

const summary = `
  <p class="lede">${esc(site.intro)}</p>
  <p class="meta">${esc(site.location)} | ${esc(site.email)} | ${esc(site.phone)} | ${esc(site.availability)}</p>
  <p class="links">${site.socials
    .filter((social) => social.label !== 'Email')
    .map((social) => link(social.href, social.label))
    .join(' | ')} | ${link(`${SITE_ORIGIN}/`, SITE_ORIGIN.replace('https://', ''))}</p>`

const selectedWork = `<ul class="tight">${selected
  .map(
    (project) =>
      `<li><strong>${esc(project.title)}</strong> (${esc(project.category)}, ${esc(project.date)}). ${esc(project.tagline)} ${link(
        `${SITE_ORIGIN}/work/${project.slug}`,
        'Case file',
      )}</li>`,
  )
  .join('')}</ul>`

const work = `<ul class="tight">${experience
  .map((job) => `<li><strong>${esc(job.title)}</strong> <span class="when">${esc(job.period)}</span><br />${esc(job.detail)}</li>`)
  .join('')}</ul>`

const study = `<ul class="tight">${education
  .map((course) => `<li><strong>${esc(course.title)}</strong> <span class="when">${esc(course.period)}</span><br />${esc(course.detail)}</li>`)
  .join('')}</ul>`

const stack = `<dl class="skills">${skills
  .map((group) => `<dt>${esc(group.label)}</dt><dd>${esc(group.items)}</dd>`)
  .join('')}</dl>`

const papers = `<ul class="tight">${publications
  .map(
    (paper) =>
      `<li><strong>${esc(paper.title)}</strong> <span class="when">${esc(paper.venue)}, ${esc(paper.year)}</span><br />${esc(
        paper.subtitle,
      )} ${link(paper.href, `SSRN ${paper.id}`)}</li>`,
  )
  .join('')}</ul>`

const honoursList = `<ul class="tight">${honours.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${esc(site.name)} — CV</title>
<style>
  @page { size: A4; margin: 13mm 14mm; }
  * { box-sizing: border-box; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body {
    margin: 0;
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-size: 9.4pt;
    line-height: 1.45;
    color: #14100c;
  }
  h1 {
    margin: 0;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 25pt;
    font-weight: 500;
    letter-spacing: -0.01em;
  }
  .role { margin: 1mm 0 0; font-size: 10.5pt; letter-spacing: 0.02em; }
  .rule { height: 0.6pt; background: #b08a52; margin: 4mm 0 3mm; }
  h2 {
    margin: 5mm 0 1.8mm;
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-size: 8pt;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    color: #8a6a38;
    border-bottom: 0.4pt solid #ddd0b8;
    padding-bottom: 1mm;
    break-after: avoid;
  }
  p { margin: 0 0 1.6mm; }
  .lede { font-size: 9.8pt; max-width: 165mm; }
  .meta { color: #4a4034; }
  .links a, a { color: #14100c; text-decoration: none; border-bottom: 0.4pt solid #b08a52; }
  .sep { color: #a89679; }
  ul { margin: 0; padding: 0 0 0 4mm; }
  li { margin: 0 0 1.8mm; break-inside: avoid; }
  .tight li { list-style: square; }
  .when { color: #6b5c48; font-size: 8.6pt; }
  .skills { margin: 0; display: grid; grid-template-columns: 34mm 1fr; gap: 1.2mm 4mm; }
  .skills dt { font-weight: 700; font-size: 8.8pt; }
  .skills dd { margin: 0; }
  section { break-inside: auto; }
  footer { margin-top: 5mm; font-size: 7.8pt; color: #7a6a52; }
</style>
</head>
<body>
  <header>
    <h1>${esc(site.name)}</h1>
    <p class="role">${esc(site.role)}</p>
  </header>
  <div class="rule"></div>
  ${summary}
  ${section('Selected work', selectedWork)}
  ${section('Experience', work)}
  ${section('Education', study)}
  ${section('Skills', stack)}
  ${section('Publications', papers)}
  ${section('Honours', honoursList)}
  <footer>Generated from ${esc(SITE_ORIGIN)}</footer>
</body>
</html>`

const candidates = [
  process.env.CV_BROWSER,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter((path): path is string => Boolean(path))

const browser = candidates.find((path) => existsSync(path))

if (!browser) {
  if (existsSync(OUT)) {
    console.warn(`No Chrome or Edge found; keeping the existing ${OUT}.`)
    process.exit(0)
  }
  console.error('No Chrome or Edge found and public/cv.pdf does not exist. Set CV_BROWSER to a Chromium binary.')
  process.exit(1)
}

const work_dir = mkdtempSync(join(tmpdir(), 'cv-'))
const page = join(work_dir, 'cv.html')
const profile = join(work_dir, 'profile')
const pdf = join(work_dir, 'cv.pdf')
await Bun.write(page, html)
if (process.env.CV_HTML_OUT) await Bun.write(process.env.CV_HTML_OUT, html)

try {
  execFileSync(
    browser,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      '--no-pdf-header-footer',
      '--virtual-time-budget=4000',
      `--user-data-dir=${profile}`,
      `--print-to-pdf=${pdf}`,
      pathToFileURL(page).href,
    ],
    { stdio: 'pipe', timeout: 60_000 },
  )

  if (!existsSync(pdf)) throw new Error('the browser produced no PDF')
  const bytes = readFileSync(pdf)
  if (bytes.subarray(0, 5).toString() !== '%PDF-') throw new Error('the browser wrote something that is not a PDF')

  mkdirSync('public', { recursive: true })
  await Bun.write(OUT, bytes)
  console.log(`Wrote public/cv.pdf — ${(statSync(OUT).size / 1024).toFixed(1)} kB`)
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
