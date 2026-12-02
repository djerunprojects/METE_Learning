// Merging progress from two devices (cloud sync). Pure and tested.
//
// A three-way merge: `local` (this device), `cloud` (the copy in the account) and `base` (what both agreed on at the
// last sync on this device, or null before the first sync). Rules:
// - Counters (XP, lessons, perfect lessons, …) add up what each side earned since the base, so nothing is lost.
//   Without a base we cannot tell what is shared, so the larger value wins (never double counting).
// - Per-skill session counts add up the same way.
// - Ranks and last-played times keep the higher / later value. Recent answers come from the side that played that
//   skill last.
// - Lists (read and bookmarked chapters, My courses, mistakes, solved cases, …) keep additions from both sides and
//   removals made on either side since the base.
// - Settings-like values (daily goal) take the side that changed it since the base.

import { MISTAKE_LIMIT, MOCK_HISTORY, parseProgress } from './progress'
import type { Progress, Stats } from './progress'

/** Adds what each side gained since `base`; without a base, the larger value. */
export function mergeCounter(local: number, cloud: number, base: number | undefined): number {
  if (base === undefined) return Math.max(local, cloud)
  return Math.max(local, cloud, local + cloud - base)
}

/**
 * Items present on either side, minus items that were in `base` and have been removed on either side.
 * Keeps local order, then cloud-only items in cloud order.
 */
export function mergeSet<T>(local: readonly T[], cloud: readonly T[], base: readonly T[] | undefined): T[] {
  const inBase = new Set(base ?? [])
  const inLocal = new Set(local)
  const inCloud = new Set(cloud)
  const removed = (x: T) => inBase.has(x) && (!inLocal.has(x) || !inCloud.has(x))
  const out: T[] = []
  const seen = new Set<T>()
  for (const x of [...local, ...cloud]) {
    if (seen.has(x) || removed(x)) continue
    seen.add(x)
    out.push(x)
  }
  return out
}

/** The value changed since the base on this side wins; otherwise the cloud's. */
function mergeScalar<T>(local: T, cloud: T, base: T | undefined): T {
  return base !== undefined && local !== base ? local : cloud
}

const later = (a: string | undefined, b: string | undefined) => (!a ? b : !b ? a : Date.parse(a) >= Date.parse(b) ? a : b)

/** Mock exam histories: every result from both sides (same timestamp = same exam), newest MOCK_HISTORY kept. */
function mergeMocks(local: Progress['mocks'], cloud: Progress['mocks']): Progress['mocks'] {
  const out: Progress['mocks'] = {}
  for (const id of new Set([...Object.keys(local), ...Object.keys(cloud)])) {
    const byDate = new Map([...(cloud[id] ?? []), ...(local[id] ?? [])].map((r) => [r.date, r]))
    out[id] = [...byDate.values()].sort((a, b) => Date.parse(a.date) - Date.parse(b.date)).slice(-MOCK_HISTORY)
  }
  return out
}

export function mergeProgress(local: Progress, cloud: Progress, base: Progress | null): Progress {
  const b = base ?? undefined

  const ranks: Progress['ranks'] = { ...cloud.ranks }
  for (const [id, r] of Object.entries(local.ranks)) ranks[id] = Math.max(r, ranks[id] ?? 0) as Progress['ranks'][string]

  const lastPlayed: Progress['lastPlayed'] = {}
  for (const id of new Set([...Object.keys(local.lastPlayed), ...Object.keys(cloud.lastPlayed)]))
    lastPlayed[id] = later(local.lastPlayed[id], cloud.lastPlayed[id])!

  const recent: Progress['recent'] = {}
  for (const id of new Set([...Object.keys(local.recent), ...Object.keys(cloud.recent)])) {
    const l = local.lastPlayed[id]
    const c = cloud.lastPlayed[id]
    const localNewer = !c || (!!l && Date.parse(l) >= Date.parse(c))
    recent[id] = (localNewer ? local.recent[id] : cloud.recent[id]) ?? local.recent[id] ?? cloud.recent[id] ?? []
  }

  const sessions: Progress['sessions'] = {}
  for (const id of new Set([...Object.keys(local.sessions), ...Object.keys(cloud.sessions)]))
    sessions[id] = mergeCounter(local.sessions[id] ?? 0, cloud.sessions[id] ?? 0, b ? (b.sessions[id] ?? 0) : undefined)

  const streak =
    local.streak.lastDay === cloud.streak.lastDay
      ? { lastDay: local.streak.lastDay, count: Math.max(local.streak.count, cloud.streak.count) }
      : (local.streak.lastDay ?? '') > (cloud.streak.lastDay ?? '')
        ? local.streak
        : cloud.streak

  const daily =
    local.daily.day === cloud.daily.day
      ? {
          day: local.daily.day,
          count: mergeCounter(local.daily.count, cloud.daily.count, b && b.daily.day === local.daily.day ? b.daily.count : undefined),
        }
      : (local.daily.day ?? '') > (cloud.daily.day ?? '')
        ? local.daily
        : cloud.daily

  const counter = (k: keyof Omit<Stats, 'tools' | 'bestStreak'>) => mergeCounter(local.stats[k], cloud.stats[k], b?.stats[k])
  const stats: Stats = {
    lessons: counter('lessons'),
    perfect: counter('perfect'),
    reviewsCleared: counter('reviewsCleared'),
    goalDays: counter('goalDays'),
    bestStreak: Math.max(local.stats.bestStreak, cloud.stats.bestStreak, local.streak.count, cloud.streak.count),
    tools: mergeSet(local.stats.tools, cloud.stats.tools, undefined),
  }

  const merged: Progress = {
    version: 1,
    xp: mergeCounter(local.xp, cloud.xp, b?.xp),
    ranks,
    recent,
    lastPlayed,
    sessions,
    activeDays: [...new Set([...local.activeDays, ...cloud.activeDays])].sort(),
    streak,
    mistakes: mergeSet(local.mistakes, cloud.mistakes, b?.mistakes).slice(-MISTAKE_LIMIT),
    library: {
      read: mergeSet(local.library.read, cloud.library.read, b?.library.read),
      bookmarks: mergeSet(local.library.bookmarks, cloud.library.bookmarks, b?.library.bookmarks),
    },
    cases: mergeSet(local.cases, cloud.cases, undefined),
    courses: mergeSet(local.courses, cloud.courses, b?.courses),
    mocks: mergeMocks(local.mocks, cloud.mocks),
    daily,
    dailyGoal: mergeScalar(local.dailyGoal, cloud.dailyGoal, b?.dailyGoal),
    stats,
    badgesSeen: mergeSet(local.badgesSeen, cloud.badgesSeen, undefined),
  }
  // Same checks as an imported backup.
  return parseProgress(JSON.stringify(merged))
}

/** JSON with object keys sorted, so equal data always gives the same text. */
export function stableJson(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stableJson).join(',')}]`
  if (v && typeof v === 'object')
    return `{${Object.keys(v)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${stableJson((v as Record<string, unknown>)[k])}`)
      .join(',')}}`
  return JSON.stringify(v)
}

/** True when two progress objects hold the same data. */
export function sameProgress(a: Progress, b: Progress): boolean {
  return stableJson(a) === stableJson(b)
}
