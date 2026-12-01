// Sync across devices: keeps this browser's progress and the copy in the learner's account in step.
// The app gives the engine two callbacks (read local progress, apply merged progress) and tells it when progress
// changes; the engine signs in, merges (game/sync.ts) and uploads in the background. Firebase is loaded only once
// sync is used, so the start-up bundle stays small.

import { useSyncExternalStore } from 'react'
import { parseProgress } from '../game/progress'
import type { Progress } from '../game/progress'
import { mergeProgress, sameProgress, stableJson } from '../game/sync'
import type { SyncBackend, SyncUser } from './backend'

export type SyncStatus = 'signed-out' | 'signing-in' | 'syncing' | 'synced' | 'offline' | 'error'

export interface SyncState {
  /** Sync is set up for this site (a Firebase config exists, or the test backend is on). */
  available: boolean
  status: SyncStatus
  user: SyncUser | null
  /** Time of the last successful sync (ms since epoch). */
  lastSynced: number | null
  error: string | null
}

/** What this device remembers between visits: who is signed in and the progress both sides agreed on last. */
interface Meta {
  uid: string
  user: SyncUser
  /** Progress JSON at the last successful sync (the merge base), or null before the first. */
  base: string | null
  lastSynced: number | null
}

export const SYNC_META_KEY = 'mete-learning-sync'
/** Wait this long after a change before uploading (changes in a quiz come in bursts). */
export const SYNC_DELAY_MS = 4000

export interface EngineOptions {
  available: boolean
  loadBackend: () => Promise<SyncBackend>
  storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>
  online?: () => boolean
  delayMs?: number
}

export function createSyncEngine(opts: EngineOptions) {
  const online = opts.online ?? (() => typeof navigator === 'undefined' || navigator.onLine !== false)
  const delay = opts.delayMs ?? SYNC_DELAY_MS
  let state: SyncState = { available: opts.available, status: 'signed-out', user: null, lastSynced: null, error: null }
  const listeners = new Set<() => void>()
  let backend: SyncBackend | null = null
  let getLocal: (() => Progress) | null = null
  let apply: ((p: Progress) => void) | null = null
  let timer: ReturnType<typeof setTimeout> | null = null
  let running: Promise<void> | null = null
  let again = false

  const set = (patch: Partial<SyncState>) => {
    state = { ...state, ...patch }
    for (const l of listeners) l()
  }

  const readMeta = (): Meta | null => {
    try {
      const raw = opts.storage.getItem(SYNC_META_KEY)
      return raw ? (JSON.parse(raw) as Meta) : null
    } catch {
      return null
    }
  }
  const writeMeta = (m: Meta | null) => {
    try {
      if (m) opts.storage.setItem(SYNC_META_KEY, JSON.stringify(m))
      else opts.storage.removeItem(SYNC_META_KEY)
    } catch {
      // Storage blocked: sync still works for this visit.
    }
  }

  const getBackend = async () => (backend ??= await opts.loadBackend())

  /** One round: read the cloud copy, merge it with this device, store the result on both sides. */
  async function round(): Promise<void> {
    const meta = readMeta()
    if (!meta || !getLocal || !apply) return
    if (!online()) {
      set({ status: 'offline', error: null })
      return
    }
    set({ status: 'syncing', error: null })
    const b = await getBackend()
    const local = getLocal()
    const base = meta.base ? parseProgress(meta.base) : null
    let merged = local
    const stored = await b.transact(meta.uid, (cloudJson) => {
      if (cloudJson === null) merged = local
      else {
        let cloud: Progress
        try {
          cloud = parseProgress(cloudJson)
        } catch {
          throw new Error('The progress saved in your account could not be read, so it was left untouched.')
        }
        merged = mergeProgress(local, cloud, base)
      }
      const next = stableJson(merged)
      // Unchanged data: return the stored text so nothing is written.
      return cloudJson !== null && sameProgress(parseProgress(cloudJson), merged) ? cloudJson : next
    })
    // The cloud now holds `merged`: that is the new base.
    const lastSynced = Date.now()
    writeMeta({ ...meta, base: stored, lastSynced })
    // If the learner changed something while we were waiting, keep those changes: add what changed since `local`
    // on top of the merged result, and upload again.
    const current = getLocal()
    let result = merged
    if (!sameProgress(current, local)) {
      result = mergeProgress(current, merged, local)
      again = true
    }
    if (!sameProgress(result, current)) apply(result)
    set({ status: 'synced', lastSynced, error: null })
  }

  /** Runs sync rounds until nothing changed in between; only one at a time. */
  function syncNow(): Promise<void> {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    if (running) {
      again = true
      return running
    }
    running = (async () => {
      try {
        let n = 0
        do {
          again = false
          await round()
        } while (again && ++n < 3)
      } catch (e) {
        set({ status: online() ? 'error' : 'offline', error: (e as Error).message })
      } finally {
        running = null
      }
    })()
    return running
  }

  return {
    getState: () => state,
    subscribe(l: () => void) {
      listeners.add(l)
      return () => {
        listeners.delete(l)
      }
    },

    /** Called once by the app. Restores an earlier sign-in (loading Firebase only then) and syncs. */
    async start(callbacks: { getLocal: () => Progress; apply: (p: Progress) => void }) {
      getLocal = callbacks.getLocal
      apply = callbacks.apply
      if (!opts.available) return
      const meta = readMeta()
      if (!meta) return
      set({ user: meta.user, lastSynced: meta.lastSynced, status: 'syncing' })
      try {
        const user = await (await getBackend()).currentUser()
        if (!user || user.uid !== meta.uid) {
          writeMeta(null)
          set({ status: 'signed-out', user: null, lastSynced: null })
          return
        }
        set({ user })
      } catch (e) {
        set({ status: online() ? 'error' : 'offline', error: (e as Error).message })
        return
      }
      await syncNow()
    },

    async signIn() {
      if (!opts.available) return
      set({ status: 'signing-in', error: null })
      try {
        const user = await (await getBackend()).signIn()
        const old = readMeta()
        // A different account than last time: start from no base (merge, never overwrite).
        writeMeta({ uid: user.uid, user, base: old?.uid === user.uid ? old.base : null, lastSynced: null })
        set({ user })
      } catch (e) {
        set({ status: 'signed-out', error: (e as Error).message })
        return
      }
      await syncNow()
    },

    async signOut() {
      if (timer) clearTimeout(timer)
      try {
        await (await getBackend()).signOut()
      } finally {
        writeMeta(null)
        set({ status: 'signed-out', user: null, lastSynced: null, error: null })
      }
    },

    /** Deletes the copy in the account, then signs out. Progress on this device is kept. */
    async deleteCloud() {
      const meta = readMeta()
      if (!meta) return
      try {
        await (await getBackend()).remove(meta.uid)
      } catch (e) {
        set({ status: 'error', error: (e as Error).message })
        throw e
      }
      await this.signOut()
    },

    /**
     * Replaces the copy in the account with this progress (after a restore from a file or a reset), instead of
     * merging. Without this, a reset would be undone by the next merge.
     */
    async replace(p: Progress) {
      const meta = readMeta()
      if (!meta) return
      if (!online()) {
        // Next time, merge as if never synced: nothing is lost, and the reset/restore applies locally.
        writeMeta({ ...meta, base: null })
        set({ status: 'offline' })
        return
      }
      try {
        set({ status: 'syncing', error: null })
        const json = stableJson(p)
        await (await getBackend()).transact(meta.uid, () => json)
        const lastSynced = Date.now()
        writeMeta({ ...meta, base: json, lastSynced })
        set({ status: 'synced', lastSynced })
      } catch (e) {
        set({ status: online() ? 'error' : 'offline', error: (e as Error).message })
      }
    },

    /** Progress changed on this device: upload after a short pause. */
    changed(p: Progress) {
      const meta = readMeta()
      if (!meta || !opts.available) return
      if (meta.base && sameProgress(parseProgress(meta.base), p)) return
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => void syncNow(), delay)
    },

    syncNow,
  }
}

export type SyncEngine = ReturnType<typeof createSyncEngine>

export function useSyncState(engine: SyncEngine): SyncState {
  return useSyncExternalStore(engine.subscribe, engine.getState, engine.getState)
}
