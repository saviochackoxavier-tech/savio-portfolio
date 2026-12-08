// One-off snapshot of the public GitHub profile into src/data/github.json.
// Run: node scripts/fetch-github.mjs   (Node 20+)
import { writeFileSync } from 'node:fs'

const LOGIN = 'saviochackoxavier-tech'
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || ''
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'savio-portfolio-build' }
if (token) headers.Authorization = `Bearer ${token}`

const get = async (path) => {
  const res = await fetch(`https://api.github.com${path}`, { headers })
  if (!res.ok) throw new Error(`${path} -> ${res.status} ${await res.text()}`)
  return res.json()
}

const user = await get(`/users/${LOGIN}`)
const reposRaw = []
for (let page = 1; page <= 3; page++) {
  const batch = await get(`/users/${LOGIN}/repos?per_page=100&page=${page}&sort=created&direction=asc`)
  reposRaw.push(...batch)
  if (batch.length < 100) break
}

const repos = []
for (const r of reposRaw) {
  const languages = await get(`/repos/${LOGIN}/${r.name}/languages`)
  repos.push({
    name: r.name,
    description: r.description,
    language: r.language,
    topics: r.topics ?? [],
    stars: r.stargazers_count,
    forks: r.forks_count,
    createdAt: r.created_at,
    pushedAt: r.pushed_at,
    homepage: r.homepage || '',
    fork: r.fork,
    archived: r.archived,
    sizeKb: r.size,
    languages,
  })
}

const totals = new Map()
for (const r of repos) {
  for (const [lang, bytes] of Object.entries(r.languages)) {
    const row = totals.get(lang) ?? { name: lang, bytes: 0, repos: 0 }
    row.bytes += bytes
    row.repos += 1
    totals.set(lang, row)
  }
}

const languages = [...totals.values()].sort((a, b) => b.bytes - a.bytes)
const snapshot = {
  fetchedAt: new Date().toISOString(),
  login: user.login,
  htmlUrl: user.html_url,
  publicRepos: user.public_repos,
  followers: user.followers,
  createdAt: user.created_at,
  repos,
  languages,
}

writeFileSync(new URL('../src/data/github.json', import.meta.url), JSON.stringify(snapshot, null, 2) + '\n')
console.log(`repos=${repos.length} languages=${languages.length} bytes=${languages.reduce((n, l) => n + l.bytes, 0)}`)
