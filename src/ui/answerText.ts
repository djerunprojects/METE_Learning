// Questions and their correct answers written out as text, for review lists (mock exam, results recap).

import { diagrams } from '../content'
import type { Question } from '../content'

const TREND_TEXT = { increases: 'Increases', decreases: 'Decreases', no_change: 'No change', depends: 'It depends' } as const

/** The correct answer written out, for the review after the exam. */
export function answerText(q: Question): string {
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
export function questionLine(q: Question): string {
  if (q.type === 'trend') return `${q.prompt} If ${q.change}, what happens to ${q.target}?`
  if (q.type === 'cause_effect') return `${q.prompt} ${q.scenario}`
  return q.prompt
}

