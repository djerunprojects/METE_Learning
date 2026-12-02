import { lazy, Suspense, useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { branches, nodes } from '../content'
import { facts } from '../content/facts'
import { courseById } from '../content/courses'
import { courseProgress } from '../game/courses'
import { isNewLearner, nextFactIndex, nextStep, weakestSkill } from '../game/home'
import { levelInfo } from '../game/levels'
import { currentStreak, dayKey, sessionsToday } from '../game/progress'
import { firstTimeToday } from '../ui/motion'
import type { Progress } from '../game/progress'
import type { Tab } from '../ui/PlayerBar'
import { Icon } from '../ui/Icon'
import { achievements } from '../game/achievements'
import { Badge } from '../ui/Badges'
import { RichText } from '../ui/RichText'
import type { LibraryView } from './LibraryScreen'

// Today's picks need the Library data, which is loaded separately.
const HomeExtras = lazy(() => import('./HomeExtras'))

const FACT_KEY = 'mete-learning-last-fact'
const BADGE_KEY = 'mete-learning-badge-shown'


function greeting(now: Date): string {
  const h = now.getHours()
  return h < 5 ? 'Good evening' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

/** A new random fact each time the app opens (never the same one twice in a row). */
function useFact() {
  const [index, setIndex] = useState(() => {
    let last: number | null = null
    try {
      const v = localStorage.getItem(FACT_KEY)
      last = v === null ? null : Number(v)
    } catch {
      // Storage unavailable: any fact will do.
    }
    return nextFactIndex(facts.length, last)
  })
  useEffect(() => {
    try {
      localStorage.setItem(FACT_KEY, String(index))
    } catch {
      // Not critical.
    }
  }, [index])
  return [facts[index], () => setIndex((i) => nextFactIndex(facts.length, i))] as const
}

/** Ring around the level number, filled by progress to the next level. */
function LevelRing({ level, frac }: { level: number; frac: number }) {
  const r = 26
  const c = 2 * Math.PI * r
  return (
    <svg className="level-ring" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label={`Level ${level}, ${Math.round(frac * 100)}% of the way to the next level`}>
      <circle cx="32" cy="32" r={r} className="goal-ring-track" />
      <circle cx="32" cy="32" r={r} className="level-ring-fill" style={{ '--c': c } as CSSProperties} strokeDasharray={`${Math.min(1, frac) * c} ${c}`} transform="rotate(-90 32 32)" />
      <text x="32" y="28" textAnchor="middle" className="level-ring-label">
        LEVEL
      </text>
      <text x="32" y="44" textAnchor="middle" className="level-ring-num">
        {level}
      </text>
    </svg>
  )
}

/** Ring showing today's sessions against the daily goal. */
function GoalRing({ done, goal }: { done: number; goal: number }) {
  const r = 34
  const c = 2 * Math.PI * r
  const frac = Math.min(1, done / goal)
  // A one-off flourish the first time Home is shown after reaching today's goal.
  const [celebrate] = useState(() => done >= goal && firstTimeToday('goal', dayKey(new Date())))
  return (
    <svg className={`goal-ring${celebrate ? ' is-celebrate' : ''}`} viewBox="0 0 84 84" width="84" height="84" aria-hidden="true">
      <circle cx="42" cy="42" r={r} className="goal-ring-track" />
      <circle cx="42" cy="42" r={r} className="goal-ring-fill" style={{ '--c': c } as CSSProperties} strokeDasharray={`${frac * c} ${c}`} transform="rotate(-90 42 42)" />
      <text x="42" y="47" textAnchor="middle" className="goal-ring-text">
        {Math.min(done, 99)}/{goal}
      </text>
    </svg>
  )
}

/** True on the first day a newly earned badge is the latest one (so the badge line shows only briefly). */
function badgeIsRecent(id: string | undefined, day: string): boolean {
  if (!id) return false
  try {
    const raw = localStorage.getItem(BADGE_KEY)
    const seen = raw ? (JSON.parse(raw) as { id: string; day: string }) : null
    if (seen?.id === id) return seen.day === day
    localStorage.setItem(BADGE_KEY, JSON.stringify({ id, day }))
    return true
  } catch {
    return false
  }
}

export function HomeScreen({
  progress,
  onStart,
  onReview,
  onTab,
  onLibrary,
  onCourse,
}: {
  progress: Progress
  onStart: (nodeId: string) => void
  onReview: () => void
  onTab: (tab: Tab) => void
  onLibrary: (view: LibraryView) => void
  onCourse: (id: string) => void
}) {
  const [now] = useState(() => new Date())
  const lvl = levelInfo(progress.xp)
  const streak = currentStreak(progress, now)
  const step = nextStep(progress)
  const weakest = weakestSkill(progress)
  const today = sessionsToday(progress, now)
  const goalMet = today >= progress.dailyGoal
  const mistakes = progress.mistakes.length
  const [fact, nextFact] = useFact()
  const fresh = isNewLearner(progress)
  const badges = achievements(progress)
  const latestId = [...progress.badgesSeen].reverse().find((id) => badges.some((b) => b.id === id && b.earned))
  const latest = badges.find((b) => b.id === latestId)
  const [showBadge] = useState(() => badgeIsRecent(latestId, dayKey(now)))
  const myCourses = progress.courses.flatMap((id) => courseById.get(id) ?? [])
  const learned = nodes.filter((n) => (progress.ranks[n.id] ?? 0) >= 1).length
  const mastered = nodes.filter((n) => (progress.ranks[n.id] ?? 0) >= 2).length

  return (
    <main className={`home${fresh ? ' is-new' : ''}`}>
      <h1>{greeting(now)}</h1>

      <section className={`home-card home-summary${goalMet ? ' is-met' : ''}`} aria-label="Your level, streak and daily goal">
        <LevelRing level={lvl.level} frac={lvl.current / lvl.needed} />
        <div className="home-summary-text">
          <strong>{progress.xp} XP</strong>
          <span>
            {lvl.needed - lvl.current} to level {lvl.level + 1}
          </span>
          <span className={`home-summary-streak${streak > 0 ? ' is-on' : ''}`}>
            <Icon name="flame" size={16} /> {streak} day{streak === 1 ? '' : 's'} streak
          </span>
        </div>
        <div className="home-summary-goal">
          <GoalRing done={today} goal={progress.dailyGoal} />
          <span>{goalMet ? 'Goal reached' : 'Today'}</span>
        </div>
      </section>

      <section className="home-card home-continue" aria-labelledby="home-continue">
        <p className="lesson-branch">{fresh && step.kind === 'practice' && step.reason === 'start' ? 'Start here' : 'Continue learning'}</p>
        {step.kind === 'practice' ? (
          <>
            <h2 id="home-continue">
              <RichText text={step.node.title} />
            </h2>
            <p className="home-muted">
              {step.reason === 'start' ? 'A short lesson, then a few questions.' : 'Learned. Practice to master it.'}{' '}
              <span className="home-branch">{branches.find((b) => b.id === step.node.branch)?.name}</span>
            </p>
            <div className="home-actions">
              <button type="button" className="primary" onClick={() => onStart(step.node.id)}>
                <Icon name="play" size={18} /> {step.reason === 'start' ? 'Start' : 'Practice'}
              </button>
              {mistakes > 0 && (
                <button type="button" className="secondary" onClick={onReview}>
                  <Icon name="redo" size={18} /> Review {mistakes} mistake{mistakes === 1 ? '' : 's'}
                </button>
              )}
            </div>
          </>
        ) : (
          <>
            <h2 id="home-continue">Every skill mastered</h2>
            <p className="home-muted">Keep your knowledge fresh with reviews, case studies and the Library.</p>
          </>
        )}
        {!fresh && weakest && weakest.node.id !== (step.kind === 'practice' ? step.node.id : '') && (
          <button type="button" className="link-button home-weakest" onClick={() => onStart(weakest.node.id)}>
            <span>
              Or practice your weakest skill: <RichText text={weakest.node.title} /> ({Math.round(weakest.value * 100)}%)
            </span>
            <Icon name="arrow-right" size={16} />
          </button>
        )}
      </section>

      {!fresh && (
        <>
          {latest && showBadge && (
            <button type="button" className="home-badge-line" onClick={() => onTab('skills')}>
              <Badge a={latest} size={32} />
              <span>
                New badge: <strong>{latest.title}</strong>
              </span>
              <Icon name="arrow-right" size={16} />
            </button>
          )}

          {myCourses.length > 0 && (
            <section className="home-section" aria-labelledby="home-courses">
              <h2 className="section-title" id="home-courses">
                My courses
              </h2>
              <ul className="home-chips">
                {myCourses.map((c) => {
                  const cp = courseProgress(c, progress.ranks)
                  return (
                    <li key={c.id}>
                      <button type="button" className="home-chip" onClick={() => onCourse(c.id)}>
                        <strong>{c.code}</strong>
                        <span>
                          {cp.learned}/{cp.total}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          )}

          <button type="button" className="link-button home-progress-line" onClick={() => onTab('skills')}>
            <span>
              <strong>
                {learned}/{nodes.length}
              </strong>{' '}
              skills learned · {mastered} mastered
            </span>
            <Icon name="arrow-right" size={16} />
          </button>

          <Suspense fallback={null}>
            <HomeExtras part="picks" progress={progress} onLibrary={onLibrary} />
          </Suspense>
        </>
      )}

      <section className="home-card home-fact" aria-labelledby="home-fact">
        <span className="home-fact-icon">
          <Icon name="bulb" size={26} />
        </span>
        <div className="home-fact-body">
          <p className="lesson-branch" id="home-fact">
            Did you know?
          </p>
          <p className="home-fact-text">
            <RichText text={fact.text} />
          </p>
          <div className="home-fact-actions">
            {fact.chapter && (
              <button type="button" className="link-button" onClick={() => onLibrary({ kind: 'chapter', id: fact.chapter! })}>
                Read more <Icon name="arrow-right" size={16} />
              </button>
            )}
            <button type="button" className="link-button" onClick={nextFact}>
              <Icon name="shuffle" size={16} /> Another fact
            </button>
          </div>
        </div>
      </section>

      {fresh && <p className="home-muted home-more-note">More appears here as you learn: your progress, courses, badges and daily picks.</p>}
    </main>
  )
}
