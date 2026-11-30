import { useState } from 'react'
import { entryById } from '../content/library'
import { glossaryEntries, initial } from '../content/library/glossaryPage'
import { RichText } from '../ui/RichText'
import { Icon } from '../ui/Icon'

const LETTERS = [...new Set(glossaryEntries.map((e) => initial(e.term)))]

/** A–Z list of every acronym and key term, with search and links to chapters. */
export function GlossaryPage({ onBack, onOpenChapter }: { onBack: () => void; onOpenChapter: (id: string) => void }) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const shown = q
    ? glossaryEntries.filter((e) => e.term.toLowerCase().includes(q) || e.definition.toLowerCase().includes(q))
    : glossaryEntries
  const letters = LETTERS.filter((l) => shown.some((e) => initial(e.term) === l))

  return (
    <main className="library">
      <button type="button" className="link-button back-link" onClick={onBack}>
        <Icon name="chevron-left" size={18} />Library
      </button>
      <h1>Glossary</h1>
      <p className="skills-intro">
        {glossaryEntries.length} acronyms and key terms from the Library. Tap a chapter name to read more.
      </p>
      <input
        type="search"
        className="library-search"
        placeholder="Search terms and definitions"
        aria-label="Search the glossary"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {!q && (
        <nav className="letter-bar" aria-label="Jump to letter">
          {letters.map((l) => (
            <a key={l} href={`#glossary-${l}`} onClick={(e) => {
              e.preventDefault()
              document.getElementById(`glossary-${l}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}>
              {l}
            </a>
          ))}
        </nav>
      )}
      {q && (
        <p className="chapter-hint" aria-live="polite">
          {shown.length} match{shown.length === 1 ? '' : 'es'}
        </p>
      )}
      {letters.map((l) => (
        <section key={l} className="glossary-letter" aria-labelledby={`glossary-${l}`}>
          <h2 id={`glossary-${l}`} className="section-title">
            {l === '#' ? 'Symbols' : l}
          </h2>
          <dl className="term-list">
            {shown
              .filter((e) => initial(e.term) === l)
              .map((e) => (
                <div key={`${e.kind}-${e.term}`} className="term">
                  <dt>
                    {e.term}
                    {e.kind === 'acronym' && <span className="glossary-tag">Acronym</span>}
                  </dt>
                  <dd>
                    <RichText text={e.definition} />
                    {e.chapters.length > 0 && (
                      <span className="glossary-chapters">
                        {e.chapters.map((c) => (
                          <button key={c} type="button" className="link-button" onClick={() => onOpenChapter(c)}>
                            {entryById.get(c)?.title}
                          </button>
                        ))}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
          </dl>
        </section>
      ))}
    </main>
  )
}
