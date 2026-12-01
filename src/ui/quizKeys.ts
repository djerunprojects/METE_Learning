// Keyboard shortcuts for quizzes: 1–9 picks an answer, Enter checks or continues, plus screen-specific extras
// (e.g. F to flag in a mock exam). Typing in a field, or Enter on a focused button, keeps the normal behavior.

import { useEffect } from 'react'

export function useQuizKeys(getScope: () => HTMLElement | null, extra: { enter?: () => boolean; keys?: Record<string, () => void> } = {}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const target = e.target as HTMLElement
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable) return
      const scope = getScope()
      if (!scope) return

      if (/^[1-9]$/.test(e.key)) {
        // Numbers follow the visible order of the options (placed ordering items keep their number).
        const options = scope.querySelectorAll<HTMLButtonElement>('.choices > .choice')
        const option = options[Number(e.key) - 1]
        if (option && !option.disabled) {
          e.preventDefault()
          option.click()
          option.focus({ preventScroll: true })
        }
        return
      }

      if (e.key === 'Enter') {
        // A focused button (an answer, Continue…) already reacts to Enter by itself.
        if (target.tagName === 'BUTTON' && !target.classList.contains('choice')) return
        const next = scope.querySelector<HTMLButtonElement>('.submit-row .primary:not(:disabled), .feedback-next')
        if (next) {
          e.preventDefault()
          next.click()
          return
        }
        if (extra.enter?.()) e.preventDefault()
        return
      }

      const handler = extra.keys?.[e.key.toLowerCase()]
      if (handler) {
        e.preventDefault()
        handler()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
}
