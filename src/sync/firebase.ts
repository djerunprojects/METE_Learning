// Firebase implementation of the sync backend: Google sign-in and one Firestore document per user
// (users/{uid}: { progress: JSON text, updatedAt, version }). Loaded only when sync is used.

import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut as fbSignOut } from 'firebase/auth'
import type { User } from 'firebase/auth'
import { deleteDoc, doc, getFirestore, runTransaction, serverTimestamp } from 'firebase/firestore/lite'
import type { SyncBackend, SyncUser } from './backend'
import type { FirebaseWebConfig } from './config'

const toUser = (u: User): SyncUser => ({ uid: u.uid, name: u.displayName, email: u.email })

/** Friendlier messages for the errors a learner can run into. */
function explain(e: unknown): Error {
  const code = (e as { code?: string })?.code ?? ''
  if (code === 'auth/popup-blocked')
    return new Error('The sign-in window was blocked. Allow pop-ups for this site, or open the site in your browser and try again.')
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return new Error('Sign-in was cancelled.')
  if (code === 'auth/unauthorized-domain') return new Error('Sign-in is not allowed on this address yet (Firebase authorized domains).')
  if (code === 'auth/network-request-failed' || code === 'unavailable') return new Error('No connection. Your progress will sync when you are back online.')
  if (code === 'permission-denied') return new Error('The cloud refused access to your progress. Try signing out and in again.')
  return e instanceof Error ? e : new Error(String(e))
}

export function createFirebaseBackend(config: FirebaseWebConfig): SyncBackend {
  const app = initializeApp(config)
  const auth = getAuth(app)
  const db = getFirestore(app)
  const ref = (uid: string) => doc(db, 'users', uid)

  return {
    async currentUser() {
      await auth.authStateReady()
      return auth.currentUser ? toUser(auth.currentUser) : null
    },
    async signIn() {
      try {
        const provider = new GoogleAuthProvider()
        provider.setCustomParameters({ prompt: 'select_account' })
        return toUser((await signInWithPopup(auth, provider)).user)
      } catch (e) {
        throw explain(e)
      }
    },
    async signOut() {
      await fbSignOut(auth)
    },
    async transact(uid, update) {
      try {
        return await runTransaction(db, async (tx) => {
          const snap = await tx.get(ref(uid))
          const cloud = snap.exists() ? ((snap.data().progress as string | undefined) ?? null) : null
          const next = update(cloud)
          if (next !== cloud) tx.set(ref(uid), { progress: next, updatedAt: serverTimestamp(), version: 1 })
          return next
        })
      } catch (e) {
        throw explain(e)
      }
    },
    async remove(uid) {
      try {
        await deleteDoc(ref(uid))
      } catch (e) {
        throw explain(e)
      }
    },
  }
}
