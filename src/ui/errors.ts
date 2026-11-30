import { STORAGE_KEY } from '../game/progress'

/** True for errors caused by a file that failed to download (offline, or a new version was deployed). */
export function isLoadError(e: unknown): boolean {
  const msg = e instanceof Error ? `${e.name} ${e.message}` : String(e)
  return /dynamically imported module|Importing a module script failed|ChunkLoadError|Failed to fetch|error loading dynamically|Load failed/i.test(msg)
}

/** Downloads the saved progress exactly as stored, without parsing it (works even if the app is broken). */
export function downloadRawBackup(key: string = STORAGE_KEY, name = 'mete-progress-backup') {
  let raw: string | null = null
  try {
    raw = localStorage.getItem(key)
  } catch {
    raw = null
  }
  if (!raw) return false
  const blob = new Blob([raw], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${name}-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
  return true
}
