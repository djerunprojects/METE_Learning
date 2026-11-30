import { useEffect, useState } from 'react'
import { getBank, loadBank } from '../content/loader'
import type { Bank } from '../content/loader'
import { isLoadError } from './errors'

/** The question bank: loads it if needed; a failed load can be retried. */
export function useBank() {
  const [bank, setBank] = useState<Bank | null>(getBank)
  const [error, setError] = useState<unknown>(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (bank) return
    let live = true
    loadBank().then(
      (b) => live && setBank(b),
      (e: unknown) => live && setError(e),
    )
    return () => {
      live = false
    }
  }, [bank, attempt])
  return {
    bank,
    error,
    retry: () => {
      // Browsers remember a module that failed to download, so a fresh page is the reliable retry.
      // The address keeps the learner on the same screen.
      if (isLoadError(error)) {
        window.location.reload()
        return
      }
      setError(null)
      setAttempt((a) => a + 1)
    },
  }
}
