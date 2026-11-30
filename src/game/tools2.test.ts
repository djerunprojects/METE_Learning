import { describe, expect, it } from 'vitest'
import { compositeDensity, fiberLoadShare, longitudinalModulus, transverseModulus } from './composite'
import { atomsPerCell, CELLS, directionSegment, formatIndices, inPlane, intercepts, parseIndices, planePolygon } from './crystal'
import type { Vec3 } from './crystal'
import { caseDepth, concentration, diffusivity, erf, erfInv } from './diffusion'
import { area, buildCurve, clipCurve } from './stressStrain'

describe('stress–strain curves', () => {
  it('builds a ductile curve through the listed points', () => {
    const c = buildCurve({ modulus: 207, yield: 210, strength: 380, elongation: 25 })
    expect(c.ductile).toBe(true)
    expect(c.points[1][0]).toBeCloseTo((210 / 207000) * 100, 6)
    expect(Math.max(...c.points.map((p) => p[1]))).toBeCloseTo(380, 6)
    expect(c.points[c.points.length - 1][0]).toBeCloseTo(25, 6)
    expect(c.resilience).toBeCloseTo((210 * 210) / (2 * 207000), 6)
    // Toughness lies between yield × elongation and UTS × elongation.
    expect(c.toughness).toBeGreaterThan(210 * 0.25 * 0.9)
    expect(c.toughness).toBeLessThan(380 * 0.25)
  })

  it('draws brittle materials as a straight line', () => {
    const c = buildCurve({ modulus: 380, strength: 300 })
    expect(c.ductile).toBe(false)
    expect(c.points).toHaveLength(2)
    expect(c.toughness).toBeCloseTo(c.resilience)
  })

  it('assumes a yield when none is listed', () => {
    const c = buildCurve({ modulus: 3, strength: 50, elongation: 100 })
    expect(c.yieldEstimated).toBe(true)
    expect(c.yieldStress).toBeCloseTo(35)
  })

  it('integrates and clips', () => {
    expect(
      area([
        [0, 0],
        [10, 100],
      ]),
    ).toBeCloseTo(5)
    const clipped = clipCurve(
      [
        [0, 0],
        [2, 200],
        [4, 300],
      ],
      1,
    )
    expect(clipped[clipped.length - 1]).toEqual([1, 100])
  })
})

describe('unit cells', () => {
  it('counts atoms per cell', () => {
    expect(atomsPerCell(CELLS.sc)).toBeCloseTo(1)
    expect(atomsPerCell(CELLS.bcc)).toBeCloseTo(2)
    expect(atomsPerCell(CELLS.fcc)).toBeCloseTo(4)
    expect(atomsPerCell(CELLS.hcp)).toBeCloseTo(6)
    for (const c of Object.values(CELLS)) expect(atomsPerCell(c)).toBeCloseTo(c.facts.atoms)
  })

  it('has the textbook packing fractions', () => {
    expect(CELLS.sc.facts.apf).toBeCloseTo(0.52, 2)
    expect(CELLS.bcc.facts.apf).toBeCloseTo(0.68, 2)
    expect(CELLS.fcc.facts.apf).toBeCloseTo(0.74, 2)
    expect(CELLS.hcp.facts.apf).toBeCloseTo(0.74, 2)
  })

  it('draws Miller planes inside the cell', () => {
    const check = (hkl: Vec3, n: number) => {
      const poly = planePolygon(hkl)
      expect(poly).toHaveLength(n)
      for (const p of poly) for (const v of p) expect(v).toBeGreaterThanOrEqual(-1e-9)
    }
    check([1, 0, 0], 4)
    check([1, 1, 0], 4)
    check([1, 1, 1], 3)
    check([1, -1, 1], 3)
    check([2, 0, 0], 4)
    check([1, 2, 3], 3)
    expect(planePolygon([0, 0, 0])).toEqual([])
    // (110) cuts x = 1 and y = 1: the plane x + y = 1.
    for (const p of planePolygon([1, 1, 0])) expect(p[0] + p[1]).toBeCloseTo(1)
    expect(intercepts([2, 0, -1])).toEqual([0.5, Infinity, -1])
  })

  it('draws directions and checks slip systems', () => {
    expect(directionSegment([1, 1, 1])).toEqual([
      [0, 0, 0],
      [1, 1, 1],
    ])
    expect(directionSegment([-1, 1, 0])).toEqual([
      [1, 0, 0],
      [0, 1, 0],
    ])
    expect(directionSegment([0, 0, 0])).toBeNull()
    expect(inPlane([1, 1, 1], [-1, 1, 0])).toBe(true)
    expect(inPlane([1, 1, 0], [-1, 1, 1])).toBe(true)
    expect(inPlane([1, 1, 1], [1, 1, 0])).toBe(false)
  })

  it('reads and writes indices', () => {
    expect(parseIndices('1 -1 0')).toEqual([1, -1, 0])
    expect(parseIndices('(1-10)')).toEqual([1, -1, 0])
    expect(parseIndices('[2,0,1]')).toEqual([2, 0, 1])
    expect(parseIndices('1 1̄ 0')).toEqual([1, -1, 0])
    expect(parseIndices('12')).toBeNull()
    expect(formatIndices([1, -1, 0])).toBe('1 1̄ 0')
  })
})

describe('diffusion', () => {
  it('has an accurate error function', () => {
    expect(erf(0)).toBe(0)
    expect(erf(0.5)).toBeCloseTo(0.5205, 4)
    expect(erf(1)).toBeCloseTo(0.8427, 4)
    expect(erf(-1)).toBeCloseTo(-0.8427, 4)
    expect(erfInv(0.8427)).toBeCloseTo(1, 3)
  })

  it('reproduces the textbook carburizing example', () => {
    // Callister Example 5.3: 0.25 wt% C steel, surface 1.20 wt% C, 950 °C, D = 1.6e-11 m²/s;
    // 0.80 wt% C at 0.5 mm takes about 7.1 h.
    const d = 1.6e-11
    const t = 7.1 * 3600
    expect(concentration(0.5e-3, d, t, 1.2, 0.25)).toBeCloseTo(0.8, 1)
    expect(caseDepth(d, t, 1.2, 0.25, 0.8)).toBeCloseTo(0.5e-3, 4)
  })

  it('diffuses faster when hotter, and depth grows with √t', () => {
    expect(diffusivity(1000)).toBeGreaterThan(diffusivity(900))
    const d = diffusivity(950)
    expect(caseDepth(d, 4 * 3600, 1, 0.2, 0.5) / caseDepth(d, 3600, 1, 0.2, 0.5)).toBeCloseTo(2)
    expect(caseDepth(d, 3600, 1, 0.2, 1.5)).toBe(0)
  })
})

describe('composites', () => {
  // Callister Example 16.1: 40 vol% glass fibres (69 GPa) in polyester (3.4 GPa).
  const fibre = { modulus: 69, density: 2.58 }
  const matrix = { modulus: 3.4, density: 1.2 }

  it('matches the textbook moduli', () => {
    expect(longitudinalModulus(fibre, matrix, 0.4)).toBeCloseTo(30, 0)
    expect(transverseModulus(fibre, matrix, 0.4)).toBeCloseTo(5.5, 1)
    expect(fiberLoadShare(fibre, matrix, 0.4)).toBeCloseTo(0.93, 2)
  })

  it('stays between the matrix and fibre values', () => {
    for (const vf of [0, 0.3, 0.7, 1]) {
      const el = longitudinalModulus(fibre, matrix, vf)
      const et = transverseModulus(fibre, matrix, vf)
      expect(et).toBeLessThanOrEqual(el + 1e-9)
      expect(compositeDensity(fibre, matrix, vf)).toBeGreaterThanOrEqual(1.2 - 1e-9)
    }
    expect(transverseModulus(fibre, matrix, 0)).toBeCloseTo(3.4)
  })
})
