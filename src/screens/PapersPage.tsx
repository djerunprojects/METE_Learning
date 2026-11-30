import { useState } from 'react'
import { entryById } from '../content/library'
import { journals } from '../content/library/journals'
import { papers } from '../content/library/papers'
import type { Paper } from '../content'
import { RichText } from '../ui/RichText'
import { Icon } from '../ui/Icon'

const AREAS = [...new Set(papers.map((p) => p.area))]

/** One paper: year, title linked to its DOI, authors, journal and our summary. */
export function PaperCard({ paper, onOpenChapter, showChapters = true }: { paper: Paper; onOpenChapter?: (id: string) => void; showChapters?: boolean }) {
  return (
    <li className="paper">
      <span className="paper-year">{paper.year}</span>
      <div className="paper-body">
        <a className="paper-title" href={`https://doi.org/${paper.doi}`} target="_blank" rel="noopener noreferrer">
          {paper.title}
          <span className="sr-only"> (opens the publisher's page)</span> <Icon name="external" size={14} />
        </a>
        <span className="paper-meta">
          {paper.authors} · <em>{paper.journal}</em>
        </span>
        <p className="paper-summary">
          <RichText text={paper.summary} />
        </p>
        {showChapters && onOpenChapter && (
          <span className="glossary-chapters">
            {paper.chapters.map((c) => (
              <button key={c} type="button" className="link-button" onClick={() => onOpenChapter(c)}>
                {entryById.get(c)?.title}
              </button>
            ))}
          </span>
        )}
      </div>
    </li>
  )
}

/** Landmark papers and major journals. */
export function PapersPage({ onBack, onOpenChapter }: { onBack: () => void; onOpenChapter: (id: string) => void }) {
  const [tab, setTab] = useState<'papers' | 'journals'>('papers')
  const [area, setArea] = useState<string>('all')
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const shown = papers
    .filter((p) => area === 'all' || p.area === area)
    .filter((p) => !q || [p.title, p.authors, p.journal, p.summary, String(p.year)].join(' ').toLowerCase().includes(q))
  const areas = AREAS.filter((a) => shown.some((p) => p.area === a))

  return (
    <main className="library">
      <button type="button" className="link-button back-link" onClick={onBack}>
        <Icon name="chevron-left" size={18} />Library
      </button>
      <h1>Papers & journals</h1>
      <p className="skills-intro">
        {papers.length} landmark papers that shaped materials science and engineering, and {journals.length} major journals. Titles link to
        the publisher's page through each paper's DOI; summaries are our own.
      </p>
      <div className="segmented" role="radiogroup" aria-label="Show">
        {(['papers', 'journals'] as const).map((t) => (
          <button key={t} type="button" role="radio" aria-checked={tab === t} className={tab === t ? 'is-active' : ''} onClick={() => setTab(t)}>
            {t === 'papers' ? `Landmark papers (${papers.length})` : `Journals (${journals.length})`}
          </button>
        ))}
      </div>

      {tab === 'papers' ? (
        <>
          <input
            type="search"
            className="library-search papers-search"
            placeholder="Search titles, authors, journals or years"
            aria-label="Search papers"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="segmented material-filter" role="radiogroup" aria-label="Topic area">
            {['all', ...AREAS].map((a) => (
              <button key={a} type="button" role="radio" aria-checked={area === a} className={area === a ? 'is-active' : ''} onClick={() => setArea(a)}>
                {a === 'all' ? 'All' : a}
              </button>
            ))}
          </div>
          {q && <p className="chapter-hint">{shown.length} found</p>}
          {areas.map((a) => (
            <section key={a} className="library-layer">
              <h2 className="section-title">{a}</h2>
              <ul className="paper-list">
                {shown
                  .filter((p) => p.area === a)
                  .sort((x, y) => x.year - y.year)
                  .map((p) => (
                    <PaperCard key={p.doi} paper={p} onOpenChapter={onOpenChapter} />
                  ))}
              </ul>
            </section>
          ))}
        </>
      ) : (
        <ul className="paper-list journal-list">
          {journals.map((j) => (
            <li key={j.name} className="paper">
              <div className="paper-body">
                <span className="paper-title is-plain">{j.name}</span>
                <span className="paper-meta">{j.publisher}</span>
                <p className="paper-summary">{j.scope}</p>
                <span className="glossary-chapters">
                  {j.chapters.map((c) => (
                    <button key={c} type="button" className="link-button" onClick={() => onOpenChapter(c)}>
                      {entryById.get(c)?.title}
                    </button>
                  ))}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
