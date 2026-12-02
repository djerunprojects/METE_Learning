import { useState } from 'react'
import type { CSSProperties } from 'react'
import { branches, LESSON_NODES, nodes } from '../content'

const hasLesson = new Set(LESSON_NODES)
import type { Branch, Layer, Rank, SkillNode } from '../content'
import { nodesWithQuestions } from '../game/lesson'
import { nodeStatus, requirements } from '../game/unlock'
import type { Progress } from '../game/progress'
import { NodeSheet } from '../ui/NodeSheet'
import { RankPips } from '../ui/RankPips'
import { RichText } from '../ui/RichText'
import { ReviewCard } from '../ui/ReviewCard'
import { Icon } from '../ui/Icon'
import { ViewSwitch } from '../ui/ViewSwitch'
import { nextStep } from '../game/home'

const LAYERS: { layer: Layer; title: string; description: string }[] = [
  { layer: 'root', title: 'Foundations', description: 'Every path starts here.' },
  {
    layer: 'core',
    title: 'Core',
    description: 'The four elements of materials engineering: structure, properties, processing and performance.',
  },
  { layer: 'discipline', title: 'Disciplines', description: 'Specialize in a material class or process area.' },
  { layer: 'application', title: 'Applications', description: 'Endgame branches that combine several disciplines.' },
]

const withContent = nodesWithQuestions()

/** Accent color per branch: a thin stripe on its column (decorative only). */
const BRANCH_COLORS: Record<string, string> = {
  root: '#7a6f60', structure: '#2f5d8a', thermo: '#a0442a', kinetics: '#6b4c9a', properties: '#2f7a6d',
  characterization: '#8a6a1f', physmet: '#5a5f6e', extractive: '#7a5230', processing: '#46628a', ceramics: '#9a5b3a',
  polymers: '#3f7d4f', composites: '#5b4a8a', corrosion: '#8a3c3c', functional: '#2f6d8a', bio: '#8a3f6a',
  aero: '#3a5f8a', energy: '#6f7d2f', failure: '#7a1f2b', selection: '#4a6a5a',
}

function StatusIcon({ status }: { status: ReturnType<typeof nodeStatus> }) {
  const name = status === 'locked' ? 'lock' : status === 'mastered' ? 'star' : status === 'learned' ? 'check' : 'play'
  return (
    <span className="node-icon">
      <Icon name={name} size={18} />
    </span>
  )
}

const SEEN_KEY = 'mete-learning-seen-unlocked'
/** Skills unlocked since the tree was last shown on this device (glow once). Empty on the first visit. */
let fresh = new Set<string>()
function updateFresh(ranks: Record<string, Rank>) {
  const open = nodes.filter((n) => nodeStatus(n, ranks) !== 'locked').map((n) => n.id)
  try {
    const raw = localStorage.getItem(SEEN_KEY)
    const seen = new Set<string>(raw ? (JSON.parse(raw) as string[]) : open)
    fresh = new Set(open.filter((id) => !seen.has(id)))
    localStorage.setItem(SEEN_KEY, JSON.stringify(open))
  } catch {
    fresh = new Set()
  }
}

function NodeTile({ node, ranks, onOpen }: { node: SkillNode; ranks: Record<string, Rank>; onOpen: () => void }) {
  const status = nodeStatus(node, ranks)
  const rank = ranks[node.id] ?? 0
  const soon = !withContent.has(node.id)
  // Extra requirements from other branches (besides the previous node in this branch).
  const crossReqs = node.tier > 1 ? (node.unlock?.allOf ?? []).filter((id) => nodes.find((n) => n.id === id)?.branch !== node.branch) : []
  return (
    <button
      type="button"
      className={`node status-${status}${soon ? ' is-soon' : ''}${fresh.has(node.id) ? ' is-new' : ''}`}
      onClick={onOpen}
      aria-label={`${node.title}: ${status}${soon ? ', lessons coming soon' : ''}`}
    >
      <StatusIcon status={status} />
      <span className="node-body">
        <span className="node-title">{node.title}</span>
        <RankPips rank={rank} />
      </span>
      {crossReqs.length > 0 && (
        <span className="node-cross" title={`Also needs ${crossReqs.length} skill(s) from other branches`}>
          +{crossReqs.length}
        </span>
      )}
    </button>
  )
}

function BranchColumn({ branch, ranks, onOpen }: { branch: Branch; ranks: Record<string, Rank>; onOpen: (n: SkillNode) => void }) {
  const list = nodes.filter((n) => n.branch === branch.id)
  const entry = list[0] ? requirements(list[0], ranks) : null
  const learnedCount = list.filter((n) => (ranks[n.id] ?? 0) >= 1).length
  return (
    <div className={`branch branch-${branch.layer}`} style={{ '--c': BRANCH_COLORS[branch.id] } as CSSProperties}>
      <div className="branch-head">
        <h3>{branch.name}</h3>
        <span className="branch-count">
          {learnedCount}/{list.length}
        </span>
      </div>
      {branch.layer !== 'root' && entry && (
        <div className="branch-entry">
          {entry.all.length > 0 && (
            <>
              Needs{' '}
              {entry.all.map((r, i) => (
                <span key={r.node.id} className={r.met ? 'is-met' : ''}>
                  {i > 0 && ', '}
                  <RichText text={r.node.title} />
                </span>
              ))}
            </>
          )}
          {entry.any && (
            <span className={entry.any.have >= entry.any.count ? 'is-met' : ''}>
              Needs {entry.any.count} disciplines past their first skill ({entry.any.have}/{entry.any.count})
            </span>
          )}
        </div>
      )}
      <ol className="branch-nodes">
        {list.map((n, i) => (
          <li key={n.id}>
            {i > 0 && <span className={`connector${(ranks[list[i - 1].id] ?? 0) >= 1 ? ' is-on' : ''}`} aria-hidden="true" />}
            <NodeTile node={n} ranks={ranks} onOpen={() => onOpen(n)} />
          </li>
        ))}
      </ol>
    </div>
  )
}

const LAYOUT_KEY = 'mete-learning-tree-layout'
type Layout = 'columns' | 'list'

/** Columns on wide screens, a list on phones, unless the learner picked one. */
function initialLayout(): Layout {
  try {
    const saved = localStorage.getItem(LAYOUT_KEY)
    if (saved === 'columns' || saved === 'list') return saved
  } catch {
    // Storage blocked: use the default.
  }
  return window.matchMedia?.('(max-width: 700px)').matches ? 'list' : 'columns'
}

function SkillRow({ node, ranks, next, onOpen }: { node: SkillNode; ranks: Record<string, Rank>; next: boolean; onOpen: () => void }) {
  const status = nodeStatus(node, ranks)
  const label = status === 'locked' ? 'Locked' : status === 'available' ? 'Ready' : status === 'learned' ? 'Learned' : 'Mastered'
  return (
    <li>
      <button type="button" className={`tree-row status-${status}${next ? ' is-next' : ''}${fresh.has(node.id) ? ' is-new' : ''}`} onClick={onOpen}>
        <StatusIcon status={status} />
        <span className="tree-row-body">
          <span className="node-title">
            <RichText text={node.title} />
          </span>
          <span className="tree-row-status">
            <RankPips rank={ranks[node.id] ?? 0} /> {next ? 'Up next' : label}
          </span>
        </span>
        <Icon name="chevron-right" size={18} />
      </button>
    </li>
  )
}

function TreeList({ ranks, nextId, onOpen }: { ranks: Record<string, Rank>; nextId: string | null; onOpen: (n: SkillNode) => void }) {
  return (
    <>
      {LAYERS.map(({ layer, title }) => (
        <section key={layer} className="tree-list-layer" aria-labelledby={`list-${layer}`}>
          <h2 className="section-title" id={`list-${layer}`}>
            {title}
          </h2>
          {branches
            .filter((b) => b.layer === layer)
            .map((b) => {
              const list = nodes.filter((n) => n.branch === b.id)
              const learned = list.filter((n) => (ranks[n.id] ?? 0) >= 1).length
              const hasNext = list.some((n) => n.id === nextId)
              return (
                <details key={b.id} className="tree-branch" open={hasNext || undefined} style={{ '--c': BRANCH_COLORS[b.id] } as CSSProperties}>
                  <summary>
                    <span className="tree-branch-name">{b.name}</span>
                    <span className="branch-count">
                      {learned}/{list.length}
                    </span>
                  </summary>
                  <ol className="tree-rows">
                    {list.map((n) => (
                      <SkillRow key={n.id} node={n} ranks={ranks} next={n.id === nextId} onOpen={() => onOpen(n)} />
                    ))}
                  </ol>
                </details>
              )
            })}
        </section>
      ))}
    </>
  )
}

export function TreeScreen({
  progress,
  saveFailed,
  onStart,
  onRead,
  onReview,
  onOpenSettings,
  onCourses,
}: {
  progress: Progress
  saveFailed: boolean
  onStart: (nodeId: string) => void
  onRead: (nodeId: string) => void
  onReview: () => void
  onOpenSettings: () => void
  onCourses: () => void
}) {
  const [openId, setOpenId] = useState<string | null>(null)
  useState(() => updateFresh(progress.ranks))
  const [layout, setLayoutState] = useState<Layout>(initialLayout)
  const setLayout = (l: Layout) => {
    setLayoutState(l)
    try {
      localStorage.setItem(LAYOUT_KEY, l)
    } catch {
      // Not critical.
    }
  }
  const step = nextStep(progress)
  const nextId = step.kind === 'practice' ? step.node.id : null
  const open = openId ? nodes.find((n) => n.id === openId)! : null
  const learned = nodes.filter((n) => (progress.ranks[n.id] ?? 0) >= 1).length
  const mastered = nodes.filter((n) => (progress.ranks[n.id] ?? 0) >= 2).length

  return (
    <>
      <main className="tree">
        <div className="tree-intro">
          <ViewSwitch current="tree" onTree={() => undefined} onCourses={onCourses} />
          <h1>Metallurgical and Materials Engineering Skill Tree</h1>
          <p>
            {learned}/{nodes.length} skills learned · {mastered} mastered. Tap a skill to see what it needs.
          </p>
          <ul className="legend" aria-label="Legend" hidden={layout === 'list'}>
            <li><span className="legend-dot status-locked" /> Locked</li>
            <li><span className="legend-dot status-available" /> Ready</li>
            <li><span className="legend-dot status-learned" /> Learned</li>
            <li><span className="legend-dot status-mastered" /> Mastered</li>
            <li><span className="legend-dot is-soon" /> Coming soon</li>
            <li><span className="node-cross">+1</span> Needs a skill from another branch</li>
          </ul>
          <div className="segmented tree-layout" role="radiogroup" aria-label="Tree layout">
            {(['columns', 'list'] as const).map((l) => (
              <button key={l} type="button" role="radio" aria-checked={layout === l} className={layout === l ? 'is-active' : ''} onClick={() => setLayout(l)}>
                <Icon name={l === 'columns' ? 'layers' : 'list'} size={16} /> {l === 'columns' ? 'Columns' : 'List'}
              </button>
            ))}
          </div>
          <ReviewCard count={progress.mistakes.length} onReview={onReview} />
          {saveFailed && (
            <p className="warning" role="alert">
              Your browser is blocking storage, so progress won't be saved. Download a backup in Settings to keep a copy.
            </p>
          )}
        </div>

        {layout === 'list' && <TreeList ranks={progress.ranks} nextId={nextId} onOpen={(n) => setOpenId(n.id)} />}

        {layout === 'columns' && LAYERS.map(({ layer, title, description }) => (
          <section key={layer} className={`layer layer-${layer}`} aria-labelledby={`layer-${layer}`}>
            <div className="layer-head">
              <h2 id={`layer-${layer}`}>{title}</h2>
              <p>{description}</p>
            </div>
            <div className="branch-row">
              {branches
                .filter((b) => b.layer === layer)
                .map((b) => (
                  <BranchColumn key={b.id} branch={b} ranks={progress.ranks} onOpen={(n) => setOpenId(n.id)} />
                ))}
            </div>
          </section>
        ))}

        <section className="progress-tools">
          <h2>Your progress</h2>
          <p>Progress is saved in this browser. Back it up or restore it in Settings.</p>
          <button type="button" className="secondary" onClick={onOpenSettings}>
            <Icon name="settings" size={18} /> Backup and restore
          </button>
        </section>
      </main>

      {open && (
        <NodeSheet
          node={open}
          ranks={progress.ranks}
          hasContent={withContent.has(open.id)}
          onClose={() => setOpenId(null)}
          onStart={() => onStart(open.id)}
          onRead={hasLesson.has(open.id) ? () => onRead(open.id) : undefined}
        />
      )}
    </>
  )
}
