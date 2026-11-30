import { Icon } from '../../ui/Icon'
import type { LibraryView } from '../LibraryScreen'
import { TOOLS } from '../toolsList'

/** The Tools hub: interactive explorers for materials and phase transformations. */
export function ToolsPage({ onView, used }: { onView: (v: LibraryView) => void; used: string[] }) {
  return (
    <main className="library tool-page">
      <button type="button" className="link-button back-link" onClick={() => onView({ kind: 'topics' })}>
        <Icon name="chevron-left" size={18} />
        Library
      </button>
      <h1>Tools</h1>
      <p className="skills-intro">Interactive explorers: no questions and no XP, just a place to try things and see what happens.</p>
      <ul className="tools-grid">
        {TOOLS.map((t) => (
          <li key={t.id}>
            <button type="button" className="topic-card tool-card" onClick={() => onView(t.view)}>
              <span className="tool-card-icon">
                <Icon name={t.icon} size={28} />
              </span>
              <span className="topic-name">{t.title}</span>
              <span className="topic-desc">{t.description}</span>
              <span className="topic-count">
                {used.includes(t.id) ? 'Open again' : 'Open'} <Icon name="arrow-right" size={16} />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}
