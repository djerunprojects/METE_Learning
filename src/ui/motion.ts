// Small helpers for animations. CSS animations are switched off for reduced motion in index.css;
// JavaScript animations (count-ups) check `prefersReducedMotion` themselves.

import { useEffect, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true

/** Counts from 0 up to `target` with an ease-out curve (shows the final value at once for reduced motion). */
export function useCountUp(target: number, ms = 700): number {
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0))
  useEffect(() => {
    if (prefersReducedMotion()) return
    let raf = 0
    const start = performance.now()
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / ms)
      setValue(Math.round(target * (1 - (1 - k) ** 3)))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, ms])
  return value
}

/** Runs once per key per day: true the first time it is asked today (for one-off celebrations). */
export function firstTimeToday(key: string, day: string): boolean {
  try {
    const k = `mete-learning-celebrated-${key}`
    if (localStorage.getItem(k) === day) return false
    localStorage.setItem(k, day)
    return true
  } catch {
    return false
  }
}
