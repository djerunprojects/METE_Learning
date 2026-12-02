import { useState } from 'react'
import { PhotoFigure } from '../ui/PhotoFigure'
import { entryById } from '../content/library'
import { caseStudies } from '../content/library/cases'
import type { CaseStudy } from '../content'
import { shuffle } from '../game/lesson'
import { CASE_XP } from '../game/progress'
import { LessonText } from '../ui/LessonText'
import { RegionDiagram } from '../ui/RegionDiagram'
import { RichText } from '../ui/RichText'
import { Icon } from '../ui/Icon'
import { usePageTitle } from '../ui/pageTitle'

/** List of all case studies, with a ✓ on finished ones. */
export function CaseList({ done, onOpen }: { done: string[]; onOpen: (id: string) => void }) {
  const finished = caseStudies.filter((c) => done.includes(c.id)).length
  return (
    <main className="library">
      <h1>Case studies</h1>
      <p className="skills-intro">
        Work through real-style investigations step by step. Each case gives <strong>{CASE_XP} XP</strong> the first time you finish it.{' '}
        <strong>
          {finished}/{caseStudies.length} finished.
        </strong>
      </p>
      <ul className="chapter-list">
        {caseStudies.map((c) => {
          const isDone = done.includes(c.id)
          return (
            <li key={c.id}>
              <button type="button" className={`chapter-link${isDone ? ' is-read' : ''}`} onClick={() => onOpen(c.id)}>
                <span className="lesson-branch">
                  {c.kind === 'failure' ? 'Failure investigation' : 'Material selection'} · {c.steps.length} steps
                </span>
                <span className="chapter-link-title">
                  <RichText text={c.title} />
                  {isDone && (
                    <span className="read-mark">
                      {' '}
                      <Icon name="check" size={16} />
                    </span>
                  )}
                </span>
                <span className="chapter-link-summary">
                  <RichText text={c.summary} />
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </main>
  )
}

type Phase = { name: 'intro' } | { name: 'step'; index: number; chosen: number | null } | { name: 'end'; xp: number }

/** Plays one case: intro, then each step's evidence and choice, then the conclusion. */
export function CasePlayer({
  study,
  onComplete,
  onBack,
  onOpenChapter,
}: {
  study: CaseStudy
  /** Records the finished case; returns the XP awarded (0 when already finished before). */
  onComplete: (id: string) => number
  onBack: () => void
  onOpenChapter: (id: string) => void
}) {
  usePageTitle(study.title)
  const [phase, setPhase] = useState<Phase>({ name: 'intro' })
  const [orders] = useState(() => study.steps.map((s) => shuffle(s.options.map((_, i) => i))))
  const [results, setResults] = useState<boolean[]>([])
  const total = study.steps.length

  const top = (
    <>
      <button type="button" className="link-button back-link" onClick={onBack}>
        <Icon name="chevron-left" size={18} />Case studies
      </button>
      <p className="lesson-node">
        {study.kind === 'failure' ? 'Failure investigation' : 'Material selection'}
        {phase.name === 'step' && ` · Step ${phase.index + 1} of ${total}`}
      </p>
      <h1>
        <RichText text={study.title} />
      </h1>
      <div className="case-progress" aria-hidden="true">
        {study.steps.map((_, i) => (
          <span
            key={i}
            className={
              i < results.length ? (results[i] ? 'is-right' : 'is-wrong') : phase.name === 'step' && i === phase.index ? 'is-current' : ''
            }
          />
        ))}
      </div>
    </>
  )

  if (phase.name === 'intro')
    return (
      <main className="library chapter case">
        {top}
        <div className="case-card">
          <div className="reader-text">
            <LessonText body={study.intro} />
          </div>
        </div>
        <button type="button" className="primary case-next" onClick={() => setPhase({ name: 'step', index: 0, chosen: null })}>
          Start the investigation
        </button>
      </main>
    )

  if (phase.name === 'end') {
    const right = results.filter(Boolean).length
    return (
      <main className="library chapter case">
        {top}
        <div className="case-card case-conclusion">
          <p className="case-score">
            {right}/{total} steps right · {phase.xp > 0 ? `+${phase.xp} XP` : 'Already finished before (no extra XP)'}
          </p>
          <h2>
            <RichText text={study.conclusion.title} />
          </h2>
          <div className="reader-text">
            <LessonText body={study.conclusion.body} />
          </div>
          <h3>Lessons</h3>
          <ul className="key-points">
            {study.conclusion.lessons.map((l) => (
              <li key={l}>
                <RichText text={l} />
              </li>
            ))}
          </ul>
        </div>
        <section className="chapter-section">
          <h2>Read more</h2>
          <ul className="related-materials">
            {study.chapters.map((c) => (
              <li key={c}>
                <button type="button" className="related-chip is-chapter" onClick={() => onOpenChapter(c)}>
                  {entryById.get(c)?.title}
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="chapter-section chapter-sources">
          <h2>Sources</h2>
          <ul>
            {study.sources.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="chapter-hint">A composite teaching case based on typical failures described in these sources.</p>
        </section>
        <button type="button" className="primary case-next" onClick={onBack}>
          Back to case studies
        </button>
      </main>
    )
  }

  const step = study.steps[phase.index]
  const chosen = phase.chosen
  const answered = chosen !== null
  const correctIndex = step.options.findIndex((o) => o.correct)
  const last = phase.index + 1 >= total

  const choose = (i: number) => {
    if (answered) return
    setPhase({ ...phase, chosen: i })
    setResults((r) => [...r, step.options[i].correct])
    // Bring the feedback card into view once it has rendered.
    window.setTimeout(() => document.querySelector('.case .feedback')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50)
  }

  const next = () => {
    if (!last) {
      setPhase({ name: 'step', index: phase.index + 1, chosen: null })
      window.scrollTo(0, 0)
      return
    }
    setPhase({ name: 'end', xp: onComplete(study.id) })
    window.scrollTo(0, 0)
  }

  return (
    <main className="library chapter case" key={phase.index}>
      {top}
      <div className="case-card">
        <p className="case-label">Evidence</p>
        <div className="reader-text">
          <LessonText body={step.evidence} />
        </div>
        {step.diagram && <RegionDiagram diagram={step.diagram} selected={null} onSelect={() => {}} checked={false} answer="" chart />}
        {step.photo && <PhotoFigure id={step.photo} />}
      </div>
      <h2 className="case-question">
        <RichText text={step.question} />
      </h2>
      <div className="choices" role="radiogroup">
        {orders[phase.index].map((i) => {
          const o = step.options[i]
          let state = ''
          if (answered) state = i === correctIndex ? (i === chosen ? 'is-correct' : 'is-missed') : i === chosen ? 'is-wrong' : 'is-dim'
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={i === chosen}
              className={`choice ${state}`}
              disabled={answered}
              onClick={() => choose(i)}
            >
              <span className="choice-label">
                <RichText text={o.text} />
              </span>
            </button>
          )
        })}
      </div>
      {answered && (
        <div className={`feedback ${step.options[chosen].correct ? 'is-correct' : 'is-wrong'}`} role="status">
          <div className="feedback-title">
            <Icon name={step.options[chosen].correct ? 'check' : 'x'} /> {step.options[chosen].correct ? 'Good call' : 'Not the best choice'}
          </div>
          <p className="feedback-text">
            <RichText text={step.options[chosen].feedback} />
          </p>
          {!step.options[chosen].correct && (
            <p className="feedback-text">
              <strong>Better:</strong> <RichText text={step.options[correctIndex].text} />. <RichText text={step.options[correctIndex].feedback} />
            </p>
          )}
          <button type="button" className="primary feedback-next" onClick={next}>
            {last ? 'See the conclusion' : 'Next step'}
          </button>
        </div>
      )}
    </main>
  )
}
