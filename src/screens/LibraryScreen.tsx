import { useEffect, useState } from 'react'
import GalleryPage from './GalleryPage'
import { readingMinutes, saveLastChapter } from '../ui/lastChapter'
import { LESSON_NODES } from '../content'

const hasLesson = new Set(LESSON_NODES)
import { entryById, libraryEntries, libraryTopics, topicById } from '../content/library'
import type { LibraryEntry, LibraryTopic } from '../content/library'
import type { Progress } from '../game/progress'
import { Formula } from '../ui/Formula'
import { LessonText } from '../ui/LessonText'
import { RegionDiagram } from '../ui/RegionDiagram'
import { RichText } from '../ui/RichText'
import { materials } from '../content/library/materials'
import type { MaterialEntry } from '../content/library/materials'
import { chapterMaterials } from '../content/library/links'
import { CaseList, CasePlayer } from './CaseStudies'
import { caseStudies } from '../content/library/cases'
import { GlossaryPage } from './GlossaryPage'
import { PaperCard, PapersPage } from './PapersPage'
import { papers } from '../content/library/papers'
import { MaterialDetail, MaterialsList } from './MaterialsView'
import { Icon } from '../ui/Icon'
import { usePageTitle } from '../ui/pageTitle'
import { NotFound } from '../ui/ErrorBoundary'
import type { ToolId } from '../game/progress'
import { ToolsPage } from './tools/ToolsPage'
import { ChartTool, CompareTool } from './tools/MaterialTools'
import { PhaseExplorer } from './tools/PhaseExplorer'
import { TttExplorer } from './tools/TttExplorer'
import { StressStrainTool } from './tools/StressStrainTool'
import { UnitCellTool } from './tools/UnitCellTool'
import { DiffusionTool } from './tools/DiffusionTool'
import { CompositeTool } from './tools/CompositeTool'
import { BoneTool } from './tools/BoneTool'
import { EllinghamTool } from './tools/EllinghamTool'
import { FatigueTool } from './tools/FatigueTool'
import { JominyTool } from './tools/JominyTool'
import { XrdTool } from './tools/XrdTool'

/** Where the reader is in the Library. Kept by App so it survives reading a skill lesson. */
export type LibraryView =
  | { kind: 'topics' }
  | { kind: 'topic'; topicId: string }
  | { kind: 'chapter'; id: string }
  | { kind: 'materials' }
  /** `from`: where to go back to (a chapter, when opened from its related materials). */
  | { kind: 'material'; id: string; from?: string }
  | { kind: 'glossary' }
  | { kind: 'gallery' }
  | { kind: 'cases' }
  | { kind: 'papers' }
  | { kind: 'case'; id: string }
  | { kind: 'tools' }
  | { kind: 'compare'; ids: string[] }
  | { kind: 'chart' }
  | { kind: 'phase'; diagram?: string }
  | { kind: 'ttt' }
  | { kind: 'stress' }
  | { kind: 'cell' }
  | { kind: 'diffusion' }
  | { kind: 'composite' }
  | { kind: 'ellingham' }
  | { kind: 'jominy' }
  | { kind: 'xrd' }
  | { kind: 'fatigue' }
  | { kind: 'bone' }

type LibraryState = Progress['library']
type Toggle = (list: keyof LibraryState, id: string) => void

const groups = [...new Set(libraryTopics.map((t) => t.group))]

/** All searchable text of a chapter, lower-cased once. */
const searchText = new Map(
  libraryEntries.map((e) => {
    const b = e.body
    const text = [e.title, e.summary, ...b.overview, ...b.keyIdeas, ...b.terms.flatMap((t) => [t.term, t.definition])]
    return [e.id, text.join(' ').replace(/\*\*/g, '').toLowerCase()]
  }),
)

function search(query: string): LibraryEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  const score = (e: LibraryEntry) => {
    const title = e.title.toLowerCase()
    const terms = e.body.terms.map((t) => t.term.toLowerCase()).join(' ')
    return words.reduce((s, w) => s + (title.includes(w) ? 4 : 0) + (terms.includes(w) ? 2 : 0), 0)
  }
  return libraryEntries.filter((e) => words.every((w) => searchText.get(e.id)!.includes(w))).sort((a, b) => score(b) - score(a))
}

function searchMaterials(query: string): MaterialEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return materials.filter((m) => {
    const text = [m.name, m.group, m.composition, ...m.uses].join(' ').toLowerCase()
    return words.every((w) => text.includes(w))
  })
}

function ChapterLink({
  entry,
  onOpen,
  read,
  showTopic,
}: {
  entry: LibraryEntry
  onOpen: () => void
  read: boolean
  showTopic?: boolean
}) {
  return (
    <li>
      <button type="button" className={`chapter-link${read ? ' is-read' : ''}`} onClick={onOpen}>
        {showTopic && <span className="lesson-branch">{topicById.get(entry.topicId)!.name}</span>}
        <span className="chapter-link-title">
          <RichText text={entry.title} />
          {read && (
            <span className="read-mark" aria-label="read">
              {' '}
              <Icon name="check" size={16} />
            </span>
          )}
        </span>
        <span className="chapter-link-summary">
          <RichText text={entry.summary} />
        </span>
      </button>
    </li>
  )
}

function Topics({ library, onView }: { library: LibraryState; onView: (v: LibraryView) => void }) {
  const [query, setQuery] = useState('')
  const results = search(query)
  const materialResults = searchMaterials(query)
  const read = new Set(library.read)
  const readCount = libraryEntries.filter((e) => read.has(e.id)).length
  const bookmarks = [...library.bookmarks].reverse().flatMap((id) => entryById.get(id) ?? [])
  const open = (e: LibraryEntry) => onView({ kind: 'chapter', id: e.id })

  return (
    <main className="library">
      <h1>Library</h1>
      <p className="skills-intro">
        Chapter summaries from standard materials textbooks, by topic. Read anything, any time.{' '}
        <strong>
          {readCount}/{libraryEntries.length} chapters read.
        </strong>
      </p>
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
            {results.map((e) => (
              <ChapterLink key={e.id} entry={e} read={read.has(e.id)} showTopic onOpen={() => open(e)} />
            ))}
          </ul>
          {materialResults.length > 0 && (
            <>
              <h2 className="section-title library-layer">
                {materialResults.length} material{materialResults.length === 1 ? '' : 's'} found
              </h2>
              <ul className="chapter-list">
                {materialResults.map((m) => (
                  <li key={m.id}>
                    <button type="button" className="chapter-link" onClick={() => onView({ kind: 'material', id: m.id })}>
                      <span className="lesson-branch">{m.group}</span>
                      <span className="chapter-link-title">
                        <RichText text={m.name} />
                      </span>
                      <span className="chapter-link-summary">{m.condition}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      ) : (
        <>
          <div className="library-features">
          <button type="button" className="topic-card encyclopedia-card" onClick={() => onView({ kind: 'materials' })}>
            <span className="topic-name">Materials encyclopedia</span>
            <span className="topic-desc">
              Typical properties, uses and selection notes for {materials.length} engineering materials. Filter by class and sort by any
              property.
            </span>
            <span className="topic-count">
              Open <Icon name="arrow-right" size={16} />
            </span>
          </button>
          <button type="button" className="topic-card encyclopedia-card papers-card" onClick={() => onView({ kind: 'papers' })}>
            <span className="topic-name">Papers & journals</span>
            <span className="topic-desc">{papers.length} landmark papers with summaries and DOI links, and the major journals of the field.</span>
            <span className="topic-count">
              Open <Icon name="arrow-right" size={16} />
            </span>
          </button>
          <button type="button" className="topic-card encyclopedia-card" onClick={() => onView({ kind: 'gallery' })}>
            <span className="topic-name">Micrograph gallery</span>
            <span className="topic-desc">Real micrographs of steels, cast irons, fractures, polymers and composites, labelled and credited.</span>
            <span className="topic-count">
              Open <Icon name="arrow-right" size={16} />
            </span>
          </button>
          <button type="button" className="topic-card encyclopedia-card glossary-card" onClick={() => onView({ kind: 'glossary' })}>
            <span className="topic-name">Glossary</span>
            <span className="topic-desc">Every acronym and key term from the Library, A–Z, with links to the chapters that explain them.</span>
            <span className="topic-count">
              Open <Icon name="arrow-right" size={16} />
            </span>
          </button>
          </div>
          {bookmarks.length > 0 && (
            <section className="library-layer" aria-labelledby="lib-bookmarks">
              <h2 id="lib-bookmarks" className="section-title">
                <Icon name="bookmark" size={18} filled /> Bookmarks
              </h2>
              <ul className="chapter-list">
                {bookmarks.map((e) => (
                  <ChapterLink key={e.id} entry={e} read={read.has(e.id)} showTopic onOpen={() => open(e)} />
                ))}
              </ul>
            </section>
          )}
          {groups.map((g) => (
            <section key={g} className="library-layer" aria-labelledby={`lib-${g}`}>
              <h2 id={`lib-${g}`} className="section-title">
                {g}
              </h2>
              <ul className="topic-grid">
                {libraryTopics
                  .filter((t) => t.group === g)
                  .map((t) => (
                    <TopicCard key={t.id} topic={t} read={read} onOpen={() => onView({ kind: 'topic', topicId: t.id })} />
                  ))}
              </ul>
            </section>
          ))}
        </>
      )}
    </main>
  )
}

function TopicCard({ topic, read, onOpen }: { topic: LibraryTopic; read: Set<string>; onOpen: () => void }) {
  const total = topic.entries.length
  const done = topic.entries.filter((e) => read.has(e.id)).length
  return (
    <li>
      <button type="button" className={`topic-card${done === total ? ' is-done' : ''}`} onClick={onOpen}>
        <span className="topic-name">{topic.name}</span>
        <span className="topic-desc">{topic.description}</span>
        <span className="topic-count">
          {total} chapter{total === 1 ? '' : 's'}
          {done > 0 && (done === total ? ' · all read' : ` · ${done} read`)}
        </span>
      </button>
    </li>
  )
}

function Topic({ topic, library, onView }: { topic: LibraryTopic; library: LibraryState; onView: (v: LibraryView) => void }) {
  return (
    <main className="library">
      <button type="button" className="link-button back-link" onClick={() => onView({ kind: 'topics' })}>
        <Icon name="chevron-left" size={18} />Library
      </button>
      <h1>{topic.name}</h1>
      <p className="skills-intro">{topic.description}</p>
      <ol className="chapter-list is-numbered">
        {topic.entries.map((e) => (
          <ChapterLink key={e.id} entry={e} read={library.read.includes(e.id)} onOpen={() => onView({ kind: 'chapter', id: e.id })} />
        ))}
      </ol>
    </main>
  )
}

function Chapter({
  entry,
  library,
  onToggle,
  onView,
  onRead,
}: {
  entry: LibraryEntry
  library: LibraryState
  onToggle: Toggle
  onView: (v: LibraryView) => void
  onRead: (nodeId: string) => void
}) {
  usePageTitle(entry.title)
  const topic = topicById.get(entry.topicId)!
  const index = topic.entries.findIndex((e) => e.id === entry.id)
  const prev = topic.entries[index - 1]
  const next = topic.entries[index + 1]
  const isRead = library.read.includes(entry.id)
  const isBookmarked = library.bookmarks.includes(entry.id)
  const chapter = entry.body
  const minutes = readingMinutes([...chapter.overview, ...chapter.keyIdeas, ...chapter.terms.map((t) => `${t.term} ${t.definition}`)])
  const toc = [
    ['ch-overview', 'Overview'],
    ['ch-ideas', 'Key ideas'],
    ...(chapter.equations.length ? [['ch-equations', 'Key equations']] : []),
    ...(chapter.diagram ? [['ch-diagram', Array.isArray(chapter.diagram) && chapter.diagram.length > 1 ? 'Diagrams' : 'Diagram']] : []),
    ['ch-terms', 'Key terms'],
    ['ch-sources', 'Sources'],
  ]
  const [current, setCurrent] = useState('ch-overview')
  useEffect(() => saveLastChapter(entry.id), [entry.id])
  useEffect(() => {
    // The contents list follows the section at the top of the screen.
    if (typeof IntersectionObserver === 'undefined') return
    const seen = new Map<string, boolean>()
    const obs = new IntersectionObserver(
      (list) => {
        list.forEach((e) => seen.set(e.target.id, e.isIntersecting))
        const first = toc.find(([id]) => seen.get(id))
        if (first) setCurrent(first[0])
      },
      { rootMargin: '-120px 0px -50% 0px' },
    )
    toc.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entry.id])
  const jump = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    el.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true })
    setCurrent(id)
  }

  return (
    <main className="library chapter">
      <button type="button" className="link-button back-link" onClick={() => onView({ kind: 'topic', topicId: topic.id })}>
        <Icon name="chevron-left" size={18} />{topic.name}
      </button>
      <div className="chapter-head">
        <div>
          <p className="lesson-node">
            {topic.name} · Chapter {index + 1} · {minutes} min read
            {isRead && (
              <span className="read-badge">
                <Icon name="check" size={14} /> Read
              </span>
            )}
          </p>
          <h1>
            <RichText text={entry.title} />
          </h1>
        </div>
        <button
          type="button"
          className={`bookmark-button${isBookmarked ? ' is-on' : ''}`}
          aria-pressed={isBookmarked}
          onClick={() => onToggle('bookmarks', entry.id)}
        >
          <Icon name="bookmark" size={18} filled={isBookmarked} /> {isBookmarked ? 'Bookmarked' : 'Bookmark'}
        </button>
      </div>

      <div className="chapter-layout">
        <article className="chapter-main">
          <section className="chapter-section" id="ch-overview">
            <h2 tabIndex={-1}>Overview</h2>
            <div className="reader-text">
              <LessonText body={chapter.overview} />
            </div>
          </section>

          <section className="chapter-section" id="ch-ideas">
            <h2 tabIndex={-1}>Key ideas</h2>
            <div className="reader-text">
              <LessonText body={chapter.keyIdeas.map((k) => `- ${k}`)} />
            </div>
          </section>

          {chapter.equations.length > 0 && (
            <section className="chapter-section" id="ch-equations">
              <h2 tabIndex={-1}>Key equations</h2>
              <p className="chapter-hint">Hover or tap a formula to see its symbols and units.</p>
              <div className="chapter-equations">
                {chapter.equations.map((id) => (
                  <Formula key={id} id={id} />
                ))}
              </div>
            </section>
          )}

          {chapter.diagram && (
            <section className="chapter-section" id="ch-diagram">
              <h2 tabIndex={-1}>{Array.isArray(chapter.diagram) && chapter.diagram.length > 1 ? 'Diagrams' : 'Diagram'}</h2>
              {[chapter.diagram].flat().map((d) => (
                <RegionDiagram key={d} diagram={d} selected={null} onSelect={() => {}} checked answer="" />
              ))}
            </section>
          )}

          <section className="chapter-section" id="ch-terms">
            <h2 tabIndex={-1}>Key terms</h2>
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

          <section className="chapter-section chapter-sources" id="ch-sources">
            <h2 tabIndex={-1}>Sources</h2>
            <ul>
              {chapter.sources.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="chapter-hint">Summarized in our own words; see the books for full treatment.</p>
          </section>
          <button
            type="button"
            className={`${isRead ? 'secondary' : 'primary'} mark-read`}
            aria-pressed={isRead}
            onClick={() => onToggle('read', entry.id)}
          >
            {isRead ? (
              <>
                <Icon name="check" size={18} /> Read · tap to undo
              </>
            ) : (
              'Mark as read'
            )}
          </button>
        </article>
        <aside className="chapter-aside" aria-label="Related">
          <nav className="chapter-toc" aria-label="On this page">
            <p className="lesson-branch">On this page</p>
            <ul>
              {toc.map(([id, label]) => (
                <li key={id}>
                  <button type="button" className={current === id ? 'is-current' : ''} aria-current={current === id ? 'location' : undefined} onClick={() => jump(id)}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          {entry.nodeId && hasLesson.has(entry.nodeId) && (
            <p className="chapter-related">
              Related skill in the tree: <strong>{entry.title}</strong>.{' '}
              <button type="button" className="link-button" onClick={() => onRead(entry.nodeId!)}>
                Read its lesson
              </button>
            </p>
          )}
          {(chapterMaterials[entry.id] ?? []).length > 0 && (
            <section className="chapter-section">
              <h2>Related materials</h2>
              <ul className="related-materials">
                {chapterMaterials[entry.id].map((id) => {
                  const m = materials.find((x) => x.id === id)!
                  return (
                    <li key={id}>
                      <button type="button" className="related-chip" onClick={() => onView({ kind: 'material', id, from: entry.id })}>
                        <RichText text={m.name} />
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          )}
          {papers.some((p) => p.chapters.includes(entry.id)) && (
            <section className="chapter-section">
              <h2>Landmark papers</h2>
              <ul className="paper-list">
                {papers
                  .filter((p) => p.chapters.includes(entry.id))
                  .sort((a, b) => a.year - b.year)
                  .map((p) => (
                    <PaperCard key={p.doi} paper={p} showChapters={false} />
                  ))}
              </ul>
            </section>
          )}
        </aside>
      </div>

      <nav className="chapter-nav" aria-label="Chapters">
        {prev ? (
          <button type="button" className="secondary" onClick={() => onView({ kind: 'chapter', id: prev.id })}>
            <Icon name="arrow-left" size={16} /> {prev.title}
          </button>
        ) : (
          <span />
        )}
        {next && (
          <button type="button" className="secondary" onClick={() => onView({ kind: 'chapter', id: next.id })}>
            {next.title} <Icon name="arrow-right" size={16} />
          </button>
        )}
      </nav>
    </main>
  )
}

export default function LibraryScreen({
  view,
  library,
  onView,
  onToggle,
  onRead,
  casesDone,
  onCaseComplete,
  toolsUsed,
  onUseTool,
  onReplace,
  onHome,
}: {
  view: LibraryView
  library: LibraryState
  onView: (v: LibraryView) => void
  onToggle: Toggle
  onRead: (nodeId: string) => void
  casesDone: string[]
  /** Records a finished case; returns the XP awarded. */
  onCaseComplete: (id: string) => number
  toolsUsed: string[]
  onUseTool: (tool: ToolId) => void
  /** Updates the address without adding a history entry (tool settings). */
  onReplace: (v: LibraryView) => void
  onHome: () => void
}) {
  const notFound = <NotFound path={window.location.hash.slice(1) || '/library'} onHome={onHome} onLibrary={() => onView({ kind: 'topics' })} />
  const toTools = () => onView({ kind: 'tools' })
  const openMaterial = (id: string) => onView({ kind: 'material', id })
  const openChapter = (id: string) => onView({ kind: 'chapter', id })
  if (view.kind === 'tools') return <ToolsPage onView={onView} used={toolsUsed} />
  if (view.kind === 'compare')
    return (
      <CompareTool
        initial={view.ids}
        onBack={toTools}
        onOpenMaterial={openMaterial}
        onUse={() => onUseTool('compare')}
        onIdsChange={(ids) => onReplace({ kind: 'compare', ids })}
      />
    )
  if (view.kind === 'chart')
    return <ChartTool onBack={toTools} onCompare={(ids) => onView({ kind: 'compare', ids })} onOpenMaterial={openMaterial} onUse={() => onUseTool('chart')} />
  if (view.kind === 'phase')
    return (
      <PhaseExplorer
        onBack={toTools}
        onOpenChapter={openChapter}
        onUse={() => onUseTool('phase')}
        initialDiagram={view.diagram}
        onDiagram={(diagram) => onReplace({ kind: 'phase', diagram })}
      />
    )
  if (view.kind === 'stress') return <StressStrainTool onBack={toTools} onOpenMaterial={openMaterial} onUse={() => onUseTool('stress')} />
  if (view.kind === 'cell') return <UnitCellTool onBack={toTools} onOpenChapter={openChapter} onUse={() => onUseTool('cell')} />
  if (view.kind === 'diffusion') return <DiffusionTool onBack={toTools} onOpenChapter={openChapter} onUse={() => onUseTool('diffusion')} />
  if (view.kind === 'composite') return <CompositeTool onBack={toTools} onOpenChapter={openChapter} onUse={() => onUseTool('composite')} />
  if (view.kind === 'ellingham') return <EllinghamTool onBack={toTools} onOpenChapter={openChapter} onUse={() => onUseTool('ellingham')} />
  if (view.kind === 'jominy') return <JominyTool onBack={toTools} onOpenChapter={openChapter} onUse={() => onUseTool('jominy')} />
  if (view.kind === 'xrd') return <XrdTool onBack={toTools} onOpenChapter={openChapter} onUse={() => onUseTool('xrd')} />
  if (view.kind === 'bone') return <BoneTool onBack={toTools} onOpenChapter={openChapter} onUse={() => onUseTool('bone')} />
  if (view.kind === 'fatigue') return <FatigueTool onBack={toTools} onOpenChapter={openChapter} onUse={() => onUseTool('fatigue')} />
  if (view.kind === 'ttt') return <TttExplorer onBack={toTools} onOpenChapter={openChapter} onUse={() => onUseTool('ttt')} />
  if (view.kind === 'cases') return <CaseList done={casesDone} onOpen={(id) => onView({ kind: 'case', id })} />
  if (view.kind === 'case') {
    const study = caseStudies.find((c) => c.id === view.id)
    if (study)
      return (
        <CasePlayer
          key={study.id}
          study={study}
          onComplete={onCaseComplete}
          onBack={() => onView({ kind: 'cases' })}
          onOpenChapter={(id) => onView({ kind: 'chapter', id })}
        />
      )
    return notFound
  }
  if (view.kind === 'materials')
    return <MaterialsList onOpen={(id) => onView({ kind: 'material', id })} onBack={() => onView({ kind: 'topics' })} />
  if (view.kind === 'material') {
    if (!materials.some((m) => m.id === view.id)) return notFound
    const from = view.from ? entryById.get(view.from) : undefined
    return (
      <MaterialDetail
        id={view.id}
        backLabel={from ? from.title : 'Materials'}
        onBack={() => onView(from ? { kind: 'chapter', id: from.id } : { kind: 'materials' })}
        onOpenChapter={(id) => onView({ kind: 'chapter', id })}
      />
    )
  }
  if (view.kind === 'papers') return <PapersPage onBack={() => onView({ kind: 'topics' })} onOpenChapter={(id) => onView({ kind: 'chapter', id })} />
  if (view.kind === 'gallery') return <GalleryPage onBack={() => onView({ kind: 'topics' })} />
  if (view.kind === 'glossary') return <GlossaryPage onBack={() => onView({ kind: 'topics' })} onOpenChapter={(id) => onView({ kind: 'chapter', id })} />
  if (view.kind === 'chapter') {
    const entry = entryById.get(view.id)
    if (entry) return <Chapter entry={entry} library={library} onToggle={onToggle} onView={onView} onRead={onRead} />
    return notFound
  }
  if (view.kind === 'topic') {
    const topic = topicById.get(view.topicId)
    if (topic) return <Topic topic={topic} library={library} onView={onView} />
    return notFound
  }
  return <Topics library={library} onView={onView} />
}
