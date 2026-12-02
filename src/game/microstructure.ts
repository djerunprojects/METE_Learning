// "Your microstructure" on Home: one grain per skill, laid out like a micrograph, with effects that grow as the
// learner keeps studying a skill. Pure and tested; the drawing lives in `ui/Specimen.tsx`.
//
// Layout: Foundations in the centre, the core branches in the first ring, the disciplines in the second and the
// application branches at the rim. Each branch takes an angular sector of its ring in proportion to its skills.

import { branches, nodes } from '../content'
import type { SkillNode } from '../content'
import { dayKey } from './progress'
import type { Progress } from './progress'
import { nodeStatus } from './unlock'
import type { NodeStatus } from './unlock'

export type MilestoneKey = 'etched' | 'twins' | 'facets' | 'gold' | 'glint'

export interface Milestone {
  key: MilestoneKey
  name: string
  /** What earns it, in words. */
  need: string
  /** Sessions on the skill needed (gold needs the Mastered rank instead). */
  sessions?: number
}

/** The milestones a grain passes through, in order. */
export const MILESTONES: Milestone[] = [
  { key: 'etched', name: 'Etched', need: 'Learn the skill' },
  { key: 'twins', name: 'Annealing twins', need: '3 sessions', sessions: 3 },
  { key: 'facets', name: 'Facets', need: '5 sessions', sessions: 5 },
  { key: 'gold', name: 'Gold boundary', need: 'Mastered' },
  { key: 'glint', name: 'Bragg glint', need: '10 sessions', sessions: 10 },
]

export interface GrainInfo {
  node: SkillNode
  status: NodeStatus
  sessions: number
  /** Played today. */
  today: boolean
  reached: Record<MilestoneKey, boolean>
  /** The next milestone and how many more sessions it needs (null = needs the Mastered rank, or learning it). */
  next: { milestone: Milestone; left: number | null } | null
}

export function grainInfo(p: Progress, node: SkillNode, now: Date = new Date()): GrainInfo {
  const status = nodeStatus(node, p.ranks)
  const etched = status === 'learned' || status === 'mastered'
  const sessions = p.sessions[node.id] ?? 0
  const reached: Record<MilestoneKey, boolean> = {
    etched,
    twins: etched && sessions >= 3,
    facets: etched && sessions >= 5,
    gold: status === 'mastered',
    glint: etched && sessions >= 10,
  }
  const nextMs = MILESTONES.find((m) => !reached[m.key])
  const next = nextMs
    ? {
        milestone: nextMs,
        left: nextMs.sessions ? Math.max(1, nextMs.sessions - sessions) : null,
      }
    : null
  const played = p.lastPlayed[node.id]
  return {
    node,
    status,
    sessions,
    today: !!played && dayKey(new Date(played)) === dayKey(now),
    reached,
    next,
  }
}

/** Number of milestones a grain has reached (0–5). */
export const milestoneCount = (g: GrainInfo) => MILESTONES.filter((m) => g.reached[m.key]).length

export interface SpecimenCounts {
  etched: number
  twins: number
  facets: number
  gold: number
  glint: number
  total: number
}

export function specimenCounts(p: Progress): SpecimenCounts {
  const c: SpecimenCounts = {
    etched: 0,
    twins: 0,
    facets: 0,
    gold: 0,
    glint: 0,
    total: nodes.length,
  }
  for (const n of nodes) {
    const g = grainInfo(p, n)
    for (const m of MILESTONES) if (g.reached[m.key]) c[m.key]++
  }
  return c
}

/** The learned skill closest to its next session milestone (ties go to the skill played most recently). */
export function closestMilestone(p: Progress, now: Date = new Date()): GrainInfo | null {
  let best: GrainInfo | null = null
  for (const n of nodes) {
    const g = grainInfo(p, n, now)
    if (!g.reached.etched || !g.next || g.next.left === null) continue
    if (
      !best ||
      g.next.left < best.next!.left! ||
      (g.next.left === best.next!.left! && (p.lastPlayed[n.id] ?? '') > (p.lastPlayed[best.node.id] ?? ''))
    )
      best = g
  }
  return best
}

// ---------------------------------------------------------------------------
// Geometry
// ---------------------------------------------------------------------------

/** Seeded random numbers (mulberry32), so the specimen looks the same on every device. */
export function seededRandom(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export type Point = [number, number]

export interface Grain {
  id: string
  title: string
  branch: string
  /** 0 = Foundations, 1 = core, 2 = discipline, 3 = application. */
  layer: number
  /** Position in its branch (1-based) and the branch size. */
  tier: number
  of: number
  /** Seed point and cell polygon in a unit circle centred on (0, 0). */
  seed: Point
  poly: Point[]
  centre: Point
  /** Distance from the centre point to the nearest and farthest corner. */
  inner: number
  outer: number
  /** Grain orientation (radians) and a stable random number for small variations. */
  angle: number
  salt: number
}

const LAYERS = ['root', 'core', 'discipline', 'application']
const RINGS: [number, number][] = [
  [0, 0.17],
  [0.17, 0.48],
  [0.48, 0.76],
  [0.76, 0.985],
]

/** Keeps the part of a polygon on the near side of the bisector between a and b. */
function clipToward(poly: Point[], a: Point, b: Point): Point[] {
  const px = (a[0] + b[0]) / 2
  const py = (a[1] + b[1]) / 2
  const nx = b[0] - a[0]
  const ny = b[1] - a[1]
  const out: Point[] = []
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i]
    const q = poly[(i + 1) % poly.length]
    const dp = (p[0] - px) * nx + (p[1] - py) * ny
    const dq = (q[0] - px) * nx + (q[1] - py) * ny
    if (dp <= 0) out.push(p)
    if (dp <= 0 !== dq <= 0) {
      const t = dp / (dp - dq)
      out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t])
    }
  }
  return out
}

/** One grain per skill: seeds placed by layer and branch, cells cut as a Voronoi diagram inside the unit circle. */
export function buildSpecimen(): Grain[] {
  const rnd = seededRandom(7)
  const seeds: Omit<Grain, 'poly' | 'centre' | 'inner' | 'outer'>[] = []
  LAYERS.forEach((layerName, layer) => {
    const layerBranches = branches.filter((b) => b.layer === layerName)
    const total = nodes.filter((n) => layerBranches.some((b) => b.id === n.branch)).length
    let start = layer * 0.7 - Math.PI / 2
    for (const b of layerBranches) {
      const list = nodes.filter((n) => n.branch === b.id)
      const span = (list.length / total) * Math.PI * 2
      list.forEach((n, i) => {
        const [r0, r1] = RINGS[layer]
        const r = layer === 0 ? 0.09 : r0 + ((r1 - r0) * ((i % 2) + 0.5)) / 2 + (rnd() - 0.5) * 0.04
        const a = start + span * ((i + 0.5) / list.length) + ((rnd() - 0.5) * span) / list.length / 2
        seeds.push({
          id: n.id,
          title: n.title,
          branch: b.id,
          layer,
          tier: i + 1,
          of: list.length,
          seed: [r * Math.cos(a), r * Math.sin(a)],
          angle: rnd() * Math.PI,
          salt: Math.floor(rnd() * 1000),
        })
      })
      start += span
    }
  })
  const circle: Point[] = Array.from({ length: 96 }, (_, i) => [Math.cos((i / 96) * Math.PI * 2), Math.sin((i / 96) * Math.PI * 2)])
  return seeds.map((s) => {
    let poly = circle
    for (const o of seeds) if (o !== s) poly = clipToward(poly, s.seed, o.seed)
    const centre: Point = [poly.reduce((t, p) => t + p[0], 0) / poly.length, poly.reduce((t, p) => t + p[1], 0) / poly.length]
    const d = poly.map((p) => Math.hypot(p[0] - centre[0], p[1] - centre[1]))
    return { ...s, poly, centre, inner: Math.min(...d), outer: Math.max(...d) }
  })
}

/** The grain whose seed is nearest to a point in the unit circle (that is the cell the point lies in), or -1 outside. */
export function grainAt(grains: Grain[], x: number, y: number): number {
  if (Math.hypot(x, y) > 1) return -1
  let best = -1
  let bd = Infinity
  grains.forEach((g, i) => {
    const d = (g.seed[0] - x) ** 2 + (g.seed[1] - y) ** 2
    if (d < bd) {
      bd = d
      best = i
    }
  })
  return best
}

/** The nearest grain in a direction from grain `from` (for arrow-key navigation), or `from` if there is none. */
export function grainToward(grains: Grain[], from: number, dx: number, dy: number): number {
  const s = grains[from].centre
  let best = from
  let bd = Infinity
  grains.forEach((g, i) => {
    const ox = g.centre[0] - s[0]
    const oy = g.centre[1] - s[1]
    const along = ox * dx + oy * dy
    if (along <= 0.01) return
    const d = along + Math.abs(ox * dy - oy * dx) * 2.5
    if (d < bd) {
      bd = d
      best = i
    }
  })
  return best
}
