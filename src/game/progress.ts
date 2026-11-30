import { MAX_RANK, nodes, questions } from '../content'
import type { Rank } from '../content'
import type { LessonOutcome } from './scoring'

/** Everything the app remembers about the learner. Saved in the browser. */
export interface Progress {
  version: 1
  xp: number
  ranks: Record<string, Rank>
  /** Latest answers per node (true = correct), newest last. Feeds proficiency. */
  recent: Record<string, boolean[]>
  /** ISO timestamp of the last lesson per node. */
  lastPlayed: Record<string, string>
  streak: { count: number; lastDay: string | null }
  /** Ids of questions answered wrong and not yet answered right since, oldest first. */
  mistakes: string[]
  /** Library chapter ids the learner has marked as read, and bookmarked chapters (newest last). */
  library: { read: string[]; bookmarks: string[] }
  /** Ids of case studies finished at least once. */
  cases: string[]
  /** Practice sessions (lessons, reviews, first-time cases) finished on `day`. */
  daily: { day: string | null; count: number }
  /** Sessions per day the learner aims for. */
  dailyGoal: DailyGoal
}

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
  streak: { count: 0, lastDay: null },
  mistakes: [],
  library: { read: [], bookmarks: [] },
  cases: [],
  daily: { day: null, count: 0 },
  dailyGoal: 3,
})

export const MISTAKE_LIMIT = 200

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
    streak: bumpStreak(p, now),
    daily: bumpDaily(p, now),
    mistakes: updateMistakes(p.mistakes, records),
  }
}

/**
 * Records a finished mistake review: questions from several skills. Adds XP, updates each
 * skill's recent answers (proficiency) and the mistake list, but never changes ranks.
 */
export function applyReview(p: Progress, records: AnswerRecord[], xp: number, now: Date = new Date()): Progress {
  const recent = { ...p.recent }
  const lastPlayed = { ...p.lastPlayed }
  for (const r of records) {
    recent[r.nodeId] = [...(recent[r.nodeId] ?? []), r.correct].slice(-RECENT_LIMIT)
    lastPlayed[r.nodeId] = now.toISOString()
  }
  return {
    ...p,
    xp: p.xp + xp,
    recent,
    lastPlayed,
    streak: bumpStreak(p, now),
    daily: bumpDaily(p, now),
    mistakes: updateMistakes(p.mistakes, records),
  }
}

export const CASE_XP = 30

/** Records a finished case study: XP is only given the first time. */
export function applyCase(p: Progress, caseId: string, now: Date = new Date()): { progress: Progress; xp: number } {
  if (p.cases.includes(caseId)) return { progress: p, xp: 0 }
  return {
    progress: { ...p, xp: p.xp + CASE_XP, cases: [...p.cases, caseId], streak: bumpStreak(p, now), daily: bumpDaily(p, now) },
    xp: CASE_XP,
  }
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
const questionIds = new Set(questions.map((q) => q.id))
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
  if (isObj(raw.streak) && typeof raw.streak.count === 'number' && raw.streak.count >= 0) {
    const lastDay = raw.streak.lastDay
    p.streak = {
      count: Math.floor(raw.streak.count),
      lastDay: typeof lastDay === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(lastDay) ? lastDay : null,
    }
  }
  if (Array.isArray(raw.mistakes)) {
    p.mistakes = [...new Set(raw.mistakes.filter((id): id is string => typeof id === 'string' && questionIds.has(id)))].slice(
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
  if (Array.isArray(raw.cases))
    p.cases = [...new Set(raw.cases.filter((id): id is string => typeof id === 'string' && CHAPTER_ID.test(id)))].slice(-LIBRARY_LIMIT)
  return p
}

const CHAPTER_ID = /^[a-z0-9-]{1,60}$/
const LIBRARY_LIMIT = 500

export function loadProgress(): Progress {
  try {
    const json = localStorage.getItem(STORAGE_KEY)
    return json ? parseProgress(json) : emptyProgress()
  } catch {
    return emptyProgress()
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
