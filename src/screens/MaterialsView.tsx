import { useState } from 'react'
import { FAMILY_NAMES, materials, RATING_NAMES, RATING_SCALES } from '../content/library/materials'
import type { MaterialEntry, MaterialFamily, MaterialRatings } from '../content/library/materials'
import { entryById } from '../content/library'
import { chapterMaterials } from '../content/library/links'
import { RichText } from '../ui/RichText'
import { Icon } from '../ui/Icon'
import { usePageTitle } from '../ui/pageTitle'

/** A sortable property: label, unit and how to read it from a material. */
interface SortKey {
  id: string
  label: string
  unit: string
  get: (m: MaterialEntry) => number | undefined
  /** Sort high to low by default (true) or low to high. */
  desc: boolean
}

const fmt = (v: number) => (Math.abs(v) >= 100 ? Math.round(v).toLocaleString('en-US') : Number(v.toPrecision(3)).toString())

const strengthLabel = (m: MaterialEntry) =>
  m.strengthKind === 'tensile' ? 'Tensile strength' : m.strengthKind === 'flexural' ? 'Flexural strength' : 'Compressive strength'

const SORTS: SortKey[] = [
  { id: 'name', label: 'Name', unit: '', get: () => undefined, desc: false },
  { id: 'density', label: 'Density', unit: 'g/cm³', get: (m) => m.density, desc: false },
  { id: 'modulus', label: 'Young’s modulus', unit: 'GPa', get: (m) => m.modulus, desc: true },
  { id: 'strength', label: 'Strength', unit: 'MPa', get: (m) => m.strength, desc: true },
  { id: 'specific-strength', label: 'Strength / density', unit: 'MPa per g/cm³', get: (m) => m.strength / m.density, desc: true },
  { id: 'specific-stiffness', label: 'Modulus / density', unit: 'GPa per g/cm³', get: (m) => m.modulus / m.density, desc: true },
  { id: 'toughness', label: 'Fracture toughness', unit: 'MPa·√m', get: (m) => m.toughness, desc: true },
  { id: 'melting', label: 'Melting (or decomposition) point', unit: '°C', get: (m) => m.melting, desc: true },
  { id: 'conductivity', label: 'Thermal conductivity', unit: 'W/(m·K)', get: (m) => m.conductivity, desc: true },
  { id: 'expansion', label: 'Thermal expansion', unit: '10⁻⁶/°C', get: (m) => m.expansion, desc: false },
  { id: 'usage', label: 'Industry usage', unit: '/ 5', get: (m) => m.ratings.usage, desc: true },
  { id: 'cost', label: 'Production cost', unit: '/ 5', get: (m) => m.ratings.cost, desc: false },
  { id: 'difficulty', label: 'Production difficulty', unit: '/ 5', get: (m) => m.ratings.difficulty, desc: false },
]

const RATING_KEYS = Object.keys(RATING_NAMES) as (keyof MaterialRatings)[]
const SHORT: Record<keyof MaterialRatings, string> = { usage: 'Usage', cost: 'Cost', difficulty: 'Difficulty' }

/** Five dots, the first `value` filled. */
function Dots({ value, label }: { value: number; label: string }) {
  return (
    <span className="rating-dots" role="img" aria-label={`${label}: ${value} of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= value ? 'is-on' : ''} />
      ))}
    </span>
  )
}

function RatingRow({ m }: { m: MaterialEntry }) {
  return (
    <span className="material-ratings">
      {RATING_KEYS.map((k) => (
        <span key={k} className="material-rating">
          {SHORT[k]} <Dots value={m.ratings[k]} label={RATING_NAMES[k]} />
        </span>
      ))}
    </span>
  )
}

type Filter = MaterialFamily | 'all' | 'bio'

const FAMILIES = Object.keys(FAMILY_NAMES) as MaterialFamily[]

export function MaterialsList({ onOpen, onBack }: { onOpen: (id: string) => void; onBack: () => void }) {
  const [family, setFamily] = useState<Filter>('all')
  const [sortId, setSortId] = useState('name')
  const sort = SORTS.find((s) => s.id === sortId)!

  const shown = materials
    .filter((m) => family === 'all' || (family === 'bio' ? Boolean(m.bio) : m.family === family))
    .sort((a, b) => {
      if (sort.id === 'name') return a.name.localeCompare(b.name)
      const va = sort.get(a)
      const vb = sort.get(b)
      if (va === undefined) return vb === undefined ? a.name.localeCompare(b.name) : 1
      if (vb === undefined) return -1
      return sort.desc ? vb - va : va - vb
    })

  return (
    <main className="library">
      <button type="button" className="link-button back-link" onClick={onBack}>
        <Icon name="chevron-left" size={18} />Library
      </button>
      <h1>Materials encyclopedia</h1>
      <p className="skills-intro">
        Typical room-temperature properties of {materials.length} engineering materials, with 1–5 ratings for industry usage,
        production cost and production difficulty. Real values vary with composition, processing and direction, and ratings are
        approximate estimates, so use these for comparison, not design.
      </p>

      <div className="segmented material-filter" role="radiogroup" aria-label="Material class">
        {(['all', ...FAMILIES, 'bio'] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            role="radio"
            aria-checked={family === f}
            className={family === f ? 'is-active' : ''}
            onClick={() => setFamily(f)}
          >
            {f === 'all' ? 'All' : f === 'bio' ? 'Biomedical' : FAMILY_NAMES[f]}
          </button>
        ))}
      </div>

      <label className="material-sort">
        Sort by{' '}
        <select value={sortId} onChange={(e) => setSortId(e.target.value)}>
          {SORTS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
              {s.id === 'name' ? '' : s.desc ? ' (highest first)' : ' (lowest first)'}
            </option>
          ))}
        </select>
      </label>
      {sort.id === 'strength' || sort.id === 'specific-strength' ? (
        <p className="chapter-hint">Ceramics and glasses list flexural strength and concrete compressive strength, so compare within a class.</p>
      ) : null}

      <ul className="material-list">
        {shown.map((m) => {
          const v = sort.get(m)
          return (
            <li key={m.id}>
              <button type="button" className="material-card" onClick={() => onOpen(m.id)}>
                <span className="lesson-branch">{m.group}</span>
                <span className="chapter-link-title">
                  <RichText text={m.name} />
                </span>
                <span className="material-condition">{m.condition}</span>
                <span className="material-stats">
                  <span>
                    <b>{fmt(m.density)}</b> g/cm³
                  </span>
                  <span>
                    E <b>{fmt(m.modulus)}</b> GPa
                  </span>
                  <span>
                    σ <b>{fmt(m.strength)}</b> MPa
                  </span>
                </span>
                <RatingRow m={m} />
                {sort.id !== 'name' && !['density', 'modulus', 'strength', 'usage', 'cost', 'difficulty'].includes(sort.id) && (
                  <span className="material-sorted">
                    {sort.label}: <b>{v === undefined ? 'n/a' : fmt(v)}</b> {v === undefined ? '' : sort.unit}
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
      <p className="chapter-hint">
        Shown: {shown.length}. Sources: Callister & Rethwisch, Appendix B; ASM Handbook data; Ashby, Materials Selection in Mechanical Design; producer data
        sheets.
      </p>
    </main>
  )
}

/** Chapters that link to each material (the reverse of `chapterMaterials`). */
const chaptersFor = new Map<string, string[]>()
for (const [chapter, ids] of Object.entries(chapterMaterials))
  for (const id of ids) chaptersFor.set(id, [...(chaptersFor.get(id) ?? []), chapter])

export function MaterialDetail({
  id,
  backLabel,
  onBack,
  onOpenChapter,
}: {
  id: string
  backLabel: string
  onBack: () => void
  onOpenChapter: (chapterId: string) => void
}) {
  const m = materials.find((x) => x.id === id)
  usePageTitle(m?.name)
  if (!m) return null
  const readMore = (chaptersFor.get(m.id) ?? []).flatMap((c) => entryById.get(c) ?? [])
  const rows: [string, string][] = [
    ['Density', `${fmt(m.density)} g/cm³`],
    ['Young’s modulus', `${fmt(m.modulus)} GPa`],
    ...(m.yield !== undefined ? ([['Yield strength', `${fmt(m.yield)} MPa`]] as [string, string][]) : []),
    [strengthLabel(m), `${fmt(m.strength)} MPa`],
    ...(m.elongation !== undefined ? ([['Elongation at break', `${fmt(m.elongation)} %`]] as [string, string][]) : []),
    ...(m.toughness !== undefined ? ([['Fracture toughness', `${fmt(m.toughness)} MPa·√m`]] as [string, string][]) : []),
    ...(m.melting !== undefined ? ([[m.decomposes ? 'Decomposes at' : 'Melting point', `${fmt(m.melting)} °C`]] as [string, string][]) : []),
    ...(m.glass !== undefined ? ([['Glass transition', `${fmt(m.glass)} °C`]] as [string, string][]) : []),
    ['Thermal conductivity', `${fmt(m.conductivity)} W/(m·K)`],
    ['Thermal expansion', `${fmt(m.expansion)} × 10⁻⁶/°C`],
    ['Strength / density', `${fmt(m.strength / m.density)} MPa per g/cm³`],
    ['Modulus / density', `${fmt(m.modulus / m.density)} GPa per g/cm³`],
  ]
  return (
    <main className="library chapter">
      <button type="button" className="link-button back-link" onClick={onBack}>
        <Icon name="chevron-left" size={18} />{backLabel}
      </button>
      <p className="lesson-node">
        {FAMILY_NAMES[m.family]} · {m.group}
      </p>
      <h1>
        <RichText text={m.name} />
      </h1>

      <section className="chapter-section">
        <h2>Composition and condition</h2>
        <p className="reader-text">
          {m.composition} <span className="material-condition">({m.condition}; compositions in wt% unless stated)</span>
        </p>
      </section>

      <section className="chapter-section">
        <h2>Typical properties</h2>
        <table className="property-table">
          <tbody>
            {rows.map(([k, v]) => (
              <tr key={k}>
                <th scope="row">{k}</th>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="chapter-hint">Room-temperature values for the stated condition. Real values vary with composition, processing and test direction.</p>
      </section>

      <section className="chapter-section">
        <h2>Ratings</h2>
        <dl className="term-list">
          {RATING_KEYS.map((k) => (
            <div key={k} className="term rating-term">
              <dt>
                {RATING_NAMES[k]} <Dots value={m.ratings[k]} label={RATING_NAMES[k]} />{' '}
                <span className="rating-score">{m.ratings[k]}/5</span>
              </dt>
              <dd>{RATING_SCALES[k][m.ratings[k] - 1]}</dd>
            </div>
          ))}
        </dl>
        {m.ratingNote && (
          <p className="reader-text rating-note">
            <RichText text={m.ratingNote} />
          </p>
        )}
        <p className="chapter-hint">Approximate, judgment-based estimates; prices change with markets.</p>
      </section>

      {m.bio && (
        <section className="chapter-section">
          <h2>In the body</h2>
          <p className="reader-text">
            <RichText text={m.bio} />
          </p>
        </section>
      )}

      <section className="chapter-section">
        <h2>Why it is chosen</h2>
        <p className="reader-text">
          <RichText text={m.why} />
        </p>
      </section>

      <section className="chapter-section">
        <h2>Typical uses</h2>
        <ul className="reader-text lesson-list">
          {m.uses.map((u) => (
            <li key={u}>
              <RichText text={u} />
            </li>
          ))}
        </ul>
      </section>

      {readMore.length > 0 && (
        <section className="chapter-section">
          <h2>Read more in the Library</h2>
          <ul className="related-materials">
            {readMore.map((e) => (
              <li key={e.id}>
                <button type="button" className="related-chip is-chapter" onClick={() => onOpenChapter(e.id)}>
                  <RichText text={e.title} />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}
