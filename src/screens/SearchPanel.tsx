import { useEffect, useMemo, useRef, useState } from 'react'
import { branches, nodes } from '../content'
import { lessons } from '../content/bank'
import { courses } from '../content/courses'
import { libraryEntries, topicById } from '../content/library'
import { caseStudies } from '../content/library/cases'
import { glossaryEntries } from '../content/library/glossaryPage'
import { journals } from '../content/library/journals'
import { materials } from '../content/library/materials'
import { papers } from '../content/library/papers'
import { indexItems, search } from '../game/search'
import type { ResultKind, SearchItem, SearchResult } from '../game/search'
import { Icon } from '../ui/Icon'
import type { LibraryView } from './LibraryScreen'
import { TOOLS } from './toolsList'

/** Where a search result leads. */
export type SearchTarget = { kind: 'skill'; id: string } | { kind: 'course'; id: string } | { kind: 'library'; view: LibraryView }

const RECENT_KEY = 'mete-learning-recent-searches'

const KINDS: { kind: ResultKind; title: string; icon: string }[] = [
  { kind: 'skill', title: 'Skills', icon: 'tree' },
  { kind: 'course', title: 'Course paths', icon: 'layers' },
  { kind: 'tool', title: 'Tools', icon: 'tool' },
  { kind: 'chapter', title: 'Library chapters', icon: 'book' },
  { kind: 'material', title: 'Materials', icon: 'target' },
  { kind: 'case', title: 'Case studies', icon: 'help' },
  { kind: 'term', title: 'Glossary', icon: 'bookmark' },
  { kind: 'paper', title: 'Papers', icon: 'external' },
  { kind: 'journal', title: 'Journals', icon: 'book' },
]

/** Shown before typing: a few places people go most, one tap away. */
const POPULAR: { title: string; icon: string; target: SearchTarget }[] = [
  {
    title: 'Phase diagram explorer',
    icon: 'chart',
    target: {
      kind: 'library',
      view: TOOLS.find((t) => t.id === 'phase')!.view,
    },
  },
  {
    title: 'TTT/CCT explorer',
    icon: 'chart',
    target: { kind: 'library', view: TOOLS.find((t) => t.id === 'ttt')!.view },
  },
  {
    title: 'Materials encyclopedia',
    icon: 'target',
    target: { kind: 'library', view: { kind: 'materials' } },
  },
  {
    title: 'Glossary',
    icon: 'bookmark',
    target: { kind: 'library', view: { kind: 'glossary' } },
  },
  {
    title: 'Case studies',
    icon: 'help',
    target: { kind: 'library', view: { kind: 'cases' } },
  },
]

const branchName = new Map(branches.map((b) => [b.id, b.name]))

function buildIndex() {
  const items: SearchItem[] = [
    ...nodes.map((n) => {
      const l = lessons[n.id]
      return {
        kind: 'skill' as const,
        id: n.id,
        title: n.title,
        subtitle: `Skill · ${branchName.get(n.branch) ?? ''}`,
        text: [n.summary, ...(l ? [...l.cards.flatMap((c) => [c.title, ...c.body]), ...l.keyPoints] : [])].join(' '),
      }
    }),
    ...courses.map((c) => ({
      kind: 'course' as const,
      id: c.id,
      title: `${c.code} ${c.name}`,
      subtitle: `Course path · ${c.kind === 'must' ? `Year ${c.year}, must course` : 'Technical elective'}`,
      text: c.summary,
      keywords: `${c.id} ${c.code.slice(5)}`,
    })),
    ...TOOLS.map((t) => ({
      kind: 'tool' as const,
      id: t.id,
      title: t.title,
      subtitle: 'Tool',
      text: t.description,
      keywords: t.keywords,
    })),
    ...libraryEntries.map((e) => ({
      kind: 'chapter' as const,
      id: e.id,
      title: e.title,
      subtitle: `Chapter · ${topicById.get(e.topicId)?.name ?? ''}`,
      text: [e.summary, ...e.body.overview, ...e.body.keyIdeas].join(' '),
      keywords: e.body.terms.map((t) => t.term).join(' '),
    })),
    ...materials.map((m) => ({
      kind: 'material' as const,
      id: m.id,
      title: m.name,
      subtitle: `Material · ${m.group}`,
      text: [m.why, ...m.uses, m.bio ?? ''].join(' '),
      keywords: `${m.group} ${m.composition} ${m.condition}`,
    })),
    ...caseStudies.map((c) => ({
      kind: 'case' as const,
      id: c.id,
      title: c.title,
      subtitle: `Case study · ${c.kind === 'failure' ? 'Failure investigation' : 'Material selection'}`,
      text: [c.summary, ...c.intro].join(' '),
    })),
    ...glossaryEntries.map((g) => ({
      kind: 'term' as const,
      id: `${g.kind}:${g.term}`,
      title: g.term,
      subtitle: g.kind === 'acronym' ? 'Acronym' : 'Key term',
      text: g.definition,
    })),
    ...papers.map((p) => ({
      kind: 'paper' as const,
      id: p.doi,
      title: p.title,
      subtitle: `Paper · ${p.authors.split(',')[0]} · ${p.year}`,
      text: p.summary,
      keywords: `${p.authors} ${p.journal} ${p.area}`,
    })),
    ...journals.map((j) => ({
      kind: 'journal' as const,
      id: j.name,
      title: j.name,
      subtitle: `Journal · ${j.publisher}`,
      text: j.scope,
    })),
  ]
  return indexItems(items)
}

function targetOf(r: SearchResult): SearchTarget {
  const { kind, id } = r.item
  switch (kind) {
    case 'skill':
      return { kind: 'skill', id }
    case 'course':
      return { kind: 'course', id }
    case 'chapter':
      return { kind: 'library', view: { kind: 'chapter', id } }
    case 'material':
      return { kind: 'library', view: { kind: 'material', id } }
    case 'case':
      return { kind: 'library', view: { kind: 'case', id } }
    case 'tool':
      return { kind: 'library', view: TOOLS.find((t) => t.id === id)!.view }
    case 'term': {
      const g = glossaryEntries.find((e) => `${e.kind}:${e.term}` === id)
      return {
        kind: 'library',
        view: g && g.chapters[0] ? { kind: 'chapter', id: g.chapters[0] } : { kind: 'glossary' },
      }
    }
    default:
      return { kind: 'library', view: { kind: 'papers' } }
  }
}

function loadRecent(): string[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]')
    return Array.isArray(v) ? v.filter((s): s is string => typeof s === 'string').slice(0, 6) : []
  } catch {
    return []
  }
}

function saveRecent(list: string[]) {
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 6)))
  } catch {
    // Not critical.
  }
}

/** Highlights the query words inside a piece of text. */
function Highlight({ text, words }: { text: string; words: string[] }) {
  if (!words.length) return <>{text}</>
  const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const parts = text.split(new RegExp(`(${escaped.join('|')})`, 'gi'))
  return <>{parts.map((p, i) => (words.some((w) => w.toLowerCase() === p.toLowerCase()) ? <mark key={i}>{p}</mark> : <span key={i}>{p}</span>))}</>
}

export default function SearchPanel({ onClose, onOpen }: { onClose: () => void; onOpen: (t: SearchTarget) => void }) {
  const index = useMemo(() => buildIndex(), [])
  const [query, setQuery] = useState('')
  const [recent, setRecent] = useState(loadRecent)
  const inputRef = useRef<HTMLInputElement>(null)
  const results = useMemo(() => search(index, query), [index, query])
  const [active, setActive] = useState(-1)
  // The results in the order they are shown (grouped, at most 8 per group), for arrow-key navigation.
  const shown = useMemo(() => KINDS.flatMap(({ kind }) => results.filter((r) => r.item.kind === kind).slice(0, 8)), [results])
  useEffect(() => {
    if (active >= 0) document.getElementById(`search-opt-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [active])
  const words = query
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 1)

  useEffect(() => {
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const open = (r: SearchResult) => {
    const q = query.trim()
    if (q) {
      const next = [q, ...recent.filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 6)
      setRecent(next)
      saveRecent(next)
    }
    onOpen(targetOf(r))
  }

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search">
      <div className="search-panel">
        <div className="search-bar">
          <Icon name="search" size={20} />
          <input
            ref={inputRef}
            type="search"
            className="search-input"
            placeholder="Search skills, chapters, materials, papers…"
            aria-label="Search everything"
            role="combobox"
            aria-expanded={shown.length > 0}
            aria-controls="search-results"
            aria-activedescendant={active >= 0 ? `search-opt-${active}` : undefined}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(-1)
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' && shown.length) {
                e.preventDefault()
                setActive((a) => (a + 1) % shown.length)
              } else if (e.key === 'ArrowUp' && shown.length) {
                e.preventDefault()
                setActive((a) => (a <= 0 ? shown.length - 1 : a - 1))
              } else if (e.key === 'Enter' && shown.length) open(shown[Math.max(active, 0)])
            }}
          />
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close search">
            <Icon name="x" size={22} />
          </button>
        </div>

        <div className="search-body">
          {!query.trim() ? (
            <div className="search-empty">
              {recent.length > 0 && (
                <>
                  <h2 className="lesson-branch">Recent searches</h2>
                  <ul className="search-recent">
                    {recent.map((r) => (
                      <li key={r}>
                        <button
                          type="button"
                          className="search-chip"
                          onClick={() => {
                            setQuery(r)
                            setActive(-1)
                          }}
                        >
                          <Icon name="clock" size={16} /> {r}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <h2 className="lesson-branch">Popular</h2>
              <ul className="search-popular">
                {POPULAR.map((p) => (
                  <li key={p.title}>
                    <button type="button" className="search-result search-popular-item" onClick={() => onOpen(p.target)}>
                      <span className="search-result-title">
                        <Icon name={p.icon} size={18} /> {p.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <h2 className="lesson-branch">Try</h2>
              <ul className="search-recent">
                {['martensite', 'titanium', 'fatigue', 'Bragg', 'lever rule', 'polymer'].map((r) => (
                  <li key={r}>
                    <button
                      type="button"
                      className="search-chip"
                      onClick={() => {
                        setQuery(r)
                        setActive(-1)
                      }}
                    >
                      {r}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : results.length === 0 ? (
            <p className="search-none" role="status">
              Nothing found for “{query.trim()}”. Try a shorter word or a different spelling.
            </p>
          ) : (
            <div aria-live="polite" id="search-results" role="listbox" aria-label="Results">
              <p className="sr-only" role="status">
                {results.length} results
              </p>
              {KINDS.map(({ kind, title, icon }) => {
                const group = results.filter((r) => r.item.kind === kind)
                if (!group.length) return null
                return (
                  <section key={kind} className="search-group">
                    <h2 className="search-group-title">
                      <Icon name={icon} size={16} /> {title} <span>{group.length}</span>
                    </h2>
                    <ul role="listbox" aria-label={title}>
                      {group.slice(0, 8).map((r) => {
                        const i = shown.indexOf(r)
                        return (
                          <li key={`${kind}:${r.item.id}`} role="presentation">
                            <button
                              type="button"
                              id={`search-opt-${i}`}
                              role="option"
                              aria-selected={i === active}
                              className={`search-result${i === active ? ' is-active' : ''}`}
                              onClick={() => open(r)}
                              onMouseMove={() => setActive(i)}
                            >
                              <span className="search-result-title">
                                <Highlight text={r.item.title.replace(/\*\*/g, '')} words={words} />
                              </span>
                              <span className="search-result-sub">{r.item.subtitle}</span>
                              {r.snippet && (
                                <span className="search-result-snippet">
                                  <Highlight text={r.snippet} words={words} />
                                </span>
                              )}
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </section>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
