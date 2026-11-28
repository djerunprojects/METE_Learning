import { useState } from 'react'
import { branches, lessons, nodes } from '../content'
import { chapters } from '../content/library'
import type { Branch, Layer, LibraryChapter, SkillNode } from '../content'
import { Formula } from '../ui/Formula'
import { LessonText } from '../ui/LessonText'
import { RegionDiagram } from '../ui/RegionDiagram'
import { RichText } from '../ui/RichText'

/** Where the reader is in the Library. Kept by App so it survives reading a skill lesson. */
export type LibraryView = { kind: 'topics' } | { kind: 'topic'; branch: string } | { kind: 'chapter'; nodeId: string }

const LAYERS: { layer: Layer; title: string }[] = [
  { layer: 'root', title: 'Foundations' },
  { layer: 'core', title: 'Core' },
  { layer: 'discipline', title: 'Disciplines' },
  { layer: 'application', title: 'Applications' },
]

const nodesIn = (branchId: string) => nodes.filter((n) => n.branch === branchId)
const branchById = (id: string) => branches.find((b) => b.id === id)!
const nodeById = (id: string) => nodes.find((n) => n.id === id)!

/** All searchable text of a chapter, lower-cased once. */
const searchText = new Map(
  Object.values(chapters).map((c) => {
    const n = nodeById(c.nodeId)
    const text = [n.title, n.summary, ...c.overview, ...c.keyIdeas, ...c.terms.flatMap((t) => [t.term, t.definition])]
    return [c.nodeId, text.join(' ').replace(/\*\*/g, '').toLowerCase()]
  }),
)

function search(query: string): SkillNode[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  const score = (n: SkillNode) => {
    const title = n.title.toLowerCase()
    const terms = chapters[n.id].terms.map((t) => t.term.toLowerCase()).join(' ')
    return words.reduce((s, w) => s + (title.includes(w) ? 4 : 0) + (terms.includes(w) ? 2 : 0), 0)
  }
  return nodes
    .filter((n) => chapters[n.id] && words.every((w) => searchText.get(n.id)!.includes(w)))
    .sort((a, b) => score(b) - score(a))
}

function ChapterLink({ node, onOpen, showTopic }: { node: SkillNode; onOpen: () => void; showTopic?: boolean }) {
  const ready = Boolean(chapters[node.id])
  return (
    <li>
      <button type="button" className="chapter-link" onClick={onOpen} disabled={!ready}>
        {showTopic && <span className="lesson-branch">{branchById(node.branch).name}</span>}
        <span className="chapter-link-title">
          <RichText text={node.title} />
        </span>
        <span className="chapter-link-summary">{ready ? <RichText text={node.summary} /> : 'Coming soon'}</span>
      </button>
    </li>
  )
}

function Topics({ onView }: { onView: (v: LibraryView) => void }) {
  const [query, setQuery] = useState('')
  const results = search(query)
  return (
    <main className="library">
      <h1>Library</h1>
      <p className="skills-intro">Chapter summaries from standard materials textbooks, by topic. Read anything, any time.</p>
      <input
        type="search"
        className="library-search"
        placeholder="Search the Library (e.g. martensite, Bragg, creep)"
        aria-label="Search the Library"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {query.trim() ? (
        <section aria-live="polite">
          <h2 className="section-title">
            {results.length} chapter{results.length === 1 ? '' : 's'} found
          </h2>
          <ul className="chapter-list">
            {results.map((n) => (
              <ChapterLink key={n.id} node={n} showTopic onOpen={() => onView({ kind: 'chapter', nodeId: n.id })} />
            ))}
          </ul>
        </section>
      ) : (
        LAYERS.map(({ layer, title }) => (
          <section key={layer} className="library-layer" aria-labelledby={`lib-${layer}`}>
            <h2 id={`lib-${layer}`} className="section-title">
              {title}
            </h2>
            <ul className="topic-grid">
              {branches
                .filter((b) => b.layer === layer)
                .map((b) => (
                  <TopicCard key={b.id} branch={b} onOpen={() => onView({ kind: 'topic', branch: b.id })} />
                ))}
            </ul>
          </section>
        ))
      )}
    </main>
  )
}

function TopicCard({ branch, onOpen }: { branch: Branch; onOpen: () => void }) {
  const all = nodesIn(branch.id)
  const ready = all.filter((n) => chapters[n.id]).length
  const plural = (k: number) => `${k} chapter${k === 1 ? '' : 's'}`
  return (
    <li>
      <button type="button" className={`topic-card${ready === 0 ? ' is-soon' : ''}`} onClick={onOpen}>
        <span className="topic-name">{branch.name}</span>
        <span className="topic-desc">{branch.description}</span>
        <span className="topic-count">
          {ready === 0 ? 'Coming soon' : ready === all.length ? plural(all.length) : `${ready} of ${plural(all.length)}`}
        </span>
      </button>
    </li>
  )
}

function Topic({ branch, onView }: { branch: Branch; onView: (v: LibraryView) => void }) {
  return (
    <main className="library">
      <button type="button" className="link-button back-link" onClick={() => onView({ kind: 'topics' })}>
        ← Library
      </button>
      <h1>{branch.name}</h1>
      <p className="skills-intro">{branch.description}</p>
      <ol className="chapter-list is-numbered">
        {nodesIn(branch.id).map((n) => (
          <ChapterLink key={n.id} node={n} onOpen={() => onView({ kind: 'chapter', nodeId: n.id })} />
        ))}
      </ol>
    </main>
  )
}

function Chapter({
  node,
  chapter,
  onView,
  onRead,
}: {
  node: SkillNode
  chapter: LibraryChapter
  onView: (v: LibraryView) => void
  onRead: (nodeId: string) => void
}) {
  const branch = branchById(node.branch)
  const siblings = nodesIn(branch.id)
  const index = siblings.findIndex((n) => n.id === node.id)
  const prev = siblings.slice(0, index).reverse().find((n) => chapters[n.id])
  const next = siblings.slice(index + 1).find((n) => chapters[n.id])

  return (
    <main className="library chapter">
      <button type="button" className="link-button back-link" onClick={() => onView({ kind: 'topic', branch: branch.id })}>
        ← {branch.name}
      </button>
      <p className="lesson-node">
        {branch.name} · Chapter {index + 1}
      </p>
      <h1>
        <RichText text={node.title} />
      </h1>

      <section className="chapter-section">
        <h2>Overview</h2>
        <div className="reader-text">
          <LessonText body={chapter.overview} />
        </div>
      </section>

      <section className="chapter-section">
        <h2>Key ideas</h2>
        <div className="reader-text">
          <LessonText body={chapter.keyIdeas.map((k) => `- ${k}`)} />
        </div>
      </section>

      {chapter.equations.length > 0 && (
        <section className="chapter-section">
          <h2>Key equations</h2>
          <p className="chapter-hint">Hover or tap a formula to see its symbols and units.</p>
          <div className="chapter-equations">
            {chapter.equations.map((id) => (
              <Formula key={id} id={id} />
            ))}
          </div>
        </section>
      )}

      {chapter.diagram && (
        <section className="chapter-section">
          <h2>Diagram</h2>
          <RegionDiagram diagram={chapter.diagram} selected={null} onSelect={() => {}} checked answer="" />
        </section>
      )}

      <section className="chapter-section">
        <h2>Key terms</h2>
        <dl className="term-list">
          {chapter.terms.map((t) => (
            <div key={t.term} className="term">
              <dt>
                <RichText text={t.term} />
              </dt>
              <dd>
                <RichText text={t.definition} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="chapter-section chapter-sources">
        <h2>Sources</h2>
        <ul>
          {chapter.sources.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="chapter-hint">Summarized in our own words; see the books for full treatment.</p>
      </section>

      {lessons[node.id] && (
        <p className="chapter-related">
          Related skill in the tree: <strong>{node.title}</strong>.{' '}
          <button type="button" className="link-button" onClick={() => onRead(node.id)}>
            Read its lesson
          </button>
        </p>
      )}

      <nav className="chapter-nav" aria-label="Chapters">
        {prev ? (
          <button type="button" className="secondary" onClick={() => onView({ kind: 'chapter', nodeId: prev.id })}>
            ← {prev.title}
          </button>
        ) : (
          <span />
        )}
        {next && (
          <button type="button" className="secondary" onClick={() => onView({ kind: 'chapter', nodeId: next.id })}>
            {next.title} →
          </button>
        )}
      </nav>
    </main>
  )
}

export default function LibraryScreen({
  view,
  onView,
  onRead,
}: {
  view: LibraryView
  onView: (v: LibraryView) => void
  onRead: (nodeId: string) => void
}) {
  if (view.kind === 'chapter' && chapters[view.nodeId])
    return <Chapter node={nodeById(view.nodeId)} chapter={chapters[view.nodeId]} onView={onView} onRead={onRead} />
  if (view.kind === 'topic') return <Topic branch={branchById(view.branch)} onView={onView} />
  return <Topics onView={onView} />
}
