import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { levelInfo } from '../game/levels'
import { Icon } from './Icon'

import type { TabId } from '../game/route'

export type Tab = TabId

/** Sticky header: level, XP bar, streak and the Home / Tree / Skills / Library tabs. */
export function PlayerBar({
  xp,
  streak,
  tab,
  onTab,
  onSearch,
}: {
  xp: number
  streak: number
  tab: Tab
  onTab: (t: Tab) => void
  onSearch: () => void
}) {
  const lvl = levelInfo(xp)
  // Values at app start: the badge and flame only celebrate increases that happen while the app is open.
  const [start] = useState(() => ({ level: lvl.level, streak }))
  return (
    <header className="player-bar">
      <div className="player-bar-inner">
        <div key={lvl.level} className={`level-badge${lvl.level > start.level ? ' is-up' : ''}`} aria-label={`Level ${lvl.level}`}>
          <span className="level-label">LEVEL</span>
          {lvl.level}
        </div>
        <div className="xp-block">
          <div className="xp-text">
            <strong>{xp} XP</strong>
            <span>
              {lvl.current}/{lvl.needed} to level {lvl.level + 1}
            </span>
          </div>
          <div
            className="xp-bar"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={lvl.needed}
            aria-valuenow={lvl.current}
            aria-label="Progress to next level"
          >
            <div className="xp-fill" style={{ width: `${(lvl.current / lvl.needed) * 100}%` }} />
          </div>
        </div>
        <div key={streak} className={`streak${streak > 0 ? ' is-on' : ''}${streak > start.streak ? ' is-up' : ''}`} aria-label={`${streak} day streak`}>
          <Icon name="flame" size={18} /> {streak}
          <span className="streak-label">day{streak === 1 ? '' : 's'}</span>
        </div>
        <div className="bar-actions">
          <button type="button" className="icon-button bar-button" onClick={onSearch} aria-label="Search everything" title="Search (/)">
            <Icon name="search" size={22} />
          </button>
          <button
            type="button"
            className={`icon-button bar-button${tab === 'settings' ? ' is-active' : ''}`}
            onClick={() => onTab('settings')}
            aria-label="Settings"
            aria-current={tab === 'settings' ? 'page' : undefined}
          >
            <Icon name="settings" size={22} />
          </button>
        </div>
      </div>
      <nav className="tabs" aria-label="Sections">
        <div className="tabs-inner">
          {(
            [
              ['home', 'Home', 'Home', 'home'],
              ['tree', 'Skill tree', 'Tree', 'tree'],
              ['skills', 'My skills', 'Skills', 'award'],
              ['library', 'Library', 'Library', 'book'],
              ['tools', 'Tools', 'Tools', 'tool'],
              ['cases', 'Case studies', 'Cases', 'clipboard'],
            ] as const
          ).map(([id, label, short, icon]) => (
            <button
              key={id}
              type="button"
              className={`tab${tab === id ? ' is-active' : ''}`}
              aria-current={tab === id ? 'page' : undefined}
              aria-label={label}
              onClick={() => onTab(id)}
            >
              <Icon name={icon} size={18} />
              <span className="tab-label-long">{label}</span>
              <span className="tab-label-short">{short}</span>
            </button>
          ))}
        </div>
      </nav>
    </header>
  )
}

/** Phones: a bottom tab bar within thumb reach. "More" opens a small sheet with the remaining sections. */
export function BottomNav({ tab, onTab }: { tab: Tab; onTab: (t: Tab) => void }) {
  const [open, setOpen] = useState(false)
  const sheet = useRef<HTMLDivElement>(null)
  const moreActive = tab === 'tools' || tab === 'cases' || tab === 'settings'
  useEffect(() => {
    if (!open) return
    sheet.current?.querySelector<HTMLButtonElement>('button')?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  const go = (t: Tab) => {
    setOpen(false)
    onTab(t)
  }
  const item = (id: Tab, label: string, icon: string) => (
    <button key={id} type="button" className={`bottom-tab${tab === id ? ' is-active' : ''}`} aria-current={tab === id ? 'page' : undefined} onClick={() => go(id)}>
      <Icon name={icon} size={22} />
      <span>{label}</span>
    </button>
  )
  return (
    <>
      {open && <div className="bottom-scrim" onClick={() => setOpen(false)} aria-hidden="true" />}
      {open && (
        <div className="bottom-sheet" ref={sheet} role="dialog" aria-label="More sections">
          {item('tools', 'Tools', 'tool')}
          {item('cases', 'Case studies', 'clipboard')}
          {item('settings', 'Settings', 'settings')}
        </div>
      )}
      <nav className="bottom-nav" aria-label="Sections (phone)">
        <span
          className="bottom-indicator"
          aria-hidden="true"
          style={{ '--i': open || moreActive ? 4 : Math.max(0, ['home', 'tree', 'skills', 'library'].indexOf(tab)) } as CSSProperties}
        />
        {item('home', 'Home', 'home')}
        {item('tree', 'Tree', 'tree')}
        {item('skills', 'Skills', 'award')}
        {item('library', 'Library', 'book')}
        <button
          type="button"
          className={`bottom-tab${moreActive || open ? ' is-active' : ''}`}
          aria-expanded={open}
          aria-haspopup="dialog"
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name="more" size={22} />
          <span>More</span>
        </button>
      </nav>
    </>
  )
}
