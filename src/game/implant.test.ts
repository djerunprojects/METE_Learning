import { describe, expect, it } from 'vitest'
import { BONES, IMPLANTS, implantLoadShare, shieldingRisk } from './implant'

describe('implant stiffness', () => {
  it('has unique ids and positive moduli', () => {
    const all = [...BONES, ...IMPLANTS]
    expect(new Set(all.map((m) => m.id)).size).toBe(all.length)
    for (const m of all) expect(m.e).toBeGreaterThan(0)
  })
  it('shares load by stiffness', () => {
    expect(implantLoadShare(18, 18)).toBeCloseTo(0.5)
    expect(implantLoadShare(110, 18)).toBeGreaterThan(0.85)
  })
  it('rates stress shielding by the stiffness ratio', () => {
    expect(shieldingRisk(18, 18)).toBe('low')
    expect(shieldingRisk(60, 18)).toBe('moderate')
    expect(shieldingRisk(230, 18)).toBe('high')
  })
})
