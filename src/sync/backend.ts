// What the sync engine needs from a cloud service. Implemented by Firebase (firebase.ts) and by a local fake used in
// screen tests (testBackend.ts).

export interface SyncUser {
  uid: string
  name: string | null
  email: string | null
}

export interface SyncBackend {
  /** The user still signed in from an earlier visit, or null. */
  currentUser(): Promise<SyncUser | null>
  /** Opens the Google sign-in window. Rejects if the learner closes it or it is blocked. */
  signIn(): Promise<SyncUser>
  signOut(): Promise<void>
  /**
   * Reads the stored progress (JSON, or null when there is none), passes it to `update`, and stores what `update`
   * returns, all in one transaction (retried if another device writes at the same time). `update` returning the
   * same text skips the write. Resolves with the stored text.
   */
  transact(uid: string, update: (cloud: string | null) => string): Promise<string>
  /** Deletes the stored progress. */
  remove(uid: string): Promise<void>
}
