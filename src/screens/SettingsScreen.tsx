import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { CORRUPT_KEY, DAILY_GOALS, hasUnreadableSave } from '../game/progress'
import { downloadRawBackup } from '../ui/errors'
import type { DailyGoal, Progress } from '../game/progress'
import type { Settings, TextSize, ThemeSetting } from '../game/settings'
import { Icon } from '../ui/Icon'
import { isIos, promptInstall, usePwa } from '../ui/pwa'

export const APP_VERSION = '1.7'

/** Newest first. Short notes shown under About. */
const WHATS_NEW: { version: string; items: string[] }[] = [
  {
    version: '1.7',
    items: [
      'Course paths: every METU METE course linked to its skills, with exam practice and My courses on Home.',
      'Install the app on your phone or computer; it works offline.',
      '11 new skills, 2,870 questions, five lesson cards per skill, 20 case studies and 100 fun facts.',
    ],
  },
  {
    version: '1.6',
    items: [
      'New tools: stress–strain explorer, unit cells and Miller indices, diffusion and carburizing, composite designer.',
      'Tools and Case studies have their own tabs.',
    ],
  },
  {
    version: '1.5',
    items: ['Back button, bookmarks and shareable links for every page.', 'Faster start-up, crash protection and automatic screen tests.'],
  },
  {
    version: '1.4',
    items: [
      'Search everything from the header.',
      'Tools: compare materials, a material selection chart, a phase diagram explorer and a TTT/CCT explorer.',
      'Achievements: badges for learning, practice, streaks, reading and exploring.',
      'Settings: theme, text size, daily goal and your data in one place.',
    ],
  },
  { version: '1.3', items: ['Home page with daily goal, fun facts and daily picks.', 'Editorial Grid design.'] },
  { version: '1.2', items: ['Case studies, 100 landmark papers and the A–Z glossary.'] },
  { version: '1.1', items: ['Library with chapter summaries and a 200-material encyclopedia.'] },
]

function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; label: string; icon?: string }[]
  onChange: (v: T) => void
}) {
  return (
    <div className="segmented settings-segmented" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          className={value === o.value ? 'is-active' : ''}
          onClick={() => onChange(o.value)}
        >
          {o.icon && <Icon name={o.icon} size={18} />}
          {o.label}
        </button>
      ))}
    </div>
  )
}

function Row({ title, help, children }: { title: string; help?: string; children: ReactNode }) {
  return (
    <div className="settings-row">
      <div className="settings-row-text">
        <h3>{title}</h3>
        {help && <p>{help}</p>}
      </div>
      <div className="settings-row-control">{children}</div>
    </div>
  )
}

/** Install on the home screen, and whether the offline copy is ready. */
function InstallSection() {
  const pwa = usePwa()
  const [note, setNote] = useState<string | null>(null)
  const ios = isIos()
  return (
    <section className="settings-section" aria-labelledby="set-install">
      <h2 className="section-title" id="set-install">
        Install the app
      </h2>
      <Row
        title={pwa.installed ? 'Installed' : 'Add METE Learning to your home screen'}
        help={
          pwa.installed
            ? 'You are using the installed app. It opens full screen and works without internet.'
            : 'Open it like any other app, full screen, and study without internet: lessons, questions and the Library are all stored on your device.'
        }
      >
        {!pwa.installed && pwa.canInstall && (
          <button
            type="button"
            className="primary"
            onClick={async () => setNote((await promptInstall()) ? 'Installed. Find METE Learning on your home screen.' : null)}
          >
            <Icon name="download" size={18} /> Install
          </button>
        )}
      </Row>
      {!pwa.installed && !pwa.canInstall && (
        <ol className="install-steps">
          {ios ? (
            <>
              <li>Open this page in Safari.</li>
              <li>
                Tap the <strong>Share</strong> button.
              </li>
              <li>
                Choose <strong>Add to Home Screen</strong>, then <strong>Add</strong>.
              </li>
            </>
          ) : (
            <>
              <li>Open your browser’s menu.</li>
              <li>
                Choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.
              </li>
            </>
          )}
        </ol>
      )}
      <p className="settings-note" role="status">
        {note ??
          (pwa.offlineReady ? (
            <>
              <Icon name="check" size={16} /> Ready to work offline on this device.
            </>
          ) : (
            'The offline copy is saved the first time the app loads fully.'
          ))}
      </p>
      <p className="settings-note">
        {ios
          ? 'On iPhone and iPad, the installed app keeps its own progress, separate from Safari. To move your progress, download a backup below in Safari, then restore it in the installed app.'
          : 'Your progress stays on this device. To move it to another device or browser, use backup and restore below.'}
      </p>
    </section>
  )
}

export function SettingsScreen({
  settings,
  onSettings,
  progress,
  onSetGoal,
  onImport,
  onReset,
}: {
  settings: Settings
  onSettings: (s: Settings) => void
  progress: Progress
  onSetGoal: (g: DailyGoal) => void
  /** Returns an error message, or null when the import worked. */
  onImport: (json: string) => string | null
  onReset: () => void
}) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)
  const [unreadable, setUnreadable] = useState(hasUnreadableSave)

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `mete-progress-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setMsg('Backup downloaded.')
  }

  const importFile = async (file: File) => {
    if (!window.confirm('Replace your current progress with the progress in this file?')) return
    const error = onImport(await file.text())
    setMsg(error ?? 'Progress restored.')
  }

  return (
    <main className="settings">
      <h1>Settings</h1>
      <p className="skills-intro">Appearance is saved on this device. Learning progress is saved in this browser; back it up below.</p>

      <section className="settings-section" aria-labelledby="set-appearance">
        <h2 className="section-title" id="set-appearance">
          Appearance
        </h2>
        <Row title="Theme" help="Match your device, or always use light or dark.">
          <Segmented<ThemeSetting>
            label="Theme"
            value={settings.theme}
            onChange={(theme) => onSettings({ ...settings, theme })}
            options={[
              { value: 'system', label: 'System', icon: 'monitor' },
              { value: 'light', label: 'Light', icon: 'sun' },
              { value: 'dark', label: 'Dark', icon: 'moon' },
            ]}
          />
        </Row>
        <Row title="Text size" help="Makes all text and controls larger.">
          <Segmented<TextSize>
            label="Text size"
            value={settings.textSize}
            onChange={(textSize) => onSettings({ ...settings, textSize })}
            options={[
              { value: 'normal', label: 'Normal' },
              { value: 'large', label: 'Large' },
              { value: 'larger', label: 'Larger' },
            ]}
          />
        </Row>
      </section>

      <section className="settings-section" aria-labelledby="set-learning">
        <h2 className="section-title" id="set-learning">
          Learning
        </h2>
        <Row title="Daily goal" help="Sessions per day: lessons, reviews and first-time case studies count.">
          <Segmented<DailyGoal>
            label="Daily goal"
            value={progress.dailyGoal}
            onChange={onSetGoal}
            options={DAILY_GOALS.map((g) => ({ value: g, label: `${g} a day` }))}
          />
        </Row>
      </section>

      <InstallSection />

      <section className="settings-section" aria-labelledby="set-data">
        <h2 className="section-title" id="set-data">
          Your data
        </h2>
        <Row title="Backup and restore" help="Download a copy of your progress, or restore one on this or another device.">
          <div className="settings-buttons">
            <button type="button" className="secondary" onClick={exportProgress}>
              <Icon name="download" size={18} /> Download backup
            </button>
            <button type="button" className="secondary" onClick={() => fileRef.current?.click()}>
              <Icon name="upload" size={18} /> Restore from file
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0]
                if (f) void importFile(f)
                e.target.value = ''
              }}
            />
          </div>
        </Row>
        <Row title="Reset progress" help="Deletes all XP, ranks, streaks, badges and reading progress in this browser. This cannot be undone.">
          {confirmReset ? (
            <div className="settings-buttons" role="group" aria-label="Confirm reset">
              <button
                type="button"
                className="danger"
                onClick={() => {
                  onReset()
                  setConfirmReset(false)
                  setMsg('Progress reset.')
                }}
              >
                <Icon name="trash" size={18} /> Yes, delete everything
              </button>
              <button type="button" className="secondary" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
            </div>
          ) : (
            <button type="button" className="secondary" onClick={() => setConfirmReset(true)}>
              <Icon name="trash" size={18} /> Reset progress
            </button>
          )}
        </Row>
        {unreadable && (
          <Row
            title="Unreadable saved data"
            help="Earlier progress in this browser could not be read, so the app started fresh. The old data was kept: download it to keep a copy, or remove it."
          >
            <div className="settings-buttons">
              <button type="button" className="secondary" onClick={() => downloadRawBackup(CORRUPT_KEY, 'mete-unreadable-progress')}>
                <Icon name="download" size={18} /> Download it
              </button>
              <button
                type="button"
                className="secondary"
                onClick={() => {
                  try {
                    localStorage.removeItem(CORRUPT_KEY)
                  } catch {
                    // Ignore.
                  }
                  setUnreadable(false)
                }}
              >
                <Icon name="trash" size={18} /> Remove it
              </button>
            </div>
          </Row>
        )}
        {msg && (
          <p className="settings-msg" role="status">
            {msg}
          </p>
        )}
      </section>

      <section className="settings-section" aria-labelledby="set-about">
        <h2 className="section-title" id="set-about">
          About
        </h2>
        <div className="settings-about">
          <p>
            <strong>METE Learning</strong> {APP_VERSION}: a skill tree for metallurgical and materials engineering, based on standard textbooks.
          </p>
          <p>
            Created by Mustafa Egemen Şahin ·{' '}
            <a href="https://www.linkedin.com/in/mustafaegemensahinn" target="_blank" rel="noopener noreferrer">
              LinkedIn <Icon name="external" size={16} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
          <h3>What's new</h3>
          <dl className="whats-new">
            {WHATS_NEW.map((w) => (
              <div key={w.version}>
                <dt>Version {w.version}</dt>
                <dd>
                  <ul>
                    {w.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  )
}
