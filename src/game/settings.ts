// Device settings (appearance). Saved separately from learning progress, and not part of backups.

export type ThemeSetting = 'system' | 'light' | 'dark'
export type TextSize = 'normal' | 'large' | 'larger'

export interface Settings {
  theme: ThemeSetting
  textSize: TextSize
}

export const SETTINGS_KEY = 'mete-learning-settings'
export const defaultSettings: Settings = { theme: 'system', textSize: 'normal' }

const THEMES: ThemeSetting[] = ['system', 'light', 'dark']
const SIZES: TextSize[] = ['normal', 'large', 'larger']

/** Validates saved settings; anything unknown falls back to the defaults. */
export function parseSettings(json: string | null): Settings {
  try {
    const raw: unknown = json ? JSON.parse(json) : null
    if (typeof raw !== 'object' || raw === null) return { ...defaultSettings }
    const r = raw as Record<string, unknown>
    return {
      theme: THEMES.includes(r.theme as ThemeSetting) ? (r.theme as ThemeSetting) : defaultSettings.theme,
      textSize: SIZES.includes(r.textSize as TextSize) ? (r.textSize as TextSize) : defaultSettings.textSize,
    }
  } catch {
    return { ...defaultSettings }
  }
}

export function loadSettings(): Settings {
  try {
    return parseSettings(localStorage.getItem(SETTINGS_KEY))
  } catch {
    return { ...defaultSettings }
  }
}

export function saveSettings(s: Settings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s))
  } catch {
    // Storage blocked: settings last for this visit only.
  }
}

/** Applies the settings to the page: data attributes on <html> drive the CSS tokens. */
export function applySettings(s: Settings, root: HTMLElement = document.documentElement): void {
  if (s.theme === 'system') delete root.dataset.theme
  else root.dataset.theme = s.theme
  if (s.textSize === 'normal') delete root.dataset.text
  else root.dataset.text = s.textSize
}
