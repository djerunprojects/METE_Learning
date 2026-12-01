import { useEffect, useMemo, useRef, useState } from 'react'
import { diagrams, nodes } from '../content'
import type { Question } from '../content'
import type { Course } from '../content/courses'
import { buildMock, MOCK_SIZES } from '../game/courses'
import { grade } from '../game/lesson'
import type { Response } from '../game/lesson'
import type { AnswerRecord, MockResult } from '../game/progress'
import { XP_PER_CORRECT } from '../game/scoring'
import { Formula } from '../ui/Formula'
import { Icon } from '../ui/Icon'
import { useQuizKeys } from '../ui/quizKeys'
import { QuestionView } from '../ui/QuestionView'
import { RegionDiagram } from '../ui/RegionDiagram'
import { RichText } from '../ui/RichText'

const nodeById = new Map(nodes.map((n) => [n.id, n]))
const TREND_TEXT = { increases: 'Increases', decreases: 'Decreases', no_change: 'No change', depends: 'It depends' } as const

/** The correct answer written out, for the review after the exam. */
function answerText(q: Question): string {
  switch (q.type) {
    case 'multiple_choice':
      return q.options[q.answer]
    case 'true_false':
      return q.answer ? 'True' : 'False'
    case 'trend':
      return TREND_TEXT[q.answer]
    case 'cause_effect':
      return q.answers.map((i) => q.options[i]).join(' · ')
    case 'matching':
      return q.pairs.map((p) => `${p.left} → ${p.right}`).join(' · ')
    case 'ordering':
      return q.items.join(' → ')
    case 'pick_region':
      return diagrams[q.diagram].regions.find((r) => r.id === q.answer)?.label ?? q.answer
  }
}

/** The question line shown in the review (trend and cause–effect questions add their setup). */
function questionLine(q: Question): string {
  if (q.type === 'trend') return `${q.prompt} If ${q.change}, what happens to ${q.target}?`
  if (q.type === 'cause_effect') return `${q.prompt} ${q.scenario}`
  return q.prompt
}

type Stage = { kind: 'setup' } | { kind: 'exam'; questions: Question[] } | { kind: 'done'; questions: Question[]; results: boolean[]; answered: boolean[] }

const pct = (c: number, t: number) => Math.round((100 * c) / t)

export default function MockExam({
  course,
  questions: bank,
  history,
  onRunning,
  onSubmit,
  onCourse,
  onStart,
  onRead,
}: {
  course: Course
  questions: readonly Question[]
  history: MockResult[]
  /** Tells the app when an exam is in progress (leaving then asks first). */
  onRunning: (running: boolean) => void
  onSubmit: (records: AnswerRecord[]) => void
  onCourse: () => void
  onStart: (nodeId: string) => void
  onRead: (nodeId: string) => void
}) {
  const available = useMemo(() => bank.filter((q) => course.skills.includes(q.nodeId)).length, [bank, course])
  const sizes = MOCK_SIZES.filter((n) => n <= available)
  const [size, setSize] = useState<number>(sizes.includes(30) ? 30 : (sizes[0] ?? available))
  const [stage, setStage] = useState<Stage>({ kind: 'setup' })

  useEffect(() => {
    onRunning(stage.kind === 'exam')
  }, [stage.kind, onRunning])
  useEffect(() => () => onRunning(false), [onRunning])

  if (stage.kind === 'setup') {
    const best = history.length ? Math.max(...history.map((r) => pct(r.correct, r.total))) : null
    return (
      <main className="tree courses mock">
        <button type="button" className="link-button back-link" onClick={onCourse}>
          <Icon name="chevron-left" size={18} /> {course.code}
        </button>
        <p className="lesson-branch">{course.code} · Mock exam</p>
        <h1>{course.name}</h1>
        <div className="mock-setup">
          <p>
            Questions from all {course.skills.length} skills of the course, spread evenly. You see no feedback until you submit: move freely
            between questions, flag the ones to revisit, then submit to see your score and every answer explained.
          </p>
          <div className="segmented" role="radiogroup" aria-label="Number of questions">
            {(sizes.length ? sizes : [available]).map((n) => (
              <button key={n} type="button" role="radio" aria-checked={size === n} className={size === n ? 'is-active' : ''} onClick={() => setSize(n)}>
                {n} questions
              </button>
            ))}
          </div>
          {best !== null && (
            <p className="home-muted">
              Best so far {best}% · last {pct(history[history.length - 1].correct, history[history.length - 1].total)}% · {history.length} taken
            </p>
          )}
          <button type="button" className="primary" onClick={() => setStage({ kind: 'exam', questions: buildMock(bank, course, size) })}>
            <Icon name="play" size={18} /> Start the mock exam
          </button>
        </div>
      </main>
    )
  }

  if (stage.kind === 'exam')
    return (
      <ExamRun
        key={stage.questions.map((q) => q.id).join()}
        course={course}
        questions={stage.questions}
        onQuit={() => {
          if (window.confirm('Leave the mock exam? Your answers won’t count.')) onCourse()
        }}
        onSubmit={(responses) => {
          const results = stage.questions.map((q, i) => responses[i] !== null && grade(q, responses[i]!))
          onSubmit(stage.questions.map((q, i) => ({ questionId: q.id, nodeId: q.nodeId, correct: results[i] })))
          setStage({ kind: 'done', questions: stage.questions, results, answered: responses.map((r) => r !== null) })
          window.scrollTo(0, 0)
        }}
      />
    )

  return (
    <MockResults
      course={course}
      stage={stage}
      onRetake={() => setStage({ kind: 'setup' })}
      onCourse={onCourse}
      onStart={onStart}
      onRead={onRead}
    />
  )
}

function ExamRun({
  course,
  questions,
  onQuit,
  onSubmit,
}: {
  course: Course
  questions: Question[]
  onQuit: () => void
  onSubmit: (responses: (Response | null)[]) => void
}) {
  const [index, setIndex] = useState(0)
  const [responses, setResponses] = useState<(Response | null)[]>(() => questions.map(() => null))
  const [flags, setFlags] = useState<boolean[]>(() => questions.map(() => false))
  const [confirming, setConfirming] = useState(false)
  const top = useRef<HTMLDivElement>(null)
  const answered = responses.filter(Boolean).length
  const flagged = flags.filter(Boolean).length
  const go = (i: number) => {
    setIndex(i)
    setConfirming(false)
    top.current?.scrollIntoView({ block: 'start' })
  }
  useQuizKeys(() => top.current?.querySelector<HTMLElement>('.mock-question:not([hidden])') ?? null, {
    enter: () => {
      if (index + 1 < questions.length) go(index + 1)
      else setConfirming(true)
      return true
    },
    keys: { f: () => setFlags((cur) => cur.map((f, j) => (j === index ? !f : f))) },
  })

  return (
    <div className="lesson mock-run" ref={top}>
      <header className="lesson-top">
        <button type="button" className="icon-button" onClick={onQuit} aria-label="Leave the mock exam">
          <Icon name="x" />
        </button>
        <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={answered} aria-label="Questions answered">
          <div className="progress-fill" style={{ width: `${(answered / questions.length) * 100}%` }} />
        </div>
        <span className="lesson-count">
          {index + 1}/{questions.length}
        </span>
      </header>

      <main className="lesson-body">
        <p className="lesson-node">
          {course.code} mock exam · {answered} answered{flagged > 0 && ` · ${flagged} flagged`}
        </p>
        {/* Every question stays mounted (hidden when not current) so answers in progress are kept. */}
        {questions.map((q, i) => (
          <div key={q.id} hidden={i !== index} className="mock-question">
            <h1 className="prompt">
              <RichText text={q.prompt} />
            </h1>
            {q.formula && <Formula id={q.formula} />}
            {q.chart && <RegionDiagram diagram={q.chart} selected={null} onSelect={() => {}} checked={false} answer="" chart />}
            <QuestionView question={q} response={responses[i]} onChange={(r) => setResponses((cur) => cur.map((x, j) => (j === i ? r : x)))} checked={false} />
          </div>
        ))}

        <div className="mock-nav">
          <button type="button" className="secondary" disabled={index === 0} onClick={() => go(index - 1)}>
            <Icon name="arrow-left" size={18} /> Previous
          </button>
          <button
            type="button"
            className={`secondary mock-flag${flags[index] ? ' is-on' : ''}`}
            aria-pressed={flags[index]}
            onClick={() => setFlags((cur) => cur.map((f, j) => (j === index ? !f : f)))}
          >
            <Icon name="bookmark" size={18} /> {flags[index] ? 'Flagged' : 'Flag'}
          </button>
          {index + 1 < questions.length ? (
            <button type="button" className="primary" onClick={() => go(index + 1)}>
              Next <Icon name="arrow-right" size={18} />
            </button>
          ) : (
            <button type="button" className="primary" onClick={() => setConfirming(true)}>
              Submit exam
            </button>
          )}
        </div>

        <nav className="mock-grid" aria-label="Questions">
          {questions.map((q, i) => (
            <button
              key={q.id}
              type="button"
              className={`mock-cell${i === index ? ' is-current' : ''}${responses[i] ? ' is-answered' : ''}${flags[i] ? ' is-flagged' : ''}`}
              aria-current={i === index ? 'step' : undefined}
              aria-label={`Question ${i + 1}${responses[i] ? ', answered' : ', not answered'}${flags[i] ? ', flagged' : ''}`}
              onClick={() => go(i)}
            >
              {i + 1}
              {flags[i] && <Icon name="bookmark" size={12} filled />}
            </button>
          ))}
        </nav>
        <p className="mock-legend home-muted">Filled squares are answered; a bookmark marks a flagged question.</p>
        <p className="key-hint" aria-hidden="true">
          Keys: <kbd>1</kbd>–<kbd>4</kbd> to choose · <kbd>Enter</kbd> for the next question · <kbd>F</kbd> to flag
        </p>

        {confirming ? (
          <div className="mock-confirm" role="alert">
            <p>
              {answered < questions.length
                ? `${questions.length - answered} question${questions.length - answered === 1 ? ' is' : 's are'} not answered and will count as wrong.`
                : 'All questions answered.'}{' '}
              Submit now?
            </p>
            <div className="settings-buttons">
              <button type="button" className="primary" onClick={() => onSubmit(responses)}>
                Submit and see results
              </button>
              <button type="button" className="secondary" onClick={() => setConfirming(false)}>
                Keep working
              </button>
            </div>
          </div>
        ) : (
          index + 1 < questions.length && (
            <button type="button" className="link-button mock-submit-early" onClick={() => setConfirming(true)}>
              Submit exam now
            </button>
          )
        )}
      </main>
    </div>
  )
}

function MockResults({
  course,
  stage,
  onRetake,
  onCourse,
  onStart,
  onRead,
}: {
  course: Course
  stage: Extract<Stage, { kind: 'done' }>
  onRetake: () => void
  onCourse: () => void
  onStart: (nodeId: string) => void
  onRead: (nodeId: string) => void
}) {
  const { questions, results, answered } = stage
  const correct = results.filter(Boolean).length
  const score = pct(correct, questions.length)
  const bySkill = course.skills
    .map((id) => {
      const idx = questions.map((q, i) => (q.nodeId === id ? i : -1)).filter((i) => i >= 0)
      return { id, total: idx.length, correct: idx.filter((i) => results[i]).length }
    })
    .filter((s) => s.total > 0)
    .sort((a, b) => a.correct / a.total - b.correct / b.total)

  return (
    <main className="tree courses mock">
      <button type="button" className="link-button back-link" onClick={onCourse}>
        <Icon name="chevron-left" size={18} /> {course.code}
      </button>
      <p className="lesson-branch">{course.code} · Mock exam results</p>
      <h1>
        {score}% · {correct} of {questions.length} correct
      </h1>
      <p className="home-muted">
        +{correct * XP_PER_CORRECT} XP. Your skill accuracy is updated and wrong answers are in your mistakes list; ranks don’t change.
      </p>
      <div className="home-actions">
        <button type="button" className="primary" onClick={onRetake}>
          <Icon name="redo" size={18} /> Take another mock exam
        </button>
        <button type="button" className="secondary" onClick={onCourse}>
          Back to course
        </button>
      </div>

      <section className="course-section" aria-labelledby="mock-skills">
        <h2 className="section-title" id="mock-skills">
          By skill, weakest first
        </h2>
        <ul className="mock-skills">
          {bySkill.map((s) => (
            <li key={s.id} className="course-skill">
              <span className="course-skill-body">
                <span className="course-skill-title">
                  <RichText text={nodeById.get(s.id)!.title} />
                </span>
                <span className="course-skill-status">
                  {s.correct}/{s.total} correct · {pct(s.correct, s.total)}%
                </span>
                <span className="home-bar" aria-hidden="true">
                  <span style={{ width: `${pct(s.correct, s.total)}%` }} />
                </span>
              </span>
              <span className="course-skill-actions">
                <button type="button" className="secondary" onClick={() => onRead(s.id)} aria-label={`Read the lesson: ${nodeById.get(s.id)!.title}`}>
                  <Icon name="book" size={18} /> Read
                </button>
                <button type="button" className="primary" onClick={() => onStart(s.id)} aria-label={`Practice: ${nodeById.get(s.id)!.title}`}>
                  <Icon name="play" size={18} /> Practice
                </button>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="course-section" aria-labelledby="mock-review">
        <h2 className="section-title" id="mock-review">
          Review your answers
        </h2>
        <ol className="mock-review">
          {questions.map((q, i) => {
            const state = results[i] ? 'correct' : answered[i] ? 'wrong' : 'skipped'
            return (
              <li key={q.id} className={`mock-review-item is-${state}`}>
                <p className="mock-review-status">
                  <Icon name={state === 'correct' ? 'check' : 'x'} size={18} />
                  {state === 'correct' ? 'Correct' : state === 'wrong' ? 'Wrong' : 'Not answered'} ·{' '}
                  <RichText text={nodeById.get(q.nodeId)!.title} />
                </p>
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
            )
          })}
        </ol>
      </section>
    </main>
  )
}
