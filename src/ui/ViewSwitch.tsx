import { Icon } from './Icon'

/** Switches the Skill tree tab between the tree and the course paths. */
export function ViewSwitch({ current, onTree, onCourses }: { current: 'tree' | 'courses'; onTree: () => void; onCourses: () => void }) {
  return (
    <nav className="view-switch" aria-label="Skill tree views">
      <button type="button" className={current === 'tree' ? 'is-active' : ''} aria-current={current === 'tree' ? 'page' : undefined} onClick={onTree}>
        <Icon name="tree" size={18} /> Skill tree
      </button>
      <button
        type="button"
        className={current === 'courses' ? 'is-active' : ''}
        aria-current={current === 'courses' ? 'page' : undefined}
        onClick={onCourses}
      >
        <Icon name="layers" size={18} /> Course paths
      </button>
    </nav>
  )
}
