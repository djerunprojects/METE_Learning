// Installable app support: registers the offline service worker, tells the page when a new version is
// waiting, and keeps the browser's install prompt (Android/desktop Chrome and Edge) for the Settings button.

import { useSyncExternalStore } from 'react'

export interface PwaState {
  /** The offline copy is ready (a service worker controls the page). */
  offlineReady: boolean
  /** A new version has been downloaded and waits for a reload. */
  updateReady: boolean
  /** The browser offered an install prompt we can show. */
  canInstall: boolean
  /** Running as an installed app (home screen / standalone window). */
  installed: boolean
}

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const standalone = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true)

let state: PwaState = { offlineReady: false, updateReady: false, canInstall: false, installed: standalone() }
const listeners = new Set<() => void>()
let installEvent: InstallPromptEvent | null = null
let registration: ServiceWorkerRegistration | null = null
/** Set when the learner taps "Reload": the next change of service worker reloads the page. */
let updating = false

function set(patch: Partial<PwaState>) {
  state = { ...state, ...patch }
  for (const l of listeners) l()
}

export function usePwa(): PwaState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => state,
    () => state,
  )
}

/** True on iPhone and iPad, where installing is done from Safari's Share menu. */
export function isIos(): boolean {
  const ua = navigator.userAgent
  return /iPhone|iPad|iPod/.test(ua) || (ua.includes('Macintosh') && navigator.maxTouchPoints > 1)
}

/** Shows the browser's install dialog. Returns true if the learner installed the app. */
export async function promptInstall(): Promise<boolean> {
  if (!installEvent) return false
  const e = installEvent
  installEvent = null
  set({ canInstall: false })
  await e.prompt()
  const { outcome } = await e.userChoice
  return outcome === 'accepted'
}

/** Switches to the waiting new version and reloads the page. */
export function applyUpdate() {
  const waiting = registration?.waiting
  if (!waiting) {
    window.location.reload()
    return
  }
  updating = true
  waiting.postMessage('skip-waiting')
}

/** Starts everything. Called once from main.tsx; the service worker is only used in production builds. */
export function initPwa() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    installEvent = e as InstallPromptEvent
    set({ canInstall: true })
  })
  window.addEventListener('appinstalled', () => {
    installEvent = null
    set({ canInstall: false, installed: true })
  })

  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
  const sw = navigator.serviceWorker
  // When the new version takes over (after "Reload"), load the page again with it.
  // The first takeover on a first visit just means the offline copy is ready.
  let reloading = false
  sw.addEventListener('controllerchange', () => {
    if (updating && !reloading) {
      reloading = true
      window.location.reload()
    } else set({ offlineReady: true })
  })
  if (sw.controller) set({ offlineReady: true })

  window.addEventListener('load', () => {
    sw.register('./sw.js').then(
      (reg) => {
        // Some environments (e.g. blocked service workers) resolve without a registration.
        if (!reg) return
        registration = reg
        const watch = (worker: ServiceWorker | null) => {
          if (!worker) return
          const check = () => {
            if (worker.state === 'installed' && sw.controller) set({ updateReady: true })
            if (worker.state === 'activated') set({ offlineReady: true })
          }
          check()
          worker.addEventListener('statechange', check)
        }
        watch(reg.waiting)
        watch(reg.installing)
        reg.addEventListener('updatefound', () => watch(reg.installing))
        // Look for a new version whenever the app comes back to the foreground.
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') reg.update().catch(() => undefined)
        })
      },
      () => undefined,
    )
  })
}
