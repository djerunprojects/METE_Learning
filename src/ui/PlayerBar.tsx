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
  return (
    <header className="player-bar">
      <div className="player-bar-inner">
        <div className="level-badge" aria-label={`Level ${lvl.level}`}>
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
        <div className={`streak${streak > 0 ? ' is-on' : ''}`} aria-label={`${streak} day streak`}>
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
