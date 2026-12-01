import type { Question, Rank } from '../content'
import type { Course } from '../content/courses'
import { shuffle } from './lesson'
import { proficiency } from './proficiency'

/** How many of a course's skills are learned and mastered. */
export function courseProgress(course: Course, ranks: Record<string, Rank>) {
  const r = course.skills.map((id) => ranks[id] ?? 0)
  return { total: r.length, learned: r.filter((x) => x >= 1).length, mastered: r.filter((x) => x >= 2).length }
}

/** The next skill to study in a course: the first not yet learned, then the first not yet mastered. */
export function nextCourseSkill(course: Course, ranks: Record<string, Rank>): { nodeId: string; reason: 'start' | 'master' } | null {
  const notLearned = course.skills.find((id) => (ranks[id] ?? 0) < 1)
  if (notLearned) return { nodeId: notLearned, reason: 'start' }
  const notMastered = course.skills.find((id) => (ranks[id] ?? 0) < 2)
  return notMastered ? { nodeId: notMastered, reason: 'master' } : null
}

export const EXAM_LENGTH = 15

/**
 * Weight of a skill in exam practice: weak or untried skills come up more often.
 * Untried: 2. Otherwise 1 + 2 × (1 − proficiency), so from 1 (all right) to 3 (all wrong).
 */
export function examWeight(recent: readonly boolean[] | undefined): number {
  const p = proficiency(recent ?? [])
  return p === null ? 2 : 1 + 2 * (1 - p)
}

/**
 * Exam practice for a course: EXAM_LENGTH questions from all its skills, every skill at least once
 * (while there is room), the rest shared out by weight so weaker skills get more questions.
 */
export function buildExam(
  questions: readonly Question[],
  course: Course,
  recent: Record<string, boolean[]>,
  rng: () => number = Math.random,
): Question[] {
  const pools = new Map<string, Question[]>()
  for (const id of course.skills) {
    const pool = shuffle(
      questions.filter((q) => q.nodeId === id),
      rng,
    )
    if (pool.length) pools.set(id, pool)
  }
  const picked: Question[] = []
  const take = (id: string) => {
    const q = pools.get(id)?.pop()
    if (q) picked.push(q)
  }
  // One from every skill first (in random order, in case there are more skills than questions).
  for (const id of shuffle([...pools.keys()], rng).slice(0, EXAM_LENGTH)) take(id)
  // The rest by weight.
  while (picked.length < EXAM_LENGTH) {
    const left = [...pools.entries()].filter(([, pool]) => pool.length > 0)
    if (!left.length) break
    const weights = left.map(([id]) => examWeight(recent[id]))
    let x = rng() * weights.reduce((a, b) => a + b, 0)
    let i = 0
    while (i < left.length - 1 && x >= weights[i]) x -= weights[i++]
    take(left[i][0])
  }
  return shuffle(picked, rng)
}

export const MOCK_SIZES = [20, 30, 40] as const

/**
 * A mock exam: `size` questions spread evenly over the course's skills (round-robin from each skill's shuffled
 * questions), then shuffled. Unlike exam practice it is not weighted: it should look like the real course.
 */
export function buildMock(questions: readonly Question[], course: Course, size: number, rng: () => number = Math.random): Question[] {
  const pools = course.skills
    .map((id) =>
      shuffle(
        questions.filter((q) => q.nodeId === id),
        rng,
      ),
    )
    .filter((p) => p.length)
  const picked: Question[] = []
  let progress = true
  while (picked.length < size && progress) {
    progress = false
    for (const pool of shuffle(pools, rng)) {
      if (picked.length >= size) break
      const q = pool.pop()
      if (q) {
        picked.push(q)
        progress = true
      }
    }
  }
  return shuffle(picked, rng)
}
