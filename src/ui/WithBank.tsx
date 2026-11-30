import type { ReactNode } from 'react'
import type { Bank } from '../content/loader'
import { ErrorPanel, Loading } from './ErrorBoundary'
import { useBank } from './useBank'

/** Renders its children once the question bank is ready, with a loading and a retry screen. */
export function WithBank({ children, onHome }: { children: (bank: Bank) => ReactNode; onHome: () => void }) {
  const { bank, error, retry } = useBank()
  if (error) return <ErrorPanel error={error} onRetry={retry} onHome={onHome} />
  if (!bank) return <Loading label="Loading questions…" />
  return <>{children(bank)}</>
}
