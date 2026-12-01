import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Icon } from '../../ui/Icon'

/**
 * The chart column of a tool. On phones a "Full screen" button opens the chart over the whole screen (the chart
 * measures its width, so it redraws larger); Close or Escape returns.
 */
export function ChartFrame({ children }: { children: ReactNode }) {
  const [full, setFull] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!full) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFull(false)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    button.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [full])
  return (
    <div className={`explorer-chart${full ? ' is-full' : ''}`} role={full ? 'dialog' : undefined} aria-modal={full || undefined} aria-label={full ? 'Chart, full screen' : undefined}>
      <button ref={button} type="button" className="secondary chart-full-button" onClick={() => setFull(!full)} aria-pressed={full}>
        <Icon name={full ? 'x' : 'maximize'} size={18} /> {full ? 'Close full screen' : 'Full screen'}
      </button>
      {children}
    </div>
  )
}
