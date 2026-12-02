import { describe, expect, it } from 'vitest'
import { nodes, PLAYABLE_NODES } from '../content'
import { questions } from '../content/bank'
import { courseById, courses } from '../content/courses'
import { findCapsTokens, glossary } from '../content/glossary'
import { buildExam, buildMock, courseProgress, EXAM_LENGTH, examWeight, nextCourseSkill } from './courses'
import { applyMock, emptyProgress, MOCK_HISTORY, parseProgress, toggleCourse } from './progress'
import { parseHash, toHash } from './route'

/** Deterministic random numbers for repeatable tests. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

describe('course data', () => {
  const nodeIds = new Set(nodes.map((n) => n.id))
  const playable = new Set(PLAYABLE_NODES)

  it('has the 20 must courses and 27 electives with unique ids and codes', () => {
    expect(courses.filter((c) => c.kind === 'must').length).toBe(20)
    expect(courses.filter((c) => c.kind === 'elective').length).toBe(27)
    expect(new Set(courses.map((c) => c.id)).size).toBe(courses.length)
    for (const c of courses) {
      expect(c.id, c.code).toMatch(/^mete\d{3}$/)
      expect(c.code, c.id).toBe(`METE ${c.id.slice(4)}`)
      expect(parseHash(toHash({ page: 'course', id: c.id }))).toEqual({ page: 'course', id: c.id })
    }
  })

  it('places must courses in semesters 2–8 and years that match', () => {
    for (const c of courses.filter((x) => x.kind === 'must')) {
      expect(c.semester, c.id).toBeGreaterThanOrEqual(2)
      expect(c.semester, c.id).toBeLessThanOrEqual(8)
      expect(c.year, c.id).toBe(Math.ceil(c.semester! / 2))
    }
  })

  it('links every course to 2–9 existing, playable skills without repeats', () => {
    for (const c of courses) {
      expect(c.skills.length, c.id).toBeGreaterThanOrEqual(2)
      expect(c.skills.length, c.id).toBeLessThanOrEqual(9)
      expect(new Set(c.skills).size, c.id).toBe(c.skills.length)
      for (const s of c.skills) {
        expect(nodeIds, `${c.id}: ${s}`).toContain(s)
        expect(playable, `${c.id}: ${s}`).toContain(s)
      }
    }
  })

  it('defines every acronym in course names and summaries', () => {
    const missing = new Set(courses.flatMap((c) => [c.name, c.summary]).flatMap(findCapsTokens).filter((t) => !(t in glossary) && t !== 'METE' && !/^[IVX]+$/.test(t)))
    expect([...missing]).toEqual([])
  })
})

describe('course progress', () => {
  const c = courseById.get('mete303')!

  it('counts learned and mastered skills', () => {
    const ranks = { [c.skills[0]]: 2 as const, [c.skills[1]]: 1 as const }
    expect(courseProgress(c, ranks)).toEqual({ total: c.skills.length, learned: 2, mastered: 1 })
  })

  it('suggests the first unlearned skill, then the first unmastered one', () => {
    expect(nextCourseSkill(c, {})).toEqual({ nodeId: c.skills[0], reason: 'start' })
    const learned = Object.fromEntries(c.skills.map((id) => [id, 1 as const]))
    expect(nextCourseSkill(c, { ...learned, [c.skills[0]]: 2 })).toEqual({ nodeId: c.skills[1], reason: 'master' })
    const mastered = Object.fromEntries(c.skills.map((id) => [id, 2 as const]))
    expect(nextCourseSkill(c, mastered)).toBeNull()
  })
})

describe('exam practice', () => {
  const c = courseById.get('mete303')!

  it('gives weaker and untried skills more weight', () => {
    expect(examWeight(undefined)).toBe(2)
    expect(examWeight([true, true, true])).toBe(1)
    expect(examWeight([false, false])).toBe(3)
  })

  it(`picks ${EXAM_LENGTH} unique questions covering every skill of the course`, () => {
    const exam = buildExam(questions, c, {}, seeded(1))
    expect(exam.length).toBe(EXAM_LENGTH)
    expect(new Set(exam.map((q) => q.id)).size).toBe(EXAM_LENGTH)
    expect(new Set(exam.map((q) => q.nodeId))).toEqual(new Set(c.skills))
  })

  it('asks more about a weak skill than a strong one', () => {
    const [weak, strong] = c.skills
    const recent = { [weak]: Array(20).fill(false), [strong]: Array(20).fill(true) }
    let weakCount = 0
    let strongCount = 0
    for (let seed = 1; seed <= 300; seed++) {
      const exam = buildExam(questions, c, recent, seeded(seed))
      weakCount += exam.filter((q) => q.nodeId === weak).length
      strongCount += exam.filter((q) => q.nodeId === strong).length
    }
    // 300 exams so the check does not depend on the luck of a few shuffles (the ratio is about 1.8).
    expect(weakCount).toBeGreaterThan(strongCount * 1.5)
  })

  it('works for every course', () => {
    for (const course of courses) {
      const exam = buildExam(questions, course, {}, seeded(7))
      expect(exam.length, course.id).toBe(EXAM_LENGTH)
      expect(exam.every((q) => course.skills.includes(q.nodeId)), course.id).toBe(true)
    }
  })
})

describe('my courses', () => {
  it('adds and removes courses, ignoring unknown ids', () => {
    let p = toggleCourse(emptyProgress(), 'mete303')
    p = toggleCourse(p, 'mete472')
    expect(p.courses).toEqual(['mete303', 'mete472'])
    expect(toggleCourse(p, 'mete999')).toBe(p)
    expect(toggleCourse(p, 'mete303').courses).toEqual(['mete472'])
  })

  it('survives export and import, dropping unknown or repeated ids', () => {
    const json = JSON.stringify({ ...emptyProgress(), courses: ['mete303', 'mete303', 'mete999', 5, 'mete201'] })
    expect(parseProgress(json).courses).toEqual(['mete303', 'mete201'])
    const { courses: _omit, ...old } = emptyProgress()
    expect(parseProgress(JSON.stringify(old)).courses).toEqual([])
  })
})

describe('mock exam', () => {
  it('spreads questions evenly over the course skills', () => {
    const c = courseById.get('mete303')!
    const exam = buildMock(questions, c, 30, seeded(3))
    expect(exam.length).toBe(30)
    expect(new Set(exam.map((q) => q.id)).size).toBe(30)
    const counts = c.skills.map((id) => exam.filter((q) => q.nodeId === id).length)
    expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1)
  })

  it('can build the largest mock exam for every course', () => {
    for (const course of courses) expect(buildMock(questions, course, 40, seeded(5)).length, course.id).toBe(40)
  })

  it('records the score history, keeping the latest ten per course', () => {
    let p = emptyProgress()
    const rec = (ok: boolean) => ({ questionId: 'com-001', nodeId: 'classes-of-materials', correct: ok })
    for (let i = 0; i < 12; i++) p = applyMock(p, 'mete303', [rec(true), rec(i % 2 === 0)], 10, new Date(2026, 11, 1, 10, i))
    expect(p.mocks.mete303.length).toBe(MOCK_HISTORY)
    expect(p.mocks.mete303.at(-1)).toMatchObject({ correct: 1, total: 2 })
    expect(p.ranks).toEqual({})
    expect(p.xp).toBe(120)
  })

  it('keeps valid mock results on import and drops bad ones', () => {
    const json = JSON.stringify({
      ...emptyProgress(),
      mocks: {
        mete303: [
          { date: '2026-12-01T10:00:00.000Z', correct: 18, total: 20 },
          { date: 'nope', correct: 1, total: 2 },
          { date: '2026-12-01T11:00:00.000Z', correct: 5, total: 4 },
        ],
        mete999: [{ date: '2026-12-01T10:00:00.000Z', correct: 1, total: 2 }],
      },
    })
    expect(parseProgress(json).mocks).toEqual({ mete303: [{ date: '2026-12-01T10:00:00.000Z', correct: 18, total: 20 }] })
  })
})
