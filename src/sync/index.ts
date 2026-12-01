// The app's sync engine. Firebase (or, in screen tests, a local fake) is loaded only when sync is used.

import { firebaseConfig } from './config'
import { createSyncEngine } from './engine'

export { useSyncState } from './engine'
export type { SyncState, SyncStatus } from './engine'

const testMode = (() => {
  try {
    return localStorage.getItem('mete-learning-test-sync') === '1'
  } catch {
    return false
  }
})()

const storage = {
  getItem: (k: string) => {
    try {
      return localStorage.getItem(k)
    } catch {
      return null
    }
  },
  setItem: (k: string, v: string) => localStorage.setItem(k, v),
  removeItem: (k: string) => localStorage.removeItem(k),
}

export const sync = createSyncEngine({
  available: testMode || firebaseConfig !== null,
  loadBackend: async () =>
    testMode ? (await import('./testBackend')).createTestBackend() : (await import('./firebase')).createFirebaseBackend(firebaseConfig!),
  storage,
})
