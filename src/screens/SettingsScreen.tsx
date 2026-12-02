import { photoList } from '../content/photos'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { CORRUPT_KEY, DAILY_GOALS, hasUnreadableSave } from '../game/progress'
import { downloadRawBackup } from '../ui/errors'
import type { DailyGoal, Progress } from '../game/progress'
import type { Settings, TextSize, ThemeSetting } from '../game/settings'
import { Icon } from '../ui/Icon'
import { isIos, promptInstall, usePwa } from '../ui/pwa'
import { sync, useSyncState } from '../sync'

export const APP_VERSION = '2.3'

/** Newest first. Short notes shown under About. */
const WHATS_NEW: { version: string; items: string[] }[] = [
  {
    version: '2.3',
    items: [
      'A new Home: "Your microstructure", one etched grain per skill. Grains grow annealing twins, facets, a gold boundary and a Bragg glint as you keep studying a skill. Tap a grain to see its milestones.',
      'An "Up next" cover story with a real micrograph, a next-milestone line and the last 7 days as small grains.',
      'Each skill now counts its sessions, and the count syncs across devices.',
    ],
  },
  {
    version: '2.2',
    items: [
      'Ten new skills: Steels & Cast Irons, Surface Hardening, Non-ferrous Extraction, Corrosion Kinetics & Polarization, Mechanical Behavior of Ceramics, Metallography & Sample Preparation, Transmission Electron Microscopy, Ternary Phase Diagrams, Polymerization, and Dielectric, Piezo- & Ferroelectric Materials.',
      'New diagrams: Evans and passivation curves, a case-hardness profile, Weibull curves, a TEM column, a ternary section and a ferroelectric hysteresis loop.',
      'Two real TEM micrographs: a recrystallized stainless steel grain and dislocation networks in a crept superalloy.',
    ],
  },
  {
    version: '2.1',
    items: [
      'Biomaterials grows to 9 skills: Joint Replacement & Wear, Cardiovascular Devices, Dental Materials, and Biomedical Polymers & Hydrogels.',
      'New tool: Bone and implant stiffness, showing stress shielding.',
      'Real Ti-6Al-4V micrographs, two new case studies (the loosening hip, the fractured leg stent) and 10 more biomaterials in the encyclopedia.',
      'A calmer Home for new learners, and a research article in Today’s picks.',
    ],
  },
  {
    version: '2.0',
    items: [
      'Real micrographs in questions (steels, cast irons, fractures, polymers, composites), each credited, and a Micrograph gallery in the Library.',
      'Read-the-chart questions on tensile curves, XRD patterns and DSC curves, and a tap-the-defect lattice.',
      'Two new case studies built around real fracture and cast iron micrographs.',
      'A bottom tab bar on phones, a list view for the tree, a welcome tour, a results recap and better search.',
    ],
  },
  {
    version: '1.9',
    items: [
      'Sync across devices with Google sign-in.',
      'Keyboard shortcuts in quizzes, page titles in the browser tab, bigger tap targets and a tidier Home on phones.',
      'Fairer multiple-choice questions: the right answer is no longer given away by its length.',
    ],
  },
  {
    version: '1.8',
    items: [
      'Mock exams and printable cheat sheets for every course path.',
      'New tools: Ellingham diagram, Jominy hardenability, XRD pattern simulator, fatigue crack growth.',
    ],
  },
  {
    version: '1.7',
    items: [
      'Course paths: every METU METE course linked to its skills, with exam practice and My courses on Home.',
      'Install the app on your phone or computer; it works offline.',
      'Sync across devices with Google sign-in (when switched on).',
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

/** "5 minutes ago" for the sync status line. */
function ago(ms: number, now: number): string {
  const min = Math.round((now - ms) / 60_000)
  if (min < 1) return 'just now'
  if (min < 60) return `${min} minute${min === 1 ? '' : 's'} ago`
  const h = Math.round(min / 60)
  if (h < 24) return `${h} hour${h === 1 ? '' : 's'} ago`
  return new Date(ms).toLocaleDateString()
}

/** Sign in with Google to keep progress in step on several devices. Hidden until sync is set up. */
function SyncSection() {
  const s = useSyncState(sync)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [busy, setBusy] = useState(false)
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 30_000)
    return () => window.clearInterval(t)
  }, [])
  if (!s.available) return null
  const signedIn = s.user !== null && s.status !== 'signed-out'

  const status =
    s.status === 'signing-in'
      ? 'Signing in…'
      : s.status === 'syncing'
        ? 'Syncing…'
        : s.status === 'offline'
          ? 'Offline. Your changes will sync when you are back online.'
          : s.status === 'error'
            ? s.error
            : s.status === 'synced' && s.lastSynced
              ? `Synced ${ago(s.lastSynced, now)}.`
              : null

  return (
    <section className="settings-section" aria-labelledby="set-sync">
      <h2 className="section-title" id="set-sync">
        Sync across devices
      </h2>
      {signedIn ? (
        <>
          <Row title={s.user?.name ?? 'Signed in'} help={s.user?.email ? `Signed in with Google as ${s.user.email}.` : 'Signed in with Google.'}>
            <span className={`sync-status is-${s.status}`} role="status">
              <Icon name={s.status === 'offline' || s.status === 'error' ? 'cloud-off' : s.status === 'synced' ? 'check' : 'cloud'} size={18} />
              {status}
            </span>
          </Row>
          {confirmDelete ? (
            <div className="settings-buttons" role="group" aria-label="Confirm deleting cloud data">
              <button
                type="button"
                className="danger"
                disabled={busy}
                onClick={async () => {
                  setBusy(true)
                  try {
                    await sync.deleteCloud()
                    setConfirmDelete(false)
                  } finally {
                    setBusy(false)
                  }
                }}
              >
                <Icon name="trash" size={18} /> Yes, delete my cloud copy
              </button>
              <button type="button" className="secondary" onClick={() => setConfirmDelete(false)}>
                Cancel
              </button>
            </div>
          ) : (
            <div className="settings-buttons">
              <button type="button" className="secondary" disabled={s.status === 'syncing'} onClick={() => void sync.syncNow()}>
                <Icon name="redo" size={18} /> Sync now
              </button>
              <button type="button" className="secondary" onClick={() => void sync.signOut()}>
                <Icon name="log-out" size={18} /> Sign out
              </button>
              <button type="button" className="secondary" onClick={() => setConfirmDelete(true)}>
                <Icon name="trash" size={18} /> Delete my cloud data
              </button>
            </div>
          )}
          <p className="settings-note">
            Signing out or deleting the cloud copy keeps your progress on this device. Restoring a backup or resetting
            progress also replaces the cloud copy.
          </p>
        </>
      ) : (
        <>
          <Row
            title="Sign in with Google"
            help="Keep your skills, XP, bookmarks and courses in step on your phone, tablet and computer. Progress from each device is merged, never overwritten."
          >
            <button type="button" className="primary" disabled={s.status === 'signing-in'} onClick={() => void sync.signIn()}>
              <Icon name="cloud" size={18} /> {s.status === 'signing-in' ? 'Signing in…' : 'Sign in with Google'}
            </button>
          </Row>
          {s.error && (
            <p className="settings-note sync-error" role="alert">
              {s.error}
            </p>
          )}
        </>
      )}
      <p className="settings-note">
        Privacy: sign-in is optional. When you sign in, Firebase keeps your basic Google account details (name, email
        and profile picture link) and your learning progress is stored in this app’s Firebase database. The site’s
        owner can access both. Nothing else is stored.
      </p>
    </section>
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

      <SyncSection />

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
          <h3>Image credits</h3>
          <ul className="image-credits">
            {photoList.map((p) => (
              <li key={p.id}>
                <span>
                  {p.shows}: {p.author}
                </span>
                <span className="credit-links">
                  <a href={p.url} target="_blank" rel="noopener noreferrer">
                    {p.source}
                  </a>
                  <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">
                    {p.license}
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
