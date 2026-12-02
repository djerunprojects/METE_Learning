import { nodes } from '../content'
import type { SkillNode } from '../content'
import { nodesWithQuestions } from './lesson'
import { proficiency } from './proficiency'
import type { Progress } from './progress'
import { nodeStatus } from './unlock'

// Pure helpers for the Home page: what to do next, weakest skill, layer progress and daily picks.

export type NextStep =
  | { kind: 'practice'; node: SkillNode; reason: 'master' | 'start' }
  | { kind: 'done' }

const withQuestions = nodesWithQuestions()

/**
 * The single best next step:
 * 1. the most recently practiced skill that is learned but not mastered (finish what you started),
 * 2. otherwise the first skill that is ready to learn, in tree order,
 * 3. otherwise any learned skill not yet mastered.
 */
export function nextStep(p: Progress): NextStep {
  const playable = nodes.filter((n) => withQuestions.has(n.id))
  const recent = playable
    .filter((n) => (p.ranks[n.id] ?? 0) === 1 && p.lastPlayed[n.id])
    .sort((a, b) => p.lastPlayed[b.id].localeCompare(p.lastPlayed[a.id]))[0]
  if (recent) return { kind: 'practice', node: recent, reason: 'master' }
  const ready = playable.find((n) => nodeStatus(n, p.ranks) === 'available')
  if (ready) return { kind: 'practice', node: ready, reason: 'start' }
  const learned = playable.find((n) => (p.ranks[n.id] ?? 0) === 1)
  if (learned) return { kind: 'practice', node: learned, reason: 'master' }
  return { kind: 'done' }
}

/** The learned skill with the lowest proficiency (needs at least 5 answers), or null. */
export function weakestSkill(p: Progress): { node: SkillNode; value: number } | null {
  let best: { node: SkillNode; value: number } | null = null
  for (const n of nodes) {
    const answers = p.recent[n.id] ?? []
    if ((p.ranks[n.id] ?? 0) < 1 || answers.length < 5) continue
    const value = proficiency(answers)
    if (value !== null && (!best || value < best.value)) best = { node: n, value }
  }
  return best
}

/** Skills learned and mastered in each layer of the tree. */
export function layerProgress(p: Progress, branches: { id: string; layer: string }[]) {
  const layerOf = new Map(branches.map((b) => [b.id, b.layer]))
  const out: Record<string, { total: number; learned: number; mastered: number }> = {}
  for (const n of nodes) {
    const layer = layerOf.get(n.branch)!
    const o = (out[layer] ??= { total: 0, learned: 0, mastered: 0 })
    o.total++
    const r = p.ranks[n.id] ?? 0
    if (r >= 1) o.learned++
    if (r >= 2) o.mastered++
  }
  return out
}

/** A stable pseudo-random number in [0, 1) for a day and a salt, so daily picks stay fixed all day. */
export function dailyRandom(day: string, salt: string): number {
  let h = 2166136261
  for (const c of `${day}|${salt}`) {
    h ^= c.charCodeAt(0)
    h = Math.imul(h, 16777619)
  }
  return ((h >>> 0) % 100000) / 100000
}

/** Picks one item for the day, preferring items not in `avoid` (e.g. already read). */
export function pickForDay<T>(items: readonly T[], day: string, salt: string, avoid: (item: T) => boolean = () => false): T {
  const fresh = items.filter((i) => !avoid(i))
  const pool = fresh.length ? fresh : items
  return pool[Math.floor(dailyRandom(day, salt) * pool.length)]
}

/** A random index different from `last` (when there is more than one item). */
export function nextFactIndex(count: number, last: number | null, rng: () => number = Math.random): number {
  if (count <= 1) return 0
  let i = Math.floor(rng() * count)
  if (i === last) i = (i + 1 + Math.floor(rng() * (count - 1))) % count
  return i
}

/** Lessons a learner finishes before Home shows more than the next step, the goal and a fact. */
export const NEW_LEARNER_LESSONS = 3

/** New learners see a calm Home (no progress, picks, badges or courses yet). */
export function isNewLearner(p: Progress): boolean {
  return p.stats.lessons < NEW_LEARNER_LESSONS && p.cases.length === 0
}
