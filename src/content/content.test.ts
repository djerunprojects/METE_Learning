import { describe, expect, it } from 'vitest'
import { branches, diagrams, findCapsTokens, formulas, glossary, LESSON_NODES, nodes, parseExpression, PLAYABLE_NODES } from './index'
import { lessonList, questions } from './bank'
import type { Question, SkillNode } from './types'
import { chapterList, extraTopics, libraryEntries } from './library'
import { FAMILY_NAMES, materials } from './library/materials'
import { chapterMaterials } from './library/links'
import { glossaryEntries } from './library/glossaryPage'
import { caseStudies } from './library/cases'
import { papers } from './library/papers'
import { journals } from './library/journals'
import { facts } from './facts'

// Integrity checks for the content data. Run with `npm test`.

const nodeIds = new Set(nodes.map((n) => n.id))
const branchIds = new Set(branches.map((b) => b.id))

function requirements(n: SkillNode): string[] {
  return [...(n.unlock?.allOf ?? []), ...(n.unlock?.anyOf?.nodes ?? [])]
}

describe('skill tree', () => {
  it('has unique node ids', () => {
    expect(nodeIds.size).toBe(nodes.length)
  })

  it('assigns every node to an existing branch', () => {
    for (const n of nodes) expect(branchIds, n.id).toContain(n.branch)
  })

  it('only references existing nodes in unlock rules', () => {
    for (const n of nodes) for (const r of requirements(n)) expect(nodeIds, `${n.id} → ${r}`).toContain(r)
  })

  it('has satisfiable anyOf counts', () => {
    for (const n of nodes) {
      const any = n.unlock?.anyOf
      if (any) expect(any.count).toBeLessThanOrEqual(any.nodes.length)
    }
  })

  it('has exactly one always-available root node', () => {
    expect(nodes.filter((n) => !n.unlock).map((n) => n.id)).toEqual(['classes-of-materials'])
  })

  it('has no prerequisite cycles (every node is reachable)', () => {
    const learned = new Set<string>()
    let progress = true
    while (progress) {
      progress = false
      for (const n of nodes) {
        if (learned.has(n.id)) continue
        const all = (n.unlock?.allOf ?? []).every((id) => learned.has(id))
        const any = n.unlock?.anyOf
        const anyOk = !any || any.nodes.filter((id) => learned.has(id)).length >= any.count
        if (all && anyOk) {
          learned.add(n.id)
          progress = true
        }
      }
    }
    expect([...nodeIds].filter((id) => !learned.has(id))).toEqual([])
  })
})

describe('questions', () => {
  it('has unique question ids', () => {
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length)
  })

  it('belongs to existing nodes and has an explanation', () => {
    for (const q of questions) {
      expect(nodeIds, q.id).toContain(q.nodeId)
      expect(q.explanation.trim().length, q.id).toBeGreaterThan(0)
    }
  })

  it('has valid answers for each type', () => {
    for (const q of questions) {
      switch (q.type) {
        case 'multiple_choice':
          expect(q.options.length, q.id).toBeGreaterThanOrEqual(2)
          expect(q.answer, q.id).toBeGreaterThanOrEqual(0)
          expect(q.answer, q.id).toBeLessThan(q.options.length)
          break
        case 'cause_effect':
          expect(q.answers.length, q.id).toBeGreaterThan(0)
          for (const a of q.answers) expect(a, q.id).toBeLessThan(q.options.length)
          break
        case 'matching':
          expect(q.pairs.length, q.id).toBeGreaterThanOrEqual(2)
          expect(new Set(q.pairs.map((p) => p.right)).size, q.id).toBe(q.pairs.length)
          break
        case 'pick_region':
          expect(diagrams[q.diagram].regions.map((r) => r.id), q.id).toContain(q.answer)
          break
        case 'ordering':
          expect(q.items.length, q.id).toBeGreaterThanOrEqual(3)
          expect(new Set(q.items).size, q.id).toBe(q.items.length)
          break
        case 'trend':
          // TypeScript checks this too, but tests run without type checking.
          expect(['increases', 'decreases', 'no_change', 'depends'], q.id).toContain(q.answer)
          break
        case 'true_false':
          expect(typeof q.answer, q.id).toBe('boolean')
          break
      }
      if (q.chart) expect(Object.keys(diagrams), q.id).toContain(q.chart)
    }
  })
})

describe('formulas', () => {
  it('uses matching ids', () => {
    for (const [key, f] of Object.entries(formulas)) expect(f.id).toBe(key)
  })

  it('describes every symbol in each expression, and nothing extra', () => {
    for (const f of Object.values(formulas)) {
      const used = new Set(parseExpression(f.expression).flatMap((t) => (t.symbol ? [t.symbol] : [])))
      const defined = new Set(f.symbols.map((s) => s.symbol))
      expect([...used].filter((s) => !defined.has(s)), `${f.id}: undescribed symbols`).toEqual([])
      expect([...defined].filter((s) => !used.has(s)), `${f.id}: unused symbols`).toEqual([])
      for (const s of f.symbols) expect(s.name.trim().length, `${f.id}: ${s.symbol}`).toBeGreaterThan(0)
    }
  })

  it('is referenced correctly by questions', () => {
    for (const q of questions) if (q.formula) expect(Object.keys(formulas), q.id).toContain(q.formula)
  })
})

function questionTexts(q: Question): string[] {
  const texts = [q.prompt, q.explanation]
  switch (q.type) {
    case 'multiple_choice':
      return [...texts, ...q.options]
    case 'cause_effect':
      return [...texts, q.scenario, ...q.options]
    case 'matching':
      return [...texts, ...q.pairs.flatMap((p) => [p.left, p.right])]
    case 'trend':
      return [...texts, q.change, q.target]
    case 'ordering':
      return [...texts, ...q.items]
    default:
      return texts
  }
}

describe('glossary', () => {
  it('defines every acronym used in the content', () => {
    const texts = [
      ...branches.flatMap((b) => [b.name, b.description]),
      ...nodes.flatMap((n) => [n.title, n.summary]),
      ...questions.flatMap(questionTexts),
      ...Object.values(diagrams).flatMap((d) => [d.title, ...d.regions.map((r) => r.label)]),
      ...Object.values(formulas).flatMap((f) => [f.name, ...f.symbols.map((s) => s.name)]),
    ]
    const missing = new Set(texts.flatMap(findCapsTokens).filter((t) => !(t in glossary)))
    expect([...missing]).toEqual([])
  })
})

describe('coverage', () => {
  it('gives every skill with content at least 10 questions', () => {
    const counts = new Map<string, number>()
    for (const q of questions) counts.set(q.nodeId, (counts.get(q.nodeId) ?? 0) + 1)
    const short = [...counts].filter(([, n]) => n < 10)
    expect(short).toEqual([])
  })

  it('does not give the answer away by its length (multiple choice)', () => {
    const mcs = questions.filter((q) => q.type === 'multiple_choice')
    const tooLong: string[] = []
    let strictlyLongest = 0
    for (const q of mcs) {
      const lengths = q.options.map((o) => o.length)
      const correct = lengths[q.answer]
      const longestWrong = Math.max(...lengths.filter((_, i) => i !== q.answer))
      // A long correct answer next to short wrong ones is a giveaway (short answers such as "ΔG < 0" are fine).
      if (correct > 25 && correct > 1.5 * longestWrong) tooLong.push(q.id)
      if (correct > longestWrong) strictlyLongest++
    }
    expect(tooLong).toEqual([])
    // By chance the correct answer would be the longest option about a quarter to a third of the time.
    expect(strictlyLongest / mcs.length).toBeLessThanOrEqual(0.4)
  })

  it('gives every skill at least 35 questions', () => {
    const counts = new Map<string, number>()
    for (const q of questions) counts.set(q.nodeId, (counts.get(q.nodeId) ?? 0) + 1)
    const short = nodes.filter((n) => (counts.get(n.id) ?? 0) < 35).map((n) => `${n.id}: ${counts.get(n.id) ?? 0}`)
    expect(short).toEqual([])
  })

  it('gives every skill in the tree some questions', () => {
    const withQuestions = new Set(questions.map((q) => q.nodeId))
    const missing = nodes.filter((n) => !withQuestions.has(n.id)).map((n) => n.id)
    expect(missing).toEqual([])
  })
})

describe('lessons', () => {
  it('belong to existing skills, with 5 cards and key points', () => {
    for (const l of lessonList) {
      expect(nodeIds, l.nodeId).toContain(l.nodeId)
      expect(l.cards.length, l.nodeId).toBe(5)
      expect(l.keyPoints.length, l.nodeId).toBeGreaterThanOrEqual(3)
    }
    expect(new Set(lessonList.map((l) => l.nodeId)).size).toBe(lessonList.length)
  })

  it('reference existing formulas, diagrams and regions', () => {
    for (const l of lessonList)
      for (const c of l.cards) {
        if (c.formula) expect(Object.keys(formulas), `${l.nodeId}: ${c.title}`).toContain(c.formula)
        if (c.diagram) {
          expect(Object.keys(diagrams), `${l.nodeId}: ${c.title}`).toContain(c.diagram)
          if (c.highlight)
            expect(diagrams[c.diagram].regions.map((r) => r.id), `${l.nodeId}: ${c.title}`).toContain(c.highlight)
        }
        expect(c.highlight && !c.diagram, `${l.nodeId}: highlight without diagram`).toBeFalsy()
      }
  })

  it('has balanced **bold** markers and no empty paragraphs', () => {
    for (const l of lessonList)
      for (const c of l.cards)
        for (const p of c.body) {
          expect((p.match(/\*\*/g) ?? []).length % 2, `${l.nodeId}: ${p}`).toBe(0)
          expect(p.trim().length, `${l.nodeId}: ${c.title}`).toBeGreaterThan(0)
        }
  })

  it('defines every acronym used in lessons', () => {
    const texts = lessonList.flatMap((l) => [...l.keyPoints, ...l.cards.flatMap((c) => [c.title, ...c.body])])
    const missing = new Set(texts.map((t) => t.replace(/\*\*/g, '')).flatMap(findCapsTokens).filter((t) => !(t in glossary)))
    expect([...missing]).toEqual([])
  })

  it('gives every skill in the tree a lesson', () => {
    const have = new Set(lessonList.map((l) => l.nodeId))
    expect(nodes.filter((n) => !have.has(n.id)).map((n) => n.id)).toEqual([])
  })

})

describe('library', () => {
  const bodies = libraryEntries.map((e) => ({ id: e.id, ...e.body }))

  it('has one chapter per existing skill, and unique chapter ids', () => {
    for (const c of chapterList) expect(nodeIds, c.nodeId).toContain(c.nodeId)
    expect(new Set(chapterList.map((c) => c.nodeId)).size).toBe(chapterList.length)
    expect(new Set(libraryEntries.map((e) => e.id)).size).toBe(libraryEntries.length)
  })

  it('gives every skill in the tree a chapter', () => {
    const have = new Set(chapterList.map((c) => c.nodeId))
    expect(nodes.filter((n) => !have.has(n.id)).map((n) => n.id)).toEqual([])
  })

  it('has extra topics with unique ids, at least 3 chapters, titles and summaries', () => {
    const topicIds = [...branchIds, ...extraTopics.map((t) => t.id)]
    expect(new Set(topicIds).size).toBe(topicIds.length)
    for (const t of extraTopics) {
      expect(t.chapters.length, t.id).toBeGreaterThanOrEqual(3)
      for (const c of t.chapters) {
        expect(c.title.trim().length, c.id).toBeGreaterThan(0)
        expect(c.summary.trim().length, c.id).toBeGreaterThan(0)
        expect(c.id, c.id).toMatch(/^[a-z0-9-]+$/)
      }
    }
  })

  it('has an overview, 5–8 key ideas, terms and sources', () => {
    for (const c of bodies) {
      expect(c.overview.length, c.id).toBeGreaterThanOrEqual(1)
      expect(c.keyIdeas.length, c.id).toBeGreaterThanOrEqual(5)
      expect(c.keyIdeas.length, c.id).toBeLessThanOrEqual(8)
      expect(c.terms.length, c.id).toBeGreaterThanOrEqual(4)
      expect(c.sources.length, c.id).toBeGreaterThanOrEqual(1)
      for (const t of c.terms) expect(t.definition.trim().length, `${c.id}: ${t.term}`).toBeGreaterThan(0)
    }
  })

  it('references existing formulas and diagrams', () => {
    for (const c of bodies) {
      for (const f of c.equations) expect(Object.keys(formulas), c.id).toContain(f)
      for (const d of [c.diagram ?? []].flat()) expect(Object.keys(diagrams), c.id).toContain(d)
    }
  })

  it('has balanced **bold** markers', () => {
    for (const c of bodies)
      for (const p of [...c.overview, ...c.keyIdeas]) expect((p.match(/\*\*/g) ?? []).length % 2, `${c.id}: ${p}`).toBe(0)
  })

  it('defines every acronym used', () => {
    const texts = [
      ...extraTopics.flatMap((t) => [t.name, t.description]),
      ...libraryEntries.flatMap((e) => [e.title, e.summary]),
      ...bodies.flatMap((c) => [...c.overview, ...c.keyIdeas, ...c.terms.flatMap((t) => [t.term, t.definition])]),
    ]
    const missing = new Set(texts.map((t) => t.replace(/\*\*/g, '')).flatMap(findCapsTokens).filter((t) => !(t in glossary)))
    expect([...missing]).toEqual([])
  })
})

describe('materials encyclopedia', () => {
  it('has unique ids and 200 materials', () => {
    expect(new Set(materials.map((m) => m.id)).size).toBe(materials.length)
    expect(materials.length).toBe(200)
  })

  it('has valid families and positive property values', () => {
    for (const m of materials) {
      expect(Object.keys(FAMILY_NAMES), m.id).toContain(m.family)
      for (const v of [m.density, m.modulus, m.strength, m.conductivity]) expect(v, m.id).toBeGreaterThan(0)
      for (const v of [m.yield, m.elongation, m.toughness]) if (v !== undefined) expect(v, m.id).toBeGreaterThan(0)
      if (m.yield !== undefined && m.strengthKind === 'tensile') expect(m.yield, m.id).toBeLessThanOrEqual(m.strength)
      expect(m.uses.length, m.id).toBeGreaterThanOrEqual(2)
      expect(m.why.trim().length, m.id).toBeGreaterThan(0)
      for (const r of Object.values(m.ratings)) expect([1, 2, 3, 4, 5], m.id).toContain(r)
    }
  })

  it('defines every acronym used', () => {
    const texts = materials.flatMap((m) => [m.name, m.group, m.composition, m.condition, m.why, m.ratingNote ?? '', m.bio ?? '', ...m.uses])
    const missing = new Set(texts.flatMap(findCapsTokens).filter((t) => !(t in glossary)))
    expect([...missing]).toEqual([])
  })
})

describe('library links and glossary', () => {
  const entryIds = new Set(libraryEntries.map((e) => e.id))
  const materialIds = new Set(materials.map((m) => m.id))

  it('links existing chapters to existing materials, without repeats', () => {
    for (const [chapter, ids] of Object.entries(chapterMaterials)) {
      expect(entryIds, chapter).toContain(chapter)
      for (const id of ids) expect(materialIds, `${chapter} → ${id}`).toContain(id)
      expect(new Set(ids).size, chapter).toBe(ids.length)
    }
  })

  it('gives every chapter related materials', () => {
    expect([...entryIds].filter((id) => !(chapterMaterials[id]?.length))).toEqual([])
  })

  it('lists every acronym and key term once, with existing chapter links', () => {
    expect(glossaryEntries.filter((e) => e.kind === 'acronym').length).toBe(Object.keys(glossary).length)
    const keys = glossaryEntries.map((e) => `${e.kind}:${e.term.toLowerCase()}`)
    expect(new Set(keys).size).toBe(keys.length)
    for (const e of glossaryEntries) for (const c of e.chapters) expect(entryIds, e.term).toContain(c)
  })
})

describe('case studies', () => {
  const entryIds = new Set(libraryEntries.map((e) => e.id))

  it('has 22 cases with unique ids and 5–8 steps each', () => {
    expect(caseStudies.length).toBe(22)
    expect(new Set(caseStudies.map((c) => c.id)).size).toBe(caseStudies.length)
    for (const c of caseStudies) {
      expect(c.steps.length, c.id).toBeGreaterThanOrEqual(5)
      expect(c.steps.length, c.id).toBeLessThanOrEqual(8)
    }
  })

  it('has exactly one correct option per step, with feedback for every option', () => {
    for (const c of caseStudies)
      for (const [i, s] of c.steps.entries()) {
        expect(s.options.filter((o) => o.correct).length, `${c.id} step ${i + 1}`).toBe(1)
        expect(s.options.length, `${c.id} step ${i + 1}`).toBeGreaterThanOrEqual(3)
        for (const o of s.options) expect(o.feedback.trim().length, `${c.id} step ${i + 1}`).toBeGreaterThan(0)
      }
  })

  it('links to existing chapters and diagrams', () => {
    for (const c of caseStudies) {
      for (const ch of c.chapters) expect(entryIds, c.id).toContain(ch)
      for (const s of c.steps) if (s.diagram) expect(Object.keys(diagrams), c.id).toContain(s.diagram)
    }
  })

  it('defines every acronym and balances **bold**', () => {
    const texts = caseStudies.flatMap((c) => [
      c.title, c.summary, ...c.intro, c.conclusion.title, ...c.conclusion.body, ...c.conclusion.lessons,
      ...c.steps.flatMap((s) => [...s.evidence, s.question, ...s.options.flatMap((o) => [o.text, o.feedback])]),
    ])
    for (const t of texts) expect((t.match(/\*\*/g) ?? []).length % 2, t).toBe(0)
    const missing = new Set(texts.map((t) => t.replace(/\*\*/g, '')).flatMap(findCapsTokens).filter((t) => !(t in glossary)))
    expect([...missing]).toEqual([])
  })
})

describe('papers and journals', () => {
  const entryIds = new Set(libraryEntries.map((e) => e.id))

  it('has 100 papers with unique DOIs and complete records', () => {
    expect(papers.length).toBe(100)
    expect(new Set(papers.map((p) => p.doi.toLowerCase())).size).toBe(papers.length)
    for (const p of papers) {
      expect(p.doi, p.doi).toMatch(/^10\.\d{4,9}\/\S+$/)
      for (const f of [p.title, p.authors, p.journal, p.summary, p.area]) expect(f.trim().length, p.doi).toBeGreaterThan(0)
      expect(p.year, p.doi).toBeGreaterThan(1800)
      expect(p.chapters.length, p.doi).toBeGreaterThan(0)
      for (const c of p.chapters) expect(entryIds, `${p.doi} → ${c}`).toContain(c)
    }
  })

  it('has journals linked to existing chapters', () => {
    expect(journals.length).toBeGreaterThanOrEqual(30)
    for (const j of journals) for (const c of j.chapters) expect(entryIds, `${j.name} → ${c}`).toContain(c)
  })

  it('defines every acronym used in summaries and journal scopes', () => {
    const texts = [...papers.map((p) => p.summary), ...journals.map((j) => j.scope)]
    const missing = new Set(texts.flatMap(findCapsTokens).filter((t) => !(t in glossary)))
    expect([...missing]).toEqual([])
  })
})

describe('fun facts', () => {
  it('has at least 100 unique facts linked to existing chapters', () => {
    const entryIds = new Set(libraryEntries.map((e) => e.id))
    expect(facts.length).toBeGreaterThanOrEqual(100)
    expect(new Set(facts.map((f) => f.text)).size).toBe(facts.length)
    for (const f of facts) if (f.chapter) expect(entryIds, f.text).toContain(f.chapter)
  })

  it('defines every acronym used', () => {
    const missing = new Set(facts.map((f) => f.text).flatMap(findCapsTokens).filter((t) => !(t in glossary)))
    expect([...missing]).toEqual([])
  })
})


describe('content manifest', () => {
  it('lists exactly the skills that have questions and lessons', () => {
    const order = nodes.map((n) => n.id)
    const inOrder = (ids: Set<string>) => order.filter((id) => ids.has(id))
    expect(PLAYABLE_NODES).toEqual(inOrder(new Set(questions.map((q) => q.nodeId))))
    expect(LESSON_NODES).toEqual(inOrder(new Set(lessonList.map((l) => l.nodeId))))
  })
})
