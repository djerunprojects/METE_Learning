import { useEffect, useRef, useState } from 'react'
import { courses } from '../content/courses'
import { DAILY_GOALS } from '../game/progress'
import type { DailyGoal } from '../game/progress'
import { Icon } from '../ui/Icon'

/** First visit only: what the app is, optional courses, daily goal. Every step can be skipped. */
export default function Welcome({ onDone }: { onDone: (choice: { courses: string[]; goal: DailyGoal } | null) => void }) {
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState<string[]>([])
  const [goal, setGoal] = useState<DailyGoal>(3)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    box.current?.querySelector<HTMLElement>('h1')?.focus()
  }, [step])
  // A modal: everything behind it is unreachable until it closes.
  useEffect(() => {
    const behind = [...document.querySelectorAll<HTMLElement>('#root > *')].filter((e) => !e.contains(box.current))
    behind.forEach((e) => e.setAttribute('inert', ''))
    return () => behind.forEach((e) => e.removeAttribute('inert'))
  }, [])
  const must = courses.filter((c) => c.kind === 'must')
  const toggle = (id: string) => setPicked((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]))
  const dots = (
    <div className="welcome-dots" aria-label={`Step ${step + 1} of 3`}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i === step ? 'is-on' : ''} />
      ))}
    </div>
  )

  return (
    <div className="welcome-overlay">
      <div className="welcome" ref={box} role="dialog" aria-modal="true" aria-labelledby="welcome-title">
        <div className="welcome-top">
          {dots}
          <button type="button" className="link-button" onClick={() => onDone(null)}>
            Skip
          </button>
        </div>

        {step === 0 && (
          <>
            <p className="lesson-branch">Welcome</p>
            <h1 id="welcome-title" tabIndex={-1}>
              Learn materials engineering, one skill at a time
            </h1>
            <ul className="welcome-points">
              <li>
                <Icon name="tree" size={20} /> A skill tree from atomic bonding to failure analysis, with short lessons and practice
              </li>
              <li>
                <Icon name="star" size={20} /> XP, levels and two ranks per skill: Learned and Mastered
              </li>
              <li>
                <Icon name="book" size={20} /> A Library, 12 interactive tools and real case studies
              </li>
            </ul>
            <button type="button" className="primary" onClick={() => setStep(1)}>
              Next <Icon name="arrow-right" size={18} />
            </button>
          </>
        )}

        {step === 1 && (
          <>
            <p className="lesson-branch">Optional</p>
            <h1 id="welcome-title" tabIndex={-1}>
              Taking METU METE courses?
            </h1>
            <p className="home-muted">Pick the ones you are taking to follow them on Home. You can change this anytime in Course paths.</p>
            <div className="welcome-courses">
              {[1, 2, 3, 4].map((y) => (
                <fieldset key={y}>
                  <legend>Year {y}</legend>
                  {must
                    .filter((c) => c.year === y)
                    .map((c) => (
                      <label key={c.id} className="tool-check">
                        <input type="checkbox" checked={picked.includes(c.id)} onChange={() => toggle(c.id)} />
                        <span>
                          <strong>{c.code}</strong> {c.name}
                        </span>
                      </label>
                    ))}
                </fieldset>
              ))}
            </div>
            <button type="button" className="primary" onClick={() => setStep(2)}>
              {picked.length ? `Next (${picked.length} chosen)` : 'Next'} <Icon name="arrow-right" size={18} />
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <p className="lesson-branch">Daily goal</p>
            <h1 id="welcome-title" tabIndex={-1}>
              How much a day?
            </h1>
            <p className="home-muted">Sessions per day: a lesson, a review or a case study each count as one.</p>
            <div className="segmented" role="radiogroup" aria-label="Sessions per day">
              {DAILY_GOALS.map((g) => (
                <button key={g} type="button" role="radio" aria-checked={goal === g} className={goal === g ? 'is-active' : ''} onClick={() => setGoal(g)}>
                  {g} a day
                </button>
              ))}
            </div>
            <button type="button" className="primary" onClick={() => onDone({ courses: picked, goal })}>
              <Icon name="play" size={18} /> Start learning
            </button>
          </>
        )}
      </div>
    </div>
  )
}
