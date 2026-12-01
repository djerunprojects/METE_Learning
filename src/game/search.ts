// Global search: accent- and case-insensitive word matching with simple ranking.

export type ResultKind = 'skill' | 'course' | 'chapter' | 'material' | 'paper' | 'journal' | 'case' | 'term' | 'tool'

export interface SearchItem {
  kind: ResultKind
  /** Unique within its kind. */
  id: string
  title: string
  /** Short line under the title (group, topic, journal…). */
  subtitle: string
  /** Body text searched and used for the snippet. */
  text: string
  /** Extra words that count like the title (key terms, composition…). */
  keywords?: string
}

export interface IndexedItem extends SearchItem {
  nTitle: string
  nKeywords: string
  nText: string
}

export interface SearchResult {
  item: SearchItem
  score: number
  /** Body excerpt around the first match, or empty. */
  snippet: string
}

/** Lower-case, no accents or markup, punctuation as spaces: "Ni–Ti **Şahin**" → "ni ti sahin". */
export function normalize(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ı/g, 'i')
    .toLowerCase()
    .replace(/\*\*/g, '')
    .replace(/[^a-z0-9α-ω]+/g, ' ')
    .trim()
}

export function indexItems(items: SearchItem[]): IndexedItem[] {
  return items.map((i) => ({ ...i, nTitle: normalize(i.title), nKeywords: normalize(i.keywords ?? ''), nText: normalize(i.text) }))
}

const KIND_WEIGHT: Record<ResultKind, number> = { skill: 3, course: 3, tool: 3, chapter: 2, material: 2, case: 1, term: 1, paper: 0, journal: 0 }

/** Ranks the items for a query. Every word must match (as a word prefix) somewhere. */
export function search(index: IndexedItem[], query: string, limit = 60): SearchResult[] {
  const words = normalize(query).split(' ').filter(Boolean)
  if (!words.length) return []
  const prefix = (hay: string, w: string) => hay.startsWith(w) || hay.includes(` ${w}`)
  const out: SearchResult[] = []
  for (const item of index) {
    let score = 0
    let ok = true
    for (const w of words) {
      const inTitle = prefix(item.nTitle, w)
      const inKeys = prefix(item.nKeywords, w)
      const inText = prefix(item.nText, w)
      if (!inTitle && !inKeys && !inText) {
        ok = false
        break
      }
      score += inTitle ? 10 : inKeys ? 5 : 1
    }
    if (!ok) continue
    const q = words.join(' ')
    if (item.nTitle === q) score += 30
    else if (item.nTitle.startsWith(q)) score += 15
    score += KIND_WEIGHT[item.kind]
    out.push({ item, score, snippet: snippet(item.text, words) })
  }
  return out.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title)).slice(0, limit)
}

/** About 140 characters of the body around the first matching word. */
export function snippet(text: string, words: string[], width = 140): string {
  const plain = text.replace(/\*\*/g, '')
  const n = normalize(plain)
  let pos = -1
  for (const w of words) {
    const i = n.indexOf(w)
    if (i >= 0 && (pos < 0 || i < pos)) pos = i
  }
  if (pos < 0) return plain.length > width ? `${plain.slice(0, width).trimEnd()}…` : plain
  // Normalized text is about as long as the original; map the position proportionally.
  const at = Math.round((pos / Math.max(1, n.length)) * plain.length)
  const start = Math.max(0, at - 40)
  const end = Math.min(plain.length, start + width)
  return `${start > 0 ? '…' : ''}${plain.slice(start, end).trim()}${end < plain.length ? '…' : ''}`
}
