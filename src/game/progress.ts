import { MAX_RANK, nodes } from '../content'
import type { Rank } from '../content'
import type { LessonOutcome } from './scoring'
import { courseById } from '../content/courses'

/** Everything the app remembers about the learner. Saved in the browser. */
export interface Progress {
  version: 1
  xp: number
  ranks: Record<string, Rank>
  /** Latest answers per node (true = correct), newest last. Feeds proficiency. */
  recent: Record<string, boolean[]>
  /** ISO timestamp of the last lesson per node. */
  lastPlayed: Record<string, string>
  /** Finished sessions (lessons, reviews, exams) that included each node. Grows the node's grain on Home. */
  sessions: Record<string, number>
  /** Days with at least one finished session, oldest first (the last ACTIVE_DAYS). */
  activeDays: string[]
  streak: { count: number; lastDay: string | null }
  /** Ids of questions answered wrong and not yet answered right since, oldest first. */
  mistakes: string[]
  /** Library chapter ids the learner has marked as read, and bookmarked chapters (newest last). */
  library: { read: string[]; bookmarks: string[] }
  /** Ids of case studies finished at least once. */
  cases: string[]
  /** Course ids the learner marked as "My courses" (shown on Home), in the order added. */
  courses: string[]
  /** Mock exam scores per course id, oldest first (at most MOCK_HISTORY each). */
  mocks: Record<string, MockResult[]>
  /** Practice sessions (lessons, reviews, first-time cases) finished on `day`. */
  daily: { day: string | null; count: number }
  /** Sessions per day the learner aims for. */
  dailyGoal: DailyGoal
  /** Counters for achievements. */
  stats: Stats
  /** Achievement ids already announced (so each badge pops up once). */
  badgesSeen: string[]
}

export interface MockResult {
  /** ISO timestamp when the exam was submitted. */
  date: string
  correct: number
  total: number
}

export const MOCK_HISTORY = 10

export interface Stats {
  /** Skill lessons finished. */
  lessons: number
  /** Lessons with every answer right. */
  perfect: number
  /** Mistake reviews that emptied the mistake list. */
  reviewsCleared: number
  /** Days on which the daily goal was reached. */
  goalDays: number
  /** Longest streak ever, in days. */
  bestStreak: number
  /** Interactive tools opened at least once. */
  tools: string[]
}

export const TOOL_IDS = ['compare', 'chart', 'phase', 'ttt', 'stress', 'cell', 'diffusion', 'composite', 'ellingham', 'jominy', 'xrd', 'fatigue', 'bone'] as const
export type ToolId = (typeof TOOL_IDS)[number]

export type DailyGoal = 1 | 3 | 5
export const DAILY_GOALS: DailyGoal[] = [1, 3, 5]

/** One answered question. */
export interface AnswerRecord {
  questionId: string
  nodeId: string
  correct: boolean
}

export const RECENT_LIMIT = 20
export const STORAGE_KEY = 'mete-learning-progress'

export const emptyProgress = (): Progress => ({
  version: 1,
  xp: 0,
  ranks: {},
  recent: {},
  lastPlayed: {},
  sessions: {},
  activeDays: [],
  streak: { count: 0, lastDay: null },
  mistakes: [],
  library: { read: [], bookmarks: [] },
  cases: [],
  courses: [],
  mocks: {},
  daily: { day: null, count: 0 },
  dailyGoal: 3,
  stats: { lessons: 0, perfect: 0, reviewsCleared: 0, goalDays: 0, bestStreak: 0, tools: [] },
  badgesSeen: [],
})

export const MISTAKE_LIMIT = 200
export const ACTIVE_DAYS = 14

/** Local calendar day, e.g. "2026-11-27". */
export function dayKey(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function previousDay(d: Date): string {
  const y = new Date(d)
  y.setDate(y.getDate() - 1)
  return dayKey(y)
}

/** The streak as it stands today: it drops to 0 once a whole day is missed. */
export function currentStreak(p: Progress, now: Date = new Date()): number {
  const { count, lastDay } = p.streak
  return lastDay === dayKey(now) || lastDay === previousDay(now) ? count : 0
}

/** Adds one finished session to today's count (resetting it on a new day). */
function bumpDaily(p: Progress, now: Date): Progress['daily'] {
  const today = dayKey(now)
  return { day: today, count: p.daily.day === today ? p.daily.count + 1 : 1 }
}

/** Sessions finished today. */
export function sessionsToday(p: Progress, now: Date = new Date()): number {
  return p.daily.day === dayKey(now) ? p.daily.count : 0
}

export function setDailyGoal(p: Progress, goal: DailyGoal): Progress {
  return { ...p, dailyGoal: goal }
}

/**
 * Bookkeeping shared by every finished session: streak, today's count, best streak and goal days.
 * `extra` adds to the lesson counters.
 */
function finishSession(p: Progress, now: Date, extra: Partial<Pick<Stats, 'lessons' | 'perfect' | 'reviewsCleared'>> = {}) {
  const streak = bumpStreak(p, now)
  const daily = bumpDaily(p, now)
  const reachedGoal = daily.count === p.dailyGoal
  const s = p.stats
  const today = dayKey(now)
  return {
    streak,
    daily,
    activeDays: p.activeDays.includes(today) ? p.activeDays : [...p.activeDays, today].slice(-ACTIVE_DAYS),
    stats: {
      ...s,
      lessons: s.lessons + (extra.lessons ?? 0),
      perfect: s.perfect + (extra.perfect ?? 0),
      reviewsCleared: s.reviewsCleared + (extra.reviewsCleared ?? 0),
      goalDays: s.goalDays + (reachedGoal ? 1 : 0),
      bestStreak: Math.max(s.bestStreak, streak.count),
    },
  }
}

/** Remembers that an interactive tool was used (for achievements). */
export function recordToolUse(p: Progress, tool: ToolId): Progress {
  if (p.stats.tools.includes(tool)) return p
  return { ...p, stats: { ...p.stats, tools: [...p.stats.tools, tool] } }
}

/** Drops mistake ids that no longer exist in the question bank (called once the bank has loaded). */
export function pruneMistakes(p: Progress, questionIds: Set<string>): Progress {
  const kept = p.mistakes.filter((id) => questionIds.has(id))
  return kept.length === p.mistakes.length ? p : { ...p, mistakes: kept }
}

/** Marks achievements as announced. */
export function markBadgesSeen(p: Progress, ids: string[]): Progress {
  const fresh = ids.filter((id) => !p.badgesSeen.includes(id))
  return fresh.length ? { ...p, badgesSeen: [...p.badgesSeen, ...fresh] } : p
}

function bumpStreak(p: Progress, now: Date): Progress['streak'] {
  const today = dayKey(now)
  if (p.streak.lastDay === today) return p.streak
  return { count: p.streak.lastDay === previousDay(now) ? p.streak.count + 1 : 1, lastDay: today }
}

/** Wrong answers are added to the mistake list; right answers remove them. */
export function updateMistakes(mistakes: string[], answers: AnswerRecord[]): string[] {
  let list = [...mistakes]
  for (const a of answers) {
    list = list.filter((id) => id !== a.questionId)
    if (!a.correct) list.push(a.questionId)
  }
  return list.slice(-MISTAKE_LIMIT)
}

/** One more session for each node that appears in `ids`. */
function addSessions(sessions: Progress['sessions'], ids: string[]): Progress['sessions'] {
  const out = { ...sessions }
  for (const id of new Set(ids)) out[id] = (out[id] ?? 0) + 1
  return out
}

/** Records a finished skill lesson (questions of one node). */
export function applyLesson(
  p: Progress,
  nodeId: string,
  outcome: LessonOutcome,
  answers: boolean[],
  now: Date = new Date(),
  records: AnswerRecord[] = [],
): Progress {
  return {
    ...p,
    xp: p.xp + outcome.xp,
    ranks: { ...p.ranks, [nodeId]: outcome.newRank },
    recent: { ...p.recent, [nodeId]: [...(p.recent[nodeId] ?? []), ...answers].slice(-RECENT_LIMIT) },
    lastPlayed: { ...p.lastPlayed, [nodeId]: now.toISOString() },
    sessions: addSessions(p.sessions, [nodeId]),
    ...finishSession(p, now, { lessons: 1, perfect: outcome.perfect ? 1 : 0 }),
    mistakes: updateMistakes(p.mistakes, records),
  }
}

/** Records a finished exam practice: like a review (several skills, no rank changes), but never counts as clearing mistakes. */
export function applyExam(p: Progress, records: AnswerRecord[], xp: number, now: Date = new Date()): Progress {
  return applyReview(p, records, xp, now, false)
}

/**
 * Records a finished mistake review: questions from several skills. Adds XP, updates each
 * skill's recent answers (proficiency) and the mistake list, but never changes ranks.
 */
export function applyReview(p: Progress, records: AnswerRecord[], xp: number, now: Date = new Date(), isReview = true): Progress {
  const recent = { ...p.recent }
  const lastPlayed = { ...p.lastPlayed }
  for (const r of records) {
    recent[r.nodeId] = [...(recent[r.nodeId] ?? []), r.correct].slice(-RECENT_LIMIT)
    lastPlayed[r.nodeId] = now.toISOString()
  }
  const mistakes = updateMistakes(p.mistakes, records)
  return {
    ...p,
    xp: p.xp + xp,
    recent,
    lastPlayed,
    sessions: addSessions(p.sessions, records.map((r) => r.nodeId)),
    ...finishSession(p, now, { reviewsCleared: isReview && p.mistakes.length > 0 && mistakes.length === 0 ? 1 : 0 }),
    mistakes,
  }
}

export const CASE_XP = 30

/** Records a finished case study: XP is only given the first time. */
export function applyCase(p: Progress, caseId: string, now: Date = new Date()): { progress: Progress; xp: number } {
  if (p.cases.includes(caseId)) return { progress: p, xp: 0 }
  return {
    progress: { ...p, xp: p.xp + CASE_XP, cases: [...p.cases, caseId], ...finishSession(p, now) },
    xp: CASE_XP,
  }
}

/** Records a finished mock exam: like exam practice (XP, accuracy, mistakes; no ranks), plus the score history. */
export function applyMock(p: Progress, courseId: string, records: AnswerRecord[], xp: number, now: Date = new Date()): Progress {
  const next = applyExam(p, records, xp, now)
  const result: MockResult = { date: now.toISOString(), correct: records.filter((r) => r.correct).length, total: records.length }
  return { ...next, mocks: { ...next.mocks, [courseId]: [...(next.mocks[courseId] ?? []), result].slice(-MOCK_HISTORY) } }
}

/** Adds or removes a course from "My courses". */
export function toggleCourse(p: Progress, courseId: string): Progress {
  if (!courseById.has(courseId)) return p
  const next = p.courses.includes(courseId) ? p.courses.filter((id) => id !== courseId) : [...p.courses, courseId]
  return { ...p, courses: next }
}

/** Adds or removes a Library chapter from the read list or the bookmarks. */
export function toggleLibrary(p: Progress, list: keyof Progress['library'], chapterId: string): Progress {
  const current = p.library[list]
  const next = current.includes(chapterId) ? current.filter((id) => id !== chapterId) : [...current, chapterId]
  return { ...p, library: { ...p.library, [list]: next } }
}

// ---------------------------------------------------------------------------
// Saving, export and import
// ---------------------------------------------------------------------------

const nodeIds = new Set(nodes.map((n) => n.id))
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

/** Validates and cleans saved data. Throws if it is not METE Learning progress. */
export function parseProgress(json: string): Progress {
  const raw: unknown = JSON.parse(json)
  if (!isObj(raw) || raw.version !== 1) throw new Error('This file is not METE Learning progress.')
  const p = emptyProgress()
  if (typeof raw.xp === 'number' && Number.isFinite(raw.xp) && raw.xp >= 0) p.xp = Math.floor(raw.xp)
  if (isObj(raw.ranks)) {
    for (const [id, r] of Object.entries(raw.ranks)) {
      if (nodeIds.has(id) && Number.isInteger(r) && (r as number) >= 0 && (r as number) <= MAX_RANK) p.ranks[id] = r as Rank
    }
  }
  if (isObj(raw.recent)) {
    for (const [id, list] of Object.entries(raw.recent)) {
      if (nodeIds.has(id) && Array.isArray(list)) p.recent[id] = list.filter((v) => typeof v === 'boolean').slice(-RECENT_LIMIT)
    }
  }
  if (isObj(raw.lastPlayed)) {
    for (const [id, t] of Object.entries(raw.lastPlayed)) {
      if (nodeIds.has(id) && typeof t === 'string' && !Number.isNaN(Date.parse(t))) p.lastPlayed[id] = t
    }
  }
  if (isObj(raw.sessions)) {
    for (const [id, n] of Object.entries(raw.sessions)) {
      if (nodeIds.has(id) && Number.isInteger(n) && (n as number) > 0) p.sessions[id] = Math.min(100000, n as number)
    }
  }
  if (isObj(raw.streak) && typeof raw.streak.count === 'number' && raw.streak.count >= 0) {
    const lastDay = raw.streak.lastDay
    p.streak = {
      count: Math.floor(raw.streak.count),
      lastDay: typeof lastDay === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(lastDay) ? lastDay : null,
    }
  }
  if (Array.isArray(raw.mistakes)) {
    p.mistakes = [...new Set(raw.mistakes.filter((id): id is string => typeof id === 'string' && QUESTION_ID.test(id)))].slice(
      -MISTAKE_LIMIT,
    )
  }
  if (isObj(raw.library)) {
    // Chapter ids are checked loosely here (the Library content is loaded separately); unknown ids are ignored.
    const ids = (v: unknown) =>
      Array.isArray(v) ? [...new Set(v.filter((id): id is string => typeof id === 'string' && CHAPTER_ID.test(id)))].slice(-LIBRARY_LIMIT) : []
    p.library = { read: ids(raw.library.read), bookmarks: ids(raw.library.bookmarks) }
  }
  if (isObj(raw.daily) && typeof raw.daily.count === 'number' && raw.daily.count >= 0) {
    const day = raw.daily.day
    p.daily = {
      day: typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : null,
      count: Math.min(999, Math.floor(raw.daily.count)),
    }
  }
  if (raw.dailyGoal === 1 || raw.dailyGoal === 3 || raw.dailyGoal === 5) p.dailyGoal = raw.dailyGoal
  if (isObj(raw.stats)) {
    const n = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.min(1e6, Math.floor(v)) : 0)
    const st = raw.stats
    p.stats = {
      lessons: n(st.lessons),
      perfect: n(st.perfect),
      reviewsCleared: n(st.reviewsCleared),
      goalDays: n(st.goalDays),
      bestStreak: n(st.bestStreak),
      tools: Array.isArray(st.tools) ? TOOL_IDS.filter((t) => (st.tools as unknown[]).includes(t)) : [],
    }
  }
  // Older saves have no session counts: a learned skill had at least one session, a mastered one at least three.
  for (const [id, r] of Object.entries(p.ranks)) if (r >= 1) p.sessions[id] = Math.max(p.sessions[id] ?? 0, r >= 2 ? 3 : 1)
  const isDay = (d: unknown): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)
  if (Array.isArray(raw.activeDays)) p.activeDays = [...new Set(raw.activeDays.filter(isDay))].sort().slice(-ACTIVE_DAYS)
  else p.activeDays = backfillDays(p)
  // Older saves have no best streak: the current streak is the best we know.
  p.stats.bestStreak = Math.max(p.stats.bestStreak, p.streak.count)
  if (Array.isArray(raw.badgesSeen))
    p.badgesSeen = [...new Set(raw.badgesSeen.filter((id): id is string => typeof id === 'string' && CHAPTER_ID.test(id)))].slice(-LIBRARY_LIMIT)
  if (Array.isArray(raw.cases))
    p.cases = [...new Set(raw.cases.filter((id): id is string => typeof id === 'string' && CHAPTER_ID.test(id)))].slice(-LIBRARY_LIMIT)
  if (isObj(raw.mocks)) {
    for (const [id, list] of Object.entries(raw.mocks)) {
      if (!courseById.has(id) || !Array.isArray(list)) continue
      const ok = list.filter(
        (r): r is MockResult =>
          isObj(r) &&
          typeof r.date === 'string' &&
          !Number.isNaN(Date.parse(r.date)) &&
          Number.isInteger(r.correct) &&
          Number.isInteger(r.total) &&
          (r.total as number) > 0 &&
          (r.correct as number) >= 0 &&
          (r.correct as number) <= (r.total as number),
      )
      if (ok.length) p.mocks[id] = ok.map(({ date, correct, total }) => ({ date, correct, total })).slice(-MOCK_HISTORY)
    }
  }
  if (Array.isArray(raw.courses))
    p.courses = [...new Set(raw.courses.filter((id): id is string => typeof id === 'string' && courseById.has(id)))]
  return p
}

/** Study days for saves made before `activeDays` existed: the current streak and the days skills were last played. */
function backfillDays(p: Progress): string[] {
  const days = new Set<string>()
  if (p.streak.lastDay) {
    const d = new Date(`${p.streak.lastDay}T12:00:00`)
    for (let i = 0; i < Math.min(p.streak.count, ACTIVE_DAYS); i++) {
      days.add(dayKey(d))
      d.setDate(d.getDate() - 1)
    }
  }
  for (const t of Object.values(p.lastPlayed)) days.add(dayKey(new Date(t)))
  return [...days].sort().slice(-ACTIVE_DAYS)
}

const CHAPTER_ID = /^[a-z0-9-]{1,60}$/
// Question ids are checked by format here (the bank loads separately); unknown ids are skipped by buildReview.
const QUESTION_ID = /^[a-z0-9-]{1,80}$/
const LIBRARY_LIMIT = 500

/** Where unreadable saved progress is kept, so starting fresh never destroys it. */
export const CORRUPT_KEY = 'mete-learning-progress-unreadable'

export function loadProgress(): Progress {
  let json: string | null = null
  try {
    json = localStorage.getItem(STORAGE_KEY)
  } catch {
    return emptyProgress()
  }
  if (!json) return emptyProgress()
  try {
    return parseProgress(json)
  } catch {
    // Keep the unreadable data (once) before the app saves over it; Settings offers it for download.
    try {
      if (!localStorage.getItem(CORRUPT_KEY)) localStorage.setItem(CORRUPT_KEY, json)
    } catch {
      // Storage blocked: nothing more we can do.
    }
    return emptyProgress()
  }
}

/** True when unreadable saved data was set aside. */
export function hasUnreadableSave(): boolean {
  try {
    return localStorage.getItem(CORRUPT_KEY) !== null
  } catch {
    return false
  }
}

/** Returns false if the browser refused to save (e.g. private mode or storage blocked). */
export function saveProgress(p: Progress): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
    return true
  } catch {
    return false
  }
}
