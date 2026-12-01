import { formulas, nodes, parseExpression } from '../content'
import type { SkillLesson } from '../content'
import type { Course } from '../content/courses'
import { entryById } from '../content/library'
import { Sym } from '../ui/Formula'
import { Icon } from '../ui/Icon'
import { RichText } from '../ui/RichText'

const nodeById = new Map(nodes.map((n) => [n.id, n]))

/** A formula written out for paper: no hover cards, symbols listed underneath. */
function PrintFormula({ id }: { id: string }) {
  const f = formulas[id]
  const tokens = parseExpression(f.expression)
  return (
    <div className="sheet-formula">
      <p className="sheet-formula-name">{f.name}</p>
      <p className="sheet-formula-expr">
        {tokens.map((t, i) => {
          const sup = i > 0 && tokens[i - 1].text.endsWith('^')
          const text = t.symbol ? t.text : t.text.replace(/\^$/, '')
          if (t.symbol) return sup ? <sup key={i}><Sym symbol={t.symbol} /></sup> : <Sym key={i} symbol={t.symbol} />
          return <span key={i}>{text}</span>
        })}
      </p>
      <p className="sheet-symbols">
        {f.symbols.map((s, i) => (
          <span key={s.symbol}>
            {i > 0 && '; '}
            <Sym symbol={s.symbol} /> {s.name}
            {s.unit && s.unit !== 'dimensionless' && ` (${s.unit})`}
          </span>
        ))}
      </p>
    </div>
  )
}

/** One page to revise a course from: key points, formulas and key terms of its skills. */
export default function CheatSheet({ course, lessons, onBack }: { course: Course; lessons: Record<string, SkillLesson>; onBack: () => void }) {
  const seen = new Set<string>()
  const sections = course.skills.map((id) => {
    const chapter = entryById.get(id)
    const lesson = lessons[id]
    const ids = [...(chapter?.body.equations ?? []), ...(lesson?.cards.flatMap((c) => (c.formula ? [c.formula] : [])) ?? [])]
    const fresh = [...new Set(ids)].filter((f) => formulas[f] && !seen.has(f))
    fresh.forEach((f) => seen.add(f))
    return { id, title: nodeById.get(id)!.title, points: lesson?.keyPoints ?? [], formulas: fresh, terms: chapter?.body.terms ?? [] }
  })

  return (
    <main className="tree courses sheet">
      <div className="sheet-actions no-print">
        <button type="button" className="link-button back-link" onClick={onBack}>
          <Icon name="chevron-left" size={18} /> {course.code}
        </button>
        <button type="button" className="primary" onClick={() => window.print()}>
          <Icon name="download" size={18} /> Print or save as PDF
        </button>
      </div>
      <p className="lesson-branch">{course.code} · Cheat sheet</p>
      <h1>{course.name}</h1>
      <p className="sheet-intro">
        Key points, formulas and terms from the {course.skills.length} skills of this course, from the METE Learning lessons and Library
        chapters. Unofficial study aid.
      </p>
      <div className="sheet-body">
        {sections.map((s) => (
          <section key={s.id} className="sheet-section" aria-labelledby={`sheet-${s.id}`}>
            <h2 id={`sheet-${s.id}`}>
              <RichText text={s.title} />
            </h2>
            {s.points.length > 0 && (
              <ul className="sheet-points">
                {s.points.map((p) => (
                  <li key={p}>
                    <RichText text={p} />
                  </li>
                ))}
              </ul>
            )}
            {s.formulas.map((f) => (
              <PrintFormula key={f} id={f} />
            ))}
            {s.terms.length > 0 && (
              <dl className="sheet-terms">
                {s.terms.map((t) => (
                  <div key={t.term}>
                    <dt>
                      <RichText text={t.term} />
                    </dt>
                    <dd>
                      <RichText text={t.definition} />
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        ))}
      </div>
    </main>
  )
}
