// Fails when the client bundle outgrows its budget, so a heavy import cannot
// land without someone noticing. Runs after the build in CI, and locally with:
//   bun scripts/bundle-budget.ts
import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const ASSETS = 'dist/client/assets'

// The entry chunk is what every visitor downloads before anything renders; the
// total is the whole client JS surface, lazy chunks included.
const ENTRY_BUDGET_KB = 560
const TOTAL_BUDGET_KB = 720

const files = readdirSync(ASSETS).filter((name) => name.endsWith('.js'))
const sizes = files
  .map((name) => ({ name, kb: statSync(join(ASSETS, name)).size / 1000 }))
  .sort((a, b) => b.kb - a.kb)

const entry = sizes.find((file) => /^index-.*\.js$/.test(file.name))
const total = sizes.reduce((sum, file) => sum + file.kb, 0)

if (!entry) {
  console.error(`No entry chunk (index-*.js) in ${ASSETS} — did the build run?`)
  process.exit(1)
}

for (const file of sizes) {
  console.log(`${file.kb.toFixed(2).padStart(9)} kB  ${file.name}`)
}

const over = (label: string, value: number, budget: number) => {
  const pass = value <= budget
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${label}: ${value.toFixed(2)} kB of ${budget} kB`)
  return pass
}

const entryOk = over('entry chunk', entry.kb, ENTRY_BUDGET_KB)
const totalOk = over('total client JS', total, TOTAL_BUDGET_KB)

console.log(entryOk && totalOk ? '\nBundle within budget.' : '\nBundle over budget.')
process.exit(entryOk && totalOk ? 0 : 1)
