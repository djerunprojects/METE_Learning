// A fake cloud for screen tests: turned on with localStorage['mete-learning-test-sync'] = '1'. The "cloud" copy is
// kept in localStorage['mete-learning-test-cloud'], so a test can play a second device by editing it.

import type { SyncBackend } from './backend'

export const TEST_SYNC_KEY = 'mete-learning-test-sync'
export const TEST_CLOUD_KEY = 'mete-learning-test-cloud'
const SIGNED_IN_KEY = 'mete-learning-test-signed-in'
const USER = { uid: 'test-user', name: 'Test Learner', email: 'learner@example.com' }

export function createTestBackend(): SyncBackend {
  return {
    async currentUser() {
      return localStorage.getItem(SIGNED_IN_KEY) ? USER : null
    },
    async signIn() {
      localStorage.setItem(SIGNED_IN_KEY, '1')
      return USER
    },
    async signOut() {
      localStorage.removeItem(SIGNED_IN_KEY)
    },
    async transact(_uid, update) {
      const cloud = localStorage.getItem(TEST_CLOUD_KEY)
      const next = update(cloud)
      if (next !== cloud) localStorage.setItem(TEST_CLOUD_KEY, next)
      return next
    },
    async remove() {
      localStorage.removeItem(TEST_CLOUD_KEY)
    },
  }
}
