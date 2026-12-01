import { describe, expect, it } from 'vitest'
import { emptyProgress, parseProgress } from '../game/progress'
import type { Progress } from '../game/progress'
import type { SyncBackend } from './backend'
import { createSyncEngine, SYNC_META_KEY } from './engine'

/** An in-memory cloud shared by several fake devices. */
function cloud() {
  let stored: string | null = null
  let signedIn = false
  const backend: SyncBackend = {
    currentUser: async () => (signedIn ? { uid: 'u1', name: 'L', email: null } : null),
    signIn: async () => {
      signedIn = true
      return { uid: 'u1', name: 'L', email: null }
    },
    signOut: async () => {
      signedIn = false
    },
    transact: async (_uid, update) => {
      const next = update(stored)
      stored = next
      return next
    },
    remove: async () => {
      stored = null
    },
  }
  return { backend, read: () => (stored ? parseProgress(stored) : null), write: (p: Progress) => (stored = JSON.stringify(p)) }
}

function memoryStorage() {
  const m = new Map<string, string>()
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), m }
}

/** A device: local progress plus an engine wired to it. */
function device(c: ReturnType<typeof cloud>, initial: Partial<Progress> = {}) {
  let local: Progress = { ...emptyProgress(), ...initial }
  const storage = memoryStorage()
  const engine = createSyncEngine({ available: true, loadBackend: async () => c.backend, storage, online: () => true, delayMs: 0 })
  void engine.start({ getLocal: () => local, apply: (p) => (local = p) })
  return {
    engine,
    storage,
    get: () => local,
    /** Earn XP and learn a skill on this device. */
    play(xp: number, skill?: string) {
      local = { ...local, xp: local.xp + xp, ranks: skill ? { ...local.ranks, [skill]: 1 as const } : local.ranks }
    },
  }
}

describe('sync engine', () => {
  it('is off until signed in', async () => {
    const c = cloud()
    const d = device(c)
    await d.engine.syncNow()
    expect(c.read()).toBeNull()
    expect(d.engine.getState().status).toBe('signed-out')
  })

  it('uploads on sign-in and shares progress with a second device', async () => {
    const c = cloud()
    const a = device(c, { xp: 40, ranks: { diffusion: 1 } })
    await a.engine.signIn()
    expect(c.read()?.xp).toBe(40)
    expect(a.engine.getState().status).toBe('synced')

    const b = device(c, { xp: 10, ranks: { 'atomic-bonding': 1 } })
    await b.engine.signIn()
    // First sign-in on b: merge without a base (no double counting, nothing lost).
    expect(b.get().xp).toBe(40)
    expect(b.get().ranks).toEqual({ diffusion: 1, 'atomic-bonding': 1 })
    expect(c.read()?.ranks).toEqual({ diffusion: 1, 'atomic-bonding': 1 })
  })

  it('adds XP earned on two devices between syncs', async () => {
    const c = cloud()
    const a = device(c, { xp: 100 })
    await a.engine.signIn()
    const b = device(c)
    await b.engine.signIn()
    expect(b.get().xp).toBe(100)

    a.play(20)
    b.play(35)
    await a.engine.syncNow()
    await b.engine.syncNow()
    await a.engine.syncNow()
    expect(a.get().xp).toBe(155)
    expect(b.get().xp).toBe(155)
    expect(c.read()?.xp).toBe(155)
  })

  it('does not write when nothing changed', async () => {
    const c = cloud()
    const a = device(c, { xp: 5 })
    await a.engine.signIn()
    let writes = 0
    const t = c.backend.transact
    c.backend.transact = async (uid, update) => t(uid, (cloudJson) => {
      const next = update(cloudJson)
      if (next !== cloudJson) writes++
      return next
    })
    await a.engine.syncNow()
    expect(writes).toBe(0)
  })

  it('keeps changes made while a sync was in flight', async () => {
    const c = cloud()
    const a = device(c, { xp: 100 })
    await a.engine.signIn()
    c.write({ ...emptyProgress(), xp: 130 }) // another device earned 30
    const t = c.backend.transact
    c.backend.transact = async (uid, update) => {
      const r = await t(uid, update)
      a.play(7) // the learner answered a question meanwhile
      c.backend.transact = t
      return r
    }
    await a.engine.syncNow()
    expect(a.get().xp).toBe(137)
    expect(c.read()?.xp).toBe(137)
  })

  it('replace overwrites the cloud (reset or restore) instead of merging', async () => {
    const c = cloud()
    const a = device(c, { xp: 300, ranks: { diffusion: 2 } })
    await a.engine.signIn()
    await a.engine.replace(emptyProgress())
    expect(c.read()?.xp).toBe(0)
    expect(c.read()?.ranks).toEqual({})
  })

  it('leaves unreadable cloud data untouched and reports an error', async () => {
    const c = cloud()
    const a = device(c, { xp: 1 })
    await a.engine.signIn()
    c.backend.transact = async (_uid, update) => update('not json')
    await a.engine.syncNow()
    expect(a.engine.getState().status).toBe('error')
    expect(a.engine.getState().error).toMatch(/could not be read/)
    expect(a.get().xp).toBe(1)
  })

  it('signs out and deletes cloud data on request, keeping local progress', async () => {
    const c = cloud()
    const a = device(c, { xp: 9 })
    await a.engine.signIn()
    await a.engine.deleteCloud()
    expect(c.read()).toBeNull()
    expect(a.engine.getState().status).toBe('signed-out')
    expect(a.storage.m.has(SYNC_META_KEY)).toBe(false)
    expect(a.get().xp).toBe(9)
  })

  it('restores the sign-in on the next visit', async () => {
    const c = cloud()
    const a = device(c, { xp: 3 })
    await a.engine.signIn()
    const engine2 = createSyncEngine({ available: true, loadBackend: async () => c.backend, storage: a.storage, online: () => true })
    let local = a.get()
    await engine2.start({ getLocal: () => local, apply: (p) => (local = p) })
    expect(engine2.getState().status).toBe('synced')
    expect(engine2.getState().user?.uid).toBe('u1')
  })
})
