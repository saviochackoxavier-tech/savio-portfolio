import { snapshot } from './github'

/**
 * A deterministic layout for the skill universe: languages placed by rank,
 * connected when they appear in the same repository. Coordinates are in a
 * 100 x 100 space so the SVG can scale to any size.
 */

const repos = snapshot.repos

const totals = new Map<string, { bytes: number; repos: number }>()
for (const repo of repos) {
  for (const [name, bytes] of Object.entries(repo.languages)) {
    const row = totals.get(name) ?? { bytes: 0, repos: 0 }
    row.bytes += bytes
    row.repos += 1
    totals.set(name, row)
  }
}

const allBytes = [...totals.values()].reduce((sum, row) => sum + row.bytes, 0)

const pairs = new Map<string, number>()
for (const repo of repos) {
  const names = Object.keys(repo.languages).sort()
  for (let i = 0; i < names.length; i++) {
    for (let j = i + 1; j < names.length; j++) {
      const key = `${names[i]}|${names[j]}`
      pairs.set(key, (pairs.get(key) ?? 0) + 1)
    }
  }
}

export interface GraphNode {
  name: string
  x: number
  y: number
  radius: number
  share: number
  repos: number
  ring: 'core' | 'inner' | 'outer'
}

const ranked = [...totals.entries()]
  .map(([name, row]) => ({ name, ...row, share: row.bytes / allBytes }))
  .sort((a, b) => b.share - a.share)

const inner = ranked.slice(1, 4)
const outer = ranked.slice(4)

const place = (index: number, count: number, radius: number, start = -Math.PI / 2) => {
  const angle = start + (index / count) * Math.PI * 2
  return { x: 50 + Math.cos(angle) * radius, y: 50 + Math.sin(angle) * radius }
}

export const nodes: GraphNode[] = ranked.map((node, i) => {
  if (i === 0) return { ...node, x: 50, y: 50, radius: 9 + node.share * 10, ring: 'core' as const }
  if (i < 4) {
    const { x, y } = place(i - 1, inner.length, 24, -Math.PI / 2 + 0.5)
    return { ...node, x, y, radius: 4.5 + node.share * 12, ring: 'inner' as const }
  }
  const { x, y } = place(i - 4, outer.length, 41, -Math.PI / 2 + 0.35)
  return { ...node, x, y, radius: 3 + Math.sqrt(node.share) * 9, ring: 'outer' as const }
})

export interface GraphEdge {
  a: string
  b: string
  weight: number
}

export const edges: GraphEdge[] = [...pairs.entries()]
  .map(([key, weight]) => {
    const [a, b] = key.split('|')
    return { a, b, weight }
  })
  .filter((edge) => ['core', 'inner'].includes(nodes.find((n) => n.name === edge.a)?.ring ?? '') || edge.weight > 1)

export const maxWeight = edges.reduce((max, edge) => Math.max(max, edge.weight), 1)
