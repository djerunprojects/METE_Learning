import { describe, expect, it } from 'vitest'
import { nodes } from '../content'
import { achievements, newBadges } from './achievements'
import { decadeTicks, guideY, indexValue, logScale, nearest, tickLabel } from './chart'
import { cuNi, DIAGRAMS, feC, pbSn, phaseAt, steelMicrostructure } from './phase'
import { applyLesson, applyReview, emptyProgress, markBadgesSeen, parseProgress, recordToolUse } from './progress'
import type { Progress } from './progress'
import { lessonOutcome } from './scoring'
import { indexItems, normalize, search, snippet } from './search'
import { applySettings, parseSettings } from './settings'
import { continuous, isothermal, RATE_ALL_MARTENSITE, RATE_ALL_PEARLITE } from './ttt'

describe('achievements', () => {
  it('has unique ids and about 30+ badges', () => {
    const list = achievements(emptyProgress())
    expect(list.length).toBeGreaterThanOrEqual(30)
    expect(new Set(list.map((a) => a.id)).size).toBe(list.length)
    expect(list.every((a) => !a.earned)).toBe(true)
  })

  it('counts lessons, perfect lessons and best streak from progress', () => {
    let p = emptyProgress()
    const n = nodes[0].id
    const day = new Date('2026-03-01T10:00:00')
    p = applyLesson(p, n, lessonOutcome(10, 10, 0), Array(10).fill(true), day)
    expect(p.stats.lessons).toBe(1)
    expect(p.stats.perfect).toBe(1)
    expect(p.stats.bestStreak).toBe(1)
    const earned = newBadges(p).map((a) => a.id)
    expect(earned).toContain('first-skill')
    expect(earned).toContain('perfect-1')
    p = markBadgesSeen(p, earned)
    expect(newBadges(p)).toEqual([])
  })

  it('counts a daily goal reached once per day', () => {
    let p: Progress = { ...emptyProgress(), dailyGoal: 1 }
    const n = nodes[0].id
    const d = new Date('2026-03-02T09:00:00')
    p = applyLesson(p, n, lessonOutcome(5, 10, 0), Array(10).fill(false), d)
    p = applyLesson(p, n, lessonOutcome(5, 10, 0), Array(10).fill(false), d)
    expect(p.stats.goalDays).toBe(1)
  })

  it('counts a review that clears the mistake list', () => {
    const p = { ...emptyProgress(), mistakes: ['q1'] }
    const next = applyReview(p, [{ questionId: 'q1', nodeId: nodes[0].id, correct: true }], 10)
    expect(next.stats.reviewsCleared).toBe(1)
  })

  it('records each tool once', () => {
    const p = recordToolUse(recordToolUse(emptyProgress(), 'phase'), 'phase')
    expect(p.stats.tools).toEqual(['phase'])
    expect(recordToolUse(p, 'phase')).toBe(p)
  })

  it('keeps stats and seen badges through export and import', () => {
    const p = { ...markBadgesSeen(recordToolUse(emptyProgress(), 'ttt'), ['first-skill']), streak: { count: 4, lastDay: '2026-01-01' } }
    const back = parseProgress(JSON.stringify(p))
    expect(back.stats.tools).toEqual(['ttt'])
    expect(back.badgesSeen).toEqual(['first-skill'])
    expect(back.stats.bestStreak).toBe(4)
    expect(parseProgress(JSON.stringify({ version: 1, stats: { tools: ['bogus'], lessons: -3 } })).stats.lessons).toBe(0)
  })
})

describe('search', () => {
  const index = indexItems([
    { kind: 'material', id: 'nitinol', title: 'Nitinol (NiTi)', subtitle: 'Material', text: 'Shape memory alloy used in stents.' },
    { kind: 'chapter', id: 'ttt', title: 'TTT and CCT diagrams', subtitle: 'Chapter', text: 'Martensite forms below Ms.', keywords: 'martensite bainite' },
    { kind: 'skill', id: 'mart', title: 'Martensite', subtitle: 'Skill', text: 'Diffusionless transformation.' },
    { kind: 'paper', id: 'x', title: 'Şahin on steels', subtitle: 'Paper', text: '' },
  ])

  it('normalizes accents, case and punctuation', () => {
    expect(normalize('Ni–Ti **Şahin**')).toBe('ni ti sahin')
  })

  it('ranks title matches above body matches', () => {
    const r = search(index, 'martensite')
    expect(r[0].item.id).toBe('mart')
    expect(r.map((x) => x.item.id)).toContain('ttt')
  })

  it('needs every word and matches word prefixes', () => {
    expect(search(index, 'shape mem').map((r) => r.item.id)).toEqual(['nitinol'])
    expect(search(index, 'shape steel')).toEqual([])
    expect(search(index, 'sahin')[0].item.id).toBe('x')
    expect(search(index, '   ')).toEqual([])
  })

  it('makes a snippet around the match', () => {
    const s = snippet('a '.repeat(100) + 'martensite forms here', ['martensite'])
    expect(s).toContain('martensite')
    expect(s.startsWith('…')).toBe(true)
  })
})

describe('phase diagrams', () => {
  it('Cu–Ni reproduces the textbook tie line at 1250 °C', () => {
    const s = phaseAt(cuNi, 35, 1250)
    expect(s.phases.map((p) => p.phase)).toEqual(['L', 'α'])
    expect(s.phases[0].composition).toBeCloseTo(31.5, 0)
    expect(s.phases[1].composition).toBeCloseTo(42.5, 0)
    // Lever rule: WL = (42.5 − 35) / (42.5 − 31.5) ≈ 0.68
    expect(s.phases[0].fraction).toBeCloseTo(0.68, 1)
    expect(s.phases[0].fraction + s.phases[1].fraction).toBeCloseTo(1)
  })

  it('Pb–Sn below the eutectic is α + β with fixed end compositions', () => {
    const s = phaseAt(pbSn, 40, 182.9)
    expect(s.phases.map((p) => p.phase)).toEqual(['α', 'β'])
    expect(s.phases[0].composition).toBeCloseTo(18.3, 0)
    expect(s.phases[1].composition).toBeCloseTo(97.8, 0)
    expect(phaseAt(pbSn, 61.9, 200).phases[0].phase).toBe('L')
  })

  it('Fe–Fe3C gives the eutectoid compositions and pearlite fractions', () => {
    const s = phaseAt(feC, 0.76, 726)
    expect(s.phases.map((p) => p.phase)).toEqual(['α', 'Fe₃C'])
    expect(s.phases[1].fraction).toBeCloseTo((0.76 - 0.022) / (6.7 - 0.022), 1)
    expect(phaseAt(feC, 0.4, 1000).phases[0].phase).toBe('γ')
    expect(phaseAt(feC, 4.3, 1200).phases[0].phase).toBe('L')
    expect(phaseAt(feC, 3, 1000).region.id).toBe('g+c')
    expect(phaseAt(feC, 0.4, 780).region.id).toBe('a+g')
    expect(steelMicrostructure(0.4).detail).toContain('51% pearlite')
    expect(steelMicrostructure(3.5).name).toBe('White cast iron')
  })

  it('every slice covers the whole axis without gaps', () => {
    for (const d of DIAGRAMS)
      for (let t = d.tMin; t <= d.tMax; t += 7) {
        const s = d.slice(t)
        expect(s[0].from).toBeCloseTo(0)
        expect(s[s.length - 1].to).toBeCloseTo(d.xMax)
        for (let i = 1; i < s.length; i++) expect(s[i].from).toBeCloseTo(s[i - 1].to, 5)
        for (const iv of s) expect(iv.to).toBeGreaterThanOrEqual(iv.from - 1e-9)
      }
  })
})

describe('TTT and CCT', () => {
  it('short holds give martensite, long holds the isothermal product', () => {
    expect(isothermal(600, -1).constituents).toEqual([{ name: 'Martensite', percent: 100 }])
    expect(isothermal(600, 4).constituents).toEqual([{ name: 'Fine pearlite', percent: 100 }])
    expect(isothermal(680, 4).constituents[0].name).toBe('Coarse pearlite')
    expect(isothermal(400, 4).constituents[0].name).toBe('Upper bainite')
    const mid = isothermal(600, 0.55)
    expect(mid.constituents.reduce((a, c) => a + c.percent, 0)).toBe(100)
    expect(mid.constituents.length).toBe(2)
  })

  it('continuous cooling follows the critical rates', () => {
    expect(continuous(RATE_ALL_MARTENSITE + 1).constituents).toEqual([{ name: 'Martensite', percent: 100 }])
    expect(continuous(RATE_ALL_PEARLITE - 1).constituents[0].percent).toBe(100)
    expect(continuous(0.02).constituents[0].name).toBe('Coarse pearlite')
    const oil = continuous(70)
    expect(oil.constituents.map((c) => c.name)).toEqual(['Fine pearlite', 'Martensite'])
    expect(oil.hardness).toBeGreaterThan(continuous(10).hardness)
  })
})

describe('chart helpers', () => {
  it('maps log scales both ways', () => {
    const s = logScale(1, 1000, 0, 300)
    expect(s(10)).toBeCloseTo(100)
    expect(s.invert(200)).toBeCloseTo(100)
    expect(decadeTicks(0.01, 30)).toEqual([0.01, 0.1, 1, 10])
    expect(tickLabel(10000)).toBe('10⁴')
    expect(tickLabel(0.1)).toBe('0.1')
  })

  it('guide lines keep the performance index constant', () => {
    const m = indexValue(2, 200, 7.8)
    expect(indexValue(2, guideY(2, m, 2.7), 2.7)).toBeCloseTo(m)
  })

  it('finds the nearest point within reach', () => {
    const pts = [
      { x: 0, y: 0 },
      { x: 10, y: 10 },
    ]
    expect(nearest(pts, 9, 9, 5)).toBe(1)
    expect(nearest(pts, 50, 50, 5)).toBe(-1)
  })
})

describe('settings', () => {
  it('falls back to defaults on bad data', () => {
    expect(parseSettings('{"theme":"neon","textSize":"large"}')).toEqual({ theme: 'system', textSize: 'large' })
    expect(parseSettings('not json')).toEqual({ theme: 'system', textSize: 'normal' })
  })

  it('applies data attributes', () => {
    const el = { dataset: {} as Record<string, string> } as unknown as HTMLElement
    applySettings({ theme: 'dark', textSize: 'larger' }, el)
    expect(el.dataset.theme).toBe('dark')
    expect(el.dataset.text).toBe('larger')
    applySettings({ theme: 'system', textSize: 'normal' }, el)
    expect(el.dataset.theme).toBeUndefined()
  })
})
