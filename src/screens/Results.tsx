import { MASTERY_THRESHOLD, PASS_THRESHOLD } from '../content'
import type { Question } from '../content'
import { answerText, questionLine } from '../ui/answerText'
import { RichText } from '../ui/RichText'
import { XP_PER_CORRECT } from '../game/scoring'
import type { LessonOutcome } from '../game/scoring'
import { Icon } from '../ui/Icon'
import { useCountUp } from '../ui/motion'

function headline(o: LessonOutcome) {
  if (o.newRank === 2 && o.previousRank < 2) return { title: 'Mastered!', icon: 'award' }
  if (o.newRank === 1 && o.previousRank === 0) return { title: 'Skill learned!', icon: 'star' }
  if (o.perfect) return { title: 'Perfect run!', icon: 'sparkles' }
  if (o.passed) return { title: 'Nice practice!', icon: 'check' }
  return { title: 'Keep going', icon: 'redo' }
}

function rankNote(o: LessonOutcome) {
  const pct = (x: number) => `${Math.round(x * 100)}%`
  if (o.newRank === 2) return o.previousRank === 2 ? 'Already mastered: good practice.' : 'Rank 2 of 2 reached.'
  if (o.newRank === 1)
    return o.previousRank === 1
      ? `Score ${pct(MASTERY_THRESHOLD)} or more on a replay to master this skill.`
      : `Rank 1 of 2. Replay and score ${pct(MASTERY_THRESHOLD)} or more to master it.`
  return `You need ${pct(PASS_THRESHOLD)} to learn this skill. Read the explanations and try again.`
}

export function Results({
  title,
  outcome,
  note,
  levelUp,
  onRetry,
  onHome,
  homeLabel,
  missed = [],
  onPracticeMissed,
}: {
  title: string
  outcome: LessonOutcome
  /** Replaces the rank message (used for mistake reviews, which do not change ranks). */
  note?: string
  /** The new level, when this lesson caused a level up. */
  levelUp: number | null
  /** Omitted when there is nothing left to play again. */
  onRetry?: () => void
  onHome: () => void
  homeLabel: string
  /** Questions answered wrong in this session, for the recap. */
  missed?: Question[]
  /** Starts a review of just the missed questions. */
  onPracticeMissed?: () => void
}) {
  const h = headline(outcome)
  const xp = useCountUp(outcome.xp)
  return (
    <main className="results">
      <div className={`results-badge${outcome.passed ? ' is-pass' : ''}`} aria-hidden="true">
        <Icon name={h.icon} size={36} />
      </div>
      <h1>{h.title}</h1>
      <p className="results-node">{title}</p>

      <div className="stats">
        <div className="stat">
          <div className="stat-value">
            {outcome.correct}/{outcome.total}
          </div>
          <div className="stat-label">Correct</div>
        </div>
        <div className="stat">
          <div className="stat-value">{Math.round(outcome.accuracy * 100)}%</div>
          <div className="stat-label">Accuracy</div>
        </div>
        <div className="stat">
          <div className="stat-value" aria-label={`+${outcome.xp}`}>+{xp}</div>
          <div className="stat-label">XP{outcome.xp > outcome.correct * XP_PER_CORRECT ? ' (perfect bonus)' : ''}</div>
        </div>
      </div>

      {levelUp !== null && (
        <p className="level-up" role="status">
          Level up! You reached <strong>level {levelUp}</strong>.
        </p>
      )}

      <p className="rank-note">{note ?? rankNote(outcome)}</p>

      <div className="results-actions">
        {onRetry && (
          <button type="button" className="secondary" onClick={onRetry}>
            Play again
          </button>
        )}
        <button type="button" className="primary" onClick={onHome}>
          {homeLabel}
        </button>
      </div>

      {missed.length > 0 && (
        <section className="recap" aria-labelledby="recap-title">
          <div className="recap-head">
            <h2 className="section-title" id="recap-title">
              To review ({missed.length})
            </h2>
            {onPracticeMissed && (
              <button type="button" className="secondary" onClick={onPracticeMissed}>
                <Icon name="redo" size={18} /> Practice these again
              </button>
            )}
          </div>
          <ol className="mock-review">
            {missed.map((q) => (
              <li key={q.id} className="mock-review-item is-wrong">
                <p className="mock-review-q">
                  <RichText text={questionLine(q)} />
                </p>
                <p>
                  <strong>Answer:</strong> <RichText text={answerText(q)} />
                </p>
                <p className="home-muted">
                  <RichText text={q.explanation} />
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </main>
  )
}
