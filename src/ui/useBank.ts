import { useEffect, useState } from 'react'
import { getBank, loadBank } from '../content/loader'
import type { Bank } from '../content/loader'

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
      setError(null)
      setAttempt((a) => a + 1)
    },
  }
}
