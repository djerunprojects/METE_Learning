import { lazy, Suspense, useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { branches, nodes } from '../content'
import { facts } from '../content/facts'
import { courseById } from '../content/courses'
import { courseProgress, nextCourseSkill } from '../game/courses'
import { layerProgress, nextFactIndex, nextStep, weakestSkill } from '../game/home'
import { levelInfo } from '../game/levels'
import { band } from '../game/proficiency'
import { currentStreak, DAILY_GOALS, dayKey, sessionsToday } from '../game/progress'
import { firstTimeToday } from '../ui/motion'
import type { DailyGoal, Progress } from '../game/progress'
import type { Tab } from '../ui/PlayerBar'
import { Icon } from '../ui/Icon'
import { achievements } from '../game/achievements'
import { Badge } from '../ui/Badges'
import { RichText } from '../ui/RichText'
import type { LibraryView } from './LibraryScreen'

// Today's picks and Library stats need the Library data, which is loaded separately.
const HomeExtras = lazy(() => import('./HomeExtras'))

const FACT_KEY = 'mete-learning-last-fact'

const LAYERS: { layer: string; title: string }[] = [
  { layer: 'root', title: 'Foundations' },
  { layer: 'core', title: 'Core' },
  { layer: 'discipline', title: 'Disciplines' },
  { layer: 'application', title: 'Applications' },
]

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

export function HomeScreen({
  progress,
  onStart,
  onReview,
  onSetGoal,
  onTab,
  onLibrary,
  onCourses,
  onCourse,
}: {
  progress: Progress
  onStart: (nodeId: string) => void
  onReview: () => void
  onSetGoal: (goal: DailyGoal) => void
  onTab: (tab: Tab) => void
  onLibrary: (view: LibraryView) => void
  onCourses: () => void
  onCourse: (id: string) => void
}) {
  const [now] = useState(() => new Date())
  const lvl = levelInfo(progress.xp)
  const streak = currentStreak(progress, now)
  const step = nextStep(progress)
  const weakest = weakestSkill(progress)
  const layers = layerProgress(progress, branches)
  const today = sessionsToday(progress, now)
  const goalMet = today >= progress.dailyGoal
  const mistakes = progress.mistakes.length
  const [fact, nextFact] = useFact()
  const badges = achievements(progress)
  const earnedCount = badges.filter((b) => b.earned).length
  const latestId = [...progress.badgesSeen].reverse().find((id) => badges.some((b) => b.id === id && b.earned))
  const latest = badges.find((b) => b.id === latestId)
  const myCourses = progress.courses.flatMap((id) => courseById.get(id) ?? [])

  return (
    <main className="home">
      <header className="home-head">
        <h1>{greeting(now)}</h1>
        <div className="home-hero">
          <LevelRing level={lvl.level} frac={lvl.current / lvl.needed} />
          <div className="home-hero-text">
            <strong>{progress.xp} XP</strong>
            <span>
              {lvl.needed - lvl.current} XP to level {lvl.level + 1}
            </span>
          </div>
          <div className={`home-hero-streak${streak > 0 ? ' is-on' : ''}`}>
            <Icon name="flame" size={22} />
            <span>
              <strong>{streak}</strong> day{streak === 1 ? '' : 's'}
              <small>streak</small>
            </span>
          </div>
        </div>
        <button type="button" className="home-badge-line" onClick={() => onTab('skills')}>
          {latest ? (
            <>
              <Badge a={latest} size={32} />
              <span>
                Latest badge: <strong>{latest.title}</strong> · {earnedCount}/{badges.length} earned
              </span>
            </>
          ) : (
            <>
              <Icon name="medal" size={22} />
              <span>
                {badges.length} badges to earn: learn your first skill to get <strong>First steps</strong>
              </span>
            </>
          )}
          <Icon name="arrow-right" size={16} />
        </button>
      </header>

      <div className="home-top">
        <section className="home-card home-continue" aria-labelledby="home-continue">
          <p className="lesson-branch">Continue learning</p>
          {step.kind === 'practice' ? (
            <>
              <h2 id="home-continue">
                <RichText text={step.node.title} />
              </h2>
              <p className="home-muted">
                {step.reason === 'start' ? 'Ready to learn: start with a short lesson, then practice.' : 'Learned. Practice to master it.'}{' '}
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
        </section>

        <section className={`home-card home-goal${goalMet ? ' is-met' : ''}`} aria-labelledby="home-goal">
          <p className="lesson-branch">Daily goal</p>
          <div className="home-goal-body">
            <GoalRing done={today} goal={progress.dailyGoal} />
            <div>
              <h2 id="home-goal">{goalMet ? 'Goal reached!' : `${progress.dailyGoal - today} to go today`}</h2>
              <p className="home-muted">Lessons, reviews and first-time case studies count.</p>
            </div>
          </div>
          <div className="segmented" role="radiogroup" aria-label="Sessions per day">
            {DAILY_GOALS.map((g) => (
              <button
                key={g}
                type="button"
                role="radio"
                aria-checked={progress.dailyGoal === g}
                className={progress.dailyGoal === g ? 'is-active' : ''}
                onClick={() => onSetGoal(g)}
              >
                {g} a day
              </button>
            ))}
          </div>
        </section>
      </div>

      {myCourses.length > 0 && (
        <section className="home-section" aria-labelledby="home-courses">
          <div className="skills-toolbar">
            <h2 className="section-title" id="home-courses">
              My courses
            </h2>
            <button type="button" className="link-button" onClick={onCourses}>
              All course paths <Icon name="arrow-right" size={16} />
            </button>
          </div>
          <ul className="course-grid">
            {myCourses.map((c) => {
              const cp = courseProgress(c, progress.ranks)
              const next = nextCourseSkill(c, progress.ranks)
              const nextTitle = next ? nodes.find((n) => n.id === next.nodeId)?.title : undefined
              return (
                <li key={c.id} className="home-card home-course">
                  <p className="lesson-branch">{c.code}</p>
                  <h3>
                    <button type="button" className="link-button home-course-name" onClick={() => onCourse(c.id)}>
                      {c.name}
                    </button>
                  </h3>
                  <span className="home-bar" aria-hidden="true">
                    <span style={{ width: `${(cp.learned / cp.total) * 100}%` }} />
                  </span>
                  <span className="course-count">
                    {cp.learned}/{cp.total} skills learned · {cp.mastered} mastered
                  </span>
                  {next && nextTitle ? (
                    <button type="button" className="primary" onClick={() => onStart(next.nodeId)}>
                      <Icon name="play" size={18} />
                      <span>
                        {next.reason === 'start' ? 'Start' : 'Practice'}: <RichText text={nextTitle} />
                      </span>
                    </button>
                  ) : (
                    <button type="button" className="secondary" onClick={() => onCourse(c.id)}>
                      <Icon name="star" size={18} />
                      <span>All mastered: open course</span>
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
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
                Read more in the Library <Icon name="arrow-right" size={16} />
              </button>
            )}
            <button type="button" className="link-button" onClick={nextFact}>
              <Icon name="shuffle" size={16} /> Another fact
            </button>
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="home-progress">
        <h2 className="section-title" id="home-progress">
          Your progress
        </h2>
        <div className="home-stats">
          {LAYERS.map(({ layer, title }) => {
            const l = layers[layer]
            return (
              <div key={layer} className="home-stat">
                <span className="home-stat-label">{title}</span>
                <span className="home-stat-value">
                  {l.learned}/{l.total}
                  <small>learned · {l.mastered} mastered</small>
                </span>
                <span className="home-bar" aria-hidden="true">
                  <span style={{ width: `${(l.learned / l.total) * 100}%` }} />
                </span>
              </div>
            )
          })}
          <div className="home-stat">
            <span className="home-stat-label">Weakest skill</span>
            {weakest ? (
              <>
                <span className="home-stat-value is-small">
                  <RichText text={weakest.node.title} />
                </span>
                <button type="button" className="link-button" onClick={() => onStart(weakest.node.id)}>
                  Practice · {Math.round(weakest.value * 100)}% <span className={`home-dot is-${band(weakest.value)}`} aria-hidden="true" />
                </button>
              </>
            ) : (
              <span className="home-muted">Answer a few more questions to see it.</span>
            )}
          </div>
          <Suspense fallback={null}>
            <HomeExtras part="stats" progress={progress} onLibrary={onLibrary} />
          </Suspense>
        </div>
      </section>

      <Suspense fallback={null}>
        <HomeExtras part="picks" progress={progress} onLibrary={onLibrary} />
      </Suspense>

      <section className="home-section" aria-labelledby="home-links">
        <h2 className="section-title" id="home-links">
          Go to
        </h2>
        <div className="home-links">
          <button type="button" className="link-button home-link" onClick={() => onTab('tree')}>
            <Icon name="tree" size={16} /> Skill tree
          </button>
          <button type="button" className="link-button home-link" onClick={onCourses}>
            <Icon name="layers" size={16} /> Course paths
          </button>
          <button type="button" className="link-button home-link" onClick={() => onTab('skills')}>
            <Icon name="award" size={16} /> My skills
          </button>
          <button type="button" className="link-button home-link" onClick={() => onLibrary({ kind: 'topics' })}>
            <Icon name="book" size={16} /> Library
          </button>
          <button type="button" className="link-button home-link" onClick={() => onLibrary({ kind: 'materials' })}>
            <Icon name="target" size={16} /> Encyclopedia
          </button>
          <button type="button" className="link-button home-link" onClick={() => onLibrary({ kind: 'tools' })}>
            <Icon name="tool" size={16} /> Tools
          </button>
          <button type="button" className="link-button home-link" onClick={() => onLibrary({ kind: 'cases' })}>
            <Icon name="help" size={16} /> Case studies
          </button>
          <button type="button" className="link-button home-link" onClick={() => onLibrary({ kind: 'glossary' })}>
            <Icon name="bookmark" size={16} /> Glossary
          </button>
        </div>
      </section>
    </main>
  )
}
