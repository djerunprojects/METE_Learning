import { describe, expect, it } from 'vitest'
import { branches, nodes } from '../content'
import { dailyRandom, isNewLearner, layerProgress, nextFactIndex, nextStep, pickForDay, weakestSkill } from './home'
import { applyCase, applyLesson, emptyProgress, parseProgress, sessionsToday, setDailyGoal } from './progress'
import { lessonOutcome } from './scoring'

const day = (s: string) => new Date(`${s}T12:00:00`)

describe('home: next step', () => {
  it('starts with the root skill', () => {
    const s = nextStep(emptyProgress())
    expect(s.kind === 'practice' && s.node.id).toBe('classes-of-materials')
  })

  it('prefers finishing the most recently practiced learned skill', () => {
    let p = applyLesson(emptyProgress(), 'classes-of-materials', lessonOutcome(9, 10, 0), [], day('2026-11-01'))
    p = applyLesson(p, 'atomic-bonding', lessonOutcome(9, 10, 0), [], day('2026-11-02'))
    const s = nextStep(p)
    expect(s.kind === 'practice' && s.node.id).toBe('atomic-bonding')
    expect(s.kind === 'practice' && s.reason).toBe('master')
  })

  it('moves on to a ready skill when the recent one is mastered', () => {
    const p = { ...emptyProgress(), ranks: { 'classes-of-materials': 2 as const } }
    const s = nextStep(p)
    expect(s.kind === 'practice' && s.reason).toBe('start')
  })
})

describe('home: weakest skill and layers', () => {
  it('finds the learned skill with the lowest proficiency', () => {
    const p = {
      ...emptyProgress(),
      ranks: { 'classes-of-materials': 1 as const, 'atomic-bonding': 1 as const },
      recent: { 'classes-of-materials': [true, true, true, true, true], 'atomic-bonding': [false, false, true, false, false] },
    }
    expect(weakestSkill(p)?.node.id).toBe('atomic-bonding')
  })

  it('needs at least five answers', () => {
    const p = { ...emptyProgress(), ranks: { 'classes-of-materials': 1 as const }, recent: { 'classes-of-materials': [false] } }
    expect(weakestSkill(p)).toBeNull()
  })

  it('counts skills per layer', () => {
    const p = { ...emptyProgress(), ranks: { 'classes-of-materials': 2 as const } }
    const l = layerProgress(p, branches)
    expect(l.root).toEqual({ total: 3, learned: 1, mastered: 1 })
    expect(Object.values(l).reduce((n, x) => n + x.total, 0)).toBe(nodes.length)
  })
})

describe('home: daily picks and facts', () => {
  it('picks the same item all day and avoids items when possible', () => {
    const items = ['a', 'b', 'c', 'd']
    expect(pickForDay(items, '2026-11-30', 'x')).toBe(pickForDay(items, '2026-11-30', 'x'))
    expect(pickForDay(items, '2026-11-30', 'x', (i) => i !== 'c')).toBe('c')
    expect(dailyRandom('2026-11-30', 'x')).toBeGreaterThanOrEqual(0)
  })

  it('never shows the same fact twice in a row', () => {
    for (let k = 0; k < 50; k++) expect(nextFactIndex(5, 2, () => 0.45)).not.toBe(2)
    expect(nextFactIndex(1, 0)).toBe(0)
  })
})

describe('progress: daily goal', () => {
  it('counts sessions per day and resets on a new day', () => {
    let p = applyLesson(emptyProgress(), 'classes-of-materials', lessonOutcome(5, 10, 0), [], day('2026-11-30'))
    p = applyCase(p, 'pump-shaft', day('2026-11-30')).progress
    expect(sessionsToday(p, day('2026-11-30'))).toBe(2)
    expect(sessionsToday(p, day('2026-12-01'))).toBe(0)
    p = applyLesson(p, 'classes-of-materials', lessonOutcome(5, 10, 0), [], day('2026-12-01'))
    expect(sessionsToday(p, day('2026-12-01'))).toBe(1)
  })

  it("keeps the goal and today's count through import", () => {
    const p = setDailyGoal(applyLesson(emptyProgress(), 'classes-of-materials', lessonOutcome(5, 10, 0), [], day('2026-11-30')), 5)
    const q = parseProgress(JSON.stringify(p))
    expect(q.dailyGoal).toBe(5)
    expect(q.daily).toEqual(p.daily)
    expect(parseProgress(JSON.stringify({ ...p, dailyGoal: 7 })).dailyGoal).toBe(3)
  })
})

describe('new learner', () => {
  it('is new until 3 lessons are done or a case study is finished', () => {
    const p = emptyProgress()
    expect(isNewLearner(p)).toBe(true)
    expect(isNewLearner({ ...p, stats: { ...p.stats, lessons: 2 } })).toBe(true)
    expect(isNewLearner({ ...p, stats: { ...p.stats, lessons: 3 } })).toBe(false)
    expect(isNewLearner({ ...p, cases: ['pump-shaft'] })).toBe(false)
  })
})
