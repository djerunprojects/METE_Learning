import { glossary } from '../glossary'
import { libraryEntries } from './index'

/** One Glossary entry: an acronym or a key term from the Library chapters. */
export interface GlossaryEntry {
  term: string
  definition: string
  kind: 'acronym' | 'term'
  /** Chapters that define this term (empty for acronyms). */
  chapters: string[]
}

/** First letter used for grouping: Greek and other symbols go under "#". */
export const initial = (term: string) => {
  const c = term.trim()[0]?.toUpperCase() ?? '#'
  return c >= 'A' && c <= 'Z' ? c : '#'
}

function build(): GlossaryEntry[] {
  const byKey = new Map<string, GlossaryEntry>()
  for (const [key, full] of Object.entries(glossary)) byKey.set(`a:${key}`, { term: key, definition: full, kind: 'acronym', chapters: [] })
  for (const e of libraryEntries)
    for (const t of e.body.terms) {
      const k = `t:${t.term.toLowerCase()}`
      const existing = byKey.get(k)
      if (existing) existing.chapters.push(e.id)
      else byKey.set(k, { term: t.term, definition: t.definition, kind: 'term', chapters: [e.id] })
    }
  return [...byKey.values()].sort((a, b) => {
    const ia = initial(a.term)
    const ib = initial(b.term)
    if (ia !== ib) return ia === '#' ? 1 : ib === '#' ? -1 : ia.localeCompare(ib)
    return a.term.localeCompare(b.term, 'en', { sensitivity: 'base' })
  })
}

/** Every acronym and key term, A–Z. Terms defined in several chapters appear once. */
export const glossaryEntries: GlossaryEntry[] = build()
