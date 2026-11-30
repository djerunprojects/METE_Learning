// Loads the question bank and lesson cards on demand, once. A failed load can be retried.

export type Bank = typeof import('./bank')

let pending: Promise<Bank> | null = null
let loaded: Bank | null = null

export function loadBank(): Promise<Bank> {
  if (loaded) return Promise.resolve(loaded)
  if (!pending)
    pending = import('./bank').then(
      (b) => (loaded = b),
      (e: unknown) => {
        pending = null
        throw e
      },
    )
  return pending
}

/** The bank if it has already loaded, else null. */
export function getBank(): Bank | null {
  return loaded
}
