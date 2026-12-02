import { describe, expect, it } from 'vitest'
import { nodes } from '../content'
import { coverPhotos } from '../content/coverPhotos'
import { photos } from '../content/photos'
import { buildSpecimen, closestMilestone, grainAt, grainInfo, grainToward, specimenCounts } from './microstructure'
import { applyLesson, applyReview, emptyProgress, parseProgress } from './progress'
import type { Progress } from './progress'
import { mergeProgress } from './sync'
import { nodeById } from './unlock'

const area = (poly: [number, number][]) => Math.abs(poly.reduce((s, [x, y], i) => s + x * poly[(i + 1) % poly.length][1] - poly[(i + 1) % poly.length][0] * y, 0)) / 2

describe('specimen geometry', () => {
  const grains = buildSpecimen()

  it('has one grain per skill, in a stable layout', () => {
    expect(grains.map((g) => g.id).sort()).toEqual(nodes.map((n) => n.id).sort())
    expect(buildSpecimen()[10].seed).toEqual(grains[10].seed)
  })

  it('tiles the unit circle with real cells', () => {
    for (const g of grains) expect(area(g.poly)).toBeGreaterThan(0.002)
    const total = grains.reduce((s, g) => s + area(g.poly), 0)
    expect(total).toBeGreaterThan(Math.PI * 0.99)
    expect(total).toBeLessThan(Math.PI * 1.001)
  })

  it('puts Foundations in the centre and applications at the rim', () => {
    const r = (id: string) => Math.hypot(...grains.find((g) => g.id === id)!.seed)
    expect(r('classes-of-materials')).toBeLessThan(0.2)
    expect(r('ashby-charts')).toBeGreaterThan(0.75)
  })

  it('finds the grain under a point and its neighbours', () => {
    grains.forEach((g, i) => expect(grainAt(grains, g.seed[0], g.seed[1])).toBe(i))
    expect(grainAt(grains, 1, 1)).toBe(-1)
    const centre = grains.findIndex((g) => g.id === 'classes-of-materials')
    expect(grainToward(grains, centre, 1, 0)).not.toBe(centre)
  })
})

const learn = (p: Progress, id: string, times = 1) => {
  for (let i = 0; i < times; i++)
    p = applyLesson(p, id, { xp: 10, newRank: 1, perfect: false } as never, [true], new Date('2026-12-01T10:00:00'))
  return p
}

describe('grain milestones', () => {
  const root = nodeById('classes-of-materials')

  it('etches on learning, then twins, facets and glint by sessions; gold when mastered', () => {
    let p = learn(emptyProgress(), root.id)
    let g = grainInfo(p, root, new Date('2026-12-01T18:00:00'))
    expect(g.reached).toEqual({ etched: true, twins: false, facets: false, gold: false, glint: false })
    expect(g.today).toBe(true)
    expect(g.next).toMatchObject({ milestone: { key: 'twins' }, left: 2 })
    p = learn(p, root.id, 4)
    g = grainInfo(p, root)
    expect(g.sessions).toBe(5)
    expect(g.reached.facets).toBe(true)
    expect(g.next).toMatchObject({ milestone: { key: 'gold' }, left: null })
    p = { ...learn(p, root.id, 5), ranks: { [root.id]: 2 } }
    expect(grainInfo(p, root).reached.glint).toBe(true)
    expect(grainInfo(p, root).next).toBeNull()
  })

  it('counts every skill in a review or exam once per session', () => {
    const p = applyReview(emptyProgress(), [
      { questionId: 'a', nodeId: 'diffusion', correct: true },
      { questionId: 'b', nodeId: 'diffusion', correct: false },
      { questionId: 'c', nodeId: 'xrd', correct: true },
    ], 10)
    expect(p.sessions).toEqual({ diffusion: 1, xrd: 1 })
  })

  it('names the skill closest to its next milestone', () => {
    let p = learn(emptyProgress(), root.id, 2)
    p = learn(p, 'processing-structure-properties', 1)
    expect(closestMilestone(p)?.node.id).toBe(root.id)
    expect(specimenCounts(p)).toMatchObject({ etched: 2, twins: 0, total: nodes.length })
  })
})

describe('saved session counts', () => {
  it('fills in counts for older saves from ranks', () => {
    const old = JSON.stringify({ version: 1, ranks: { diffusion: 1, xrd: 2 }, streak: { count: 2, lastDay: '2026-12-01' } })
    const p = parseProgress(old)
    expect(p.sessions).toEqual({ diffusion: 1, xrd: 3 })
    expect(p.activeDays).toEqual(['2026-11-30', '2026-12-01'])
  })

  it('records study days and drops bad data', () => {
    const p = parseProgress(JSON.stringify({ version: 1, sessions: { diffusion: 4, nope: 3, xrd: -1 }, activeDays: ['2026-12-01', 'x'] }))
    expect(p.sessions).toEqual({ diffusion: 4 })
    expect(p.activeDays).toEqual(['2026-12-01'])
    expect(learn(emptyProgress(), 'diffusion').activeDays).toEqual(['2026-12-01'])
  })

  it('adds sessions from both devices when syncing', () => {
    const base = { ...emptyProgress(), sessions: { diffusion: 2 } }
    const local = { ...base, sessions: { diffusion: 4 }, activeDays: ['2026-11-30'] }
    const cloud = { ...base, sessions: { diffusion: 3, xrd: 1 }, activeDays: ['2026-12-01'] }
    const m = mergeProgress(local, cloud, base)
    expect(m.sessions).toEqual({ diffusion: 5, xrd: 1 })
    expect(m.activeDays).toEqual(['2026-11-30', '2026-12-01'])
  })
})

describe('cover photos', () => {
  it('link real skills to registered photos', () => {
    for (const [id, photo] of Object.entries(coverPhotos)) {
      expect(nodes.some((n) => n.id === id), id).toBe(true)
      expect(photos[photo!], id).toBeDefined()
    }
  })
})
