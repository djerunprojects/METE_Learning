// The Library chapter opened last on this device, for the "Continue reading" card on Home.

const KEY = 'mete-learning-last-chapter'

export function saveLastChapter(id: string) {
  try {
    localStorage.setItem(KEY, id)
  } catch {
    // Not critical.
  }
}

export function loadLastChapter(): string | null {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

/** Minutes to read a text at about 200 words a minute (at least 1). */
export function readingMinutes(texts: string[]): number {
  const words = texts.join(' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}
