import { describe, expect, it } from 'vitest'
import { emptyProgress } from './progress'
import type { Progress } from './progress'
import { mergeCounter, mergeProgress, mergeSet, sameProgress, stableJson } from './sync'

const p = (patch: Partial<Progress> = {}): Progress => ({ ...emptyProgress(), ...patch })

describe('merge helpers', () => {
  it('adds what both sides earned since the base', () => {
    expect(mergeCounter(130, 150, 100)).toBe(180)
    expect(mergeCounter(100, 100, 100)).toBe(100)
  })

  it('never double counts without a base', () => {
    expect(mergeCounter(130, 150, undefined)).toBe(150)
  })

  it('never goes below either side', () => {
    expect(mergeCounter(50, 120, 200)).toBe(120)
  })

  it('keeps additions from both sides and removals from either', () => {
    expect(mergeSet(['a', 'b', 'c'], ['a', 'c', 'd'], ['a', 'b', 'c'])).toEqual(['a', 'c', 'd'])
    expect(mergeSet(['a', 'x'], ['a', 'y'], undefined)).toEqual(['a', 'x', 'y'])
    // Removed on one side, kept on the other: removal wins.
    expect(mergeSet(['b'], ['a', 'b'], ['a', 'b'])).toEqual(['b'])
    // Re-added after removal elsewhere: an item absent from the base is an addition.
    expect(mergeSet(['n'], [], [])).toEqual(['n'])
  })

  it('compares progress regardless of key order', () => {
    expect(stableJson({ b: 1, a: [{ d: 2, c: 3 }] })).toBe('{"a":[{"c":3,"d":2}],"b":1}')
    expect(sameProgress(p({ ranks: { a: 1, b: 2 } as Progress['ranks'] }), p({ ranks: { b: 2, a: 1 } as Progress['ranks'] }))).toBe(true)
  })
})

describe('mergeProgress', () => {
  const base = p({
    xp: 100,
    ranks: { 'classes-of-materials': 1 },
    stats: { ...emptyProgress().stats, lessons: 4, perfect: 1 },
    library: { read: ['diffusion'], bookmarks: ['xrd'] },
    courses: ['mete303'],
    mistakes: ['com-001'],
  })

  it('adds XP and lesson counts earned on both devices', () => {
    const local = { ...base, xp: 130, stats: { ...base.stats, lessons: 5 } }
    const cloud = { ...base, xp: 160, stats: { ...base.stats, lessons: 6, perfect: 2 } }
    const m = mergeProgress(local, cloud, base)
    expect(m.xp).toBe(190)
    expect(m.stats.lessons).toBe(7)
    expect(m.stats.perfect).toBe(2)
  })

  it('keeps the higher rank of every skill', () => {
    const local = { ...base, ranks: { 'classes-of-materials': 2 as const, diffusion: 1 as const } }
    const cloud = { ...base, ranks: { 'classes-of-materials': 1 as const, 'atomic-bonding': 1 as const } }
    expect(mergeProgress(local, cloud, base).ranks).toEqual({ 'classes-of-materials': 2, diffusion: 1, 'atomic-bonding': 1 })
  })

  it('takes recent answers from the side that played the skill last', () => {
    const local = { ...base, recent: { diffusion: [true, true] }, lastPlayed: { diffusion: '2026-12-01T10:00:00.000Z' } }
    const cloud = { ...base, recent: { diffusion: [false] }, lastPlayed: { diffusion: '2026-12-02T10:00:00.000Z' } }
    const m = mergeProgress(local, cloud, base)
    expect(m.recent.diffusion).toEqual([false])
    expect(m.lastPlayed.diffusion).toBe('2026-12-02T10:00:00.000Z')
  })

  it('combines lists and respects removals', () => {
    const local = { ...base, library: { read: ['diffusion', 'xrd'], bookmarks: [] }, courses: ['mete303', 'mete472'] }
    const cloud = { ...base, library: { read: ['diffusion', 'microscopy'], bookmarks: ['xrd'] }, courses: [] }
    const m = mergeProgress(local, cloud, base)
    expect(m.library.read).toEqual(['diffusion', 'xrd', 'microscopy'])
    expect(m.library.bookmarks).toEqual([])
    expect(m.courses).toEqual(['mete472'])
  })

  it('clears a mistake answered right on one device and keeps new ones from both', () => {
    const local = { ...base, mistakes: ['com-002'] }
    const cloud = { ...base, mistakes: ['com-001', 'com-003'] }
    expect(mergeProgress(local, cloud, base).mistakes).toEqual(['com-002', 'com-003'])
  })

  it('takes the daily goal from the side that changed it', () => {
    expect(mergeProgress({ ...base, dailyGoal: 5 }, base, base).dailyGoal).toBe(5)
    expect(mergeProgress(base, { ...base, dailyGoal: 1 }, base).dailyGoal).toBe(1)
  })

  it('keeps the newer streak and the best streak', () => {
    const local = { ...base, streak: { count: 3, lastDay: '2026-12-01' } }
    const cloud = { ...base, streak: { count: 1, lastDay: '2026-12-02' }, stats: { ...base.stats, bestStreak: 2 } }
    const m = mergeProgress(local, cloud, base)
    expect(m.streak).toEqual({ count: 1, lastDay: '2026-12-02' })
    expect(m.stats.bestStreak).toBe(3)
  })

  it('adds today’s sessions from both devices', () => {
    const b2 = { ...base, daily: { day: '2026-12-01', count: 1 } }
    const m = mergeProgress({ ...b2, daily: { day: '2026-12-01', count: 2 } }, { ...b2, daily: { day: '2026-12-01', count: 3 } }, b2)
    expect(m.daily).toEqual({ day: '2026-12-01', count: 4 })
  })

  it('merges two devices that never synced without losing or doubling anything', () => {
    const local = p({ xp: 50, ranks: { diffusion: 1 }, library: { read: ['xrd'], bookmarks: [] }, courses: ['mete201'] })
    const cloud = p({ xp: 80, ranks: { 'atomic-bonding': 2 }, library: { read: ['microscopy'], bookmarks: ['xrd'] } })
    const m = mergeProgress(local, cloud, null)
    expect(m.xp).toBe(80)
    expect(m.ranks).toEqual({ diffusion: 1, 'atomic-bonding': 2 })
    expect(m.library).toEqual({ read: ['xrd', 'microscopy'], bookmarks: ['xrd'] })
    expect(m.courses).toEqual(['mete201'])
  })

  it('is stable: merging a merge with the same cloud changes nothing', () => {
    const local = { ...base, xp: 130 }
    const cloud = { ...base, xp: 160 }
    const m = mergeProgress(local, cloud, base)
    expect(sameProgress(mergeProgress(m, m, m), m)).toBe(true)
  })

  it('drops unknown skills and courses like an imported backup', () => {
    const cloud = p({ ranks: { 'not-a-skill': 2 } as Progress['ranks'], courses: ['mete999'] })
    const m = mergeProgress(p(), cloud, null)
    expect(m.ranks).toEqual({})
    expect(m.courses).toEqual([])
  })

  it('combines mock exam histories from both devices', () => {
    const r = (h: number, c: number) => ({ date: `2026-12-01T${String(h).padStart(2, '0')}:00:00.000Z`, correct: c, total: 20 })
    const local = { ...base, mocks: { mete303: [r(9, 10), r(11, 15)] } }
    const cloud = { ...base, mocks: { mete303: [r(9, 10), r(10, 12)], mete201: [r(8, 19)] } }
    const m = mergeProgress(local, cloud, base)
    expect(m.mocks.mete303.map((x) => x.correct)).toEqual([10, 12, 15])
    expect(m.mocks.mete201.length).toBe(1)
  })
})
