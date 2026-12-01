import { useEffect } from 'react'
import { GROUPS } from '../game/achievements'
import type { Achievement } from '../game/achievements'
import { Icon } from './Icon'

const TIER_LABEL = { bronze: 'Bronze', silver: 'Silver', gold: 'Gold' } as const

/** A round badge: tier-colored ring (bronze, silver, gold) with the group icon inside. */
export function Badge({ a, size = 56 }: { a: Achievement; size?: number }) {
  return (
    <span className={`badge tier-${a.tier ?? 'single'}${a.earned ? ' is-earned' : ''}`} style={{ width: size, height: size }} aria-hidden="true">
      <Icon name={a.icon} size={Math.round(size * 0.44)} />
    </span>
  )
}

function tierText(a: Achievement) {
  return a.tier ? TIER_LABEL[a.tier] : null
}

/** Achievements grouped, earned first. Locked ones are dimmed and say how to earn them. */
export function AchievementsSection({ list }: { list: Achievement[] }) {
  const earned = list.filter((a) => a.earned).length
  return (
    <section className="achievements" aria-labelledby="ach-title">
      <h2 className="section-title" id="ach-title">
        Achievements{' '}
        <span className="ach-count">
          {earned}/{list.length} earned
        </span>
      </h2>
      {GROUPS.map((g) => {
        const items = list.filter((a) => a.group === g.id)
        return (
          <div key={g.id} className="ach-group">
            <h3 className="lesson-branch ach-group-title">
              <Icon name={g.icon} size={16} /> {g.title}
            </h3>
            <ul className="ach-grid">
              {items.map((a) => (
                <li key={a.id} className={`ach-item${a.earned ? ' is-earned' : ' is-locked'}`}>
                  <Badge a={a} />
                  <div className="ach-text">
                    <span className="ach-title">
                      {a.title}
                      {tierText(a) && <span className={`ach-tier tier-${a.tier}`}>{tierText(a)}</span>}
                    </span>
                    <span className="ach-how">{a.how}</span>
                    {a.earned ? (
                      <span className="ach-status">
                        <Icon name="check" size={14} /> Earned
                      </span>
                    ) : (
                      <span className="ach-progress">
                        <span className="home-bar" aria-hidden="true">
                          <span style={{ width: `${(a.value / a.target) * 100}%` }} />
                        </span>
                        <span className="ach-status">
                          <Icon name="lock" size={14} /> {a.value}/{a.target}
                        </span>
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </section>
  )
}

/** A short pop-up when badges are earned. Closes itself after a few seconds. */
export function BadgeToast({ badges, onClose }: { badges: Achievement[]; onClose: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onClose, 6000)
    return () => window.clearTimeout(t)
  }, [badges, onClose])
  if (!badges.length) return null
  const first = badges[0]
  return (
    <div className="badge-toast" role="status" aria-live="polite">
      <Badge a={first} size={48} />
      <div className="badge-toast-text">
        <span className="lesson-branch">{badges.length === 1 ? 'Badge earned' : `${badges.length} badges earned`}</span>
        <strong>
          {first.title}
          {badges.length > 1 && ` and ${badges.length - 1} more`}
        </strong>
        <span>{badges.length === 1 ? first.how : 'See them all in My skills.'}</span>
      </div>
      <button type="button" className="icon-button" onClick={onClose} aria-label="Close">
        <Icon name="x" size={20} />
      </button>
    </div>
  )
}
