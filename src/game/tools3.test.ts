import { describe, expect, it } from 'vitest'
import { ALL_LINES, decompositionTemp, deltaG, lineById, log10PO2, OXIDES, reduction } from './ellingham'
import { coolingRate, depthTo, hardness, MAX_DISTANCE, STEELS, steelById } from './jominy'
import { hklLabel, multiplicity, pattern, PRESETS, structureFactor2, TUBES } from './xrd'
import { crackAfter, crackLife, CRACK_MATERIALS, crackMaterialById, criticalCrack, cyclesBetween } from './fatigue'

const L = (id: string) => lineById.get(id)!

describe('Ellingham diagram', () => {
  it('matches tabulated Gibbs energies of formation at 25 °C', () => {
    // ΔGf° per mole of oxide (kJ): NiO −211.7, Al₂O₃ −1582.3, Cu₂O −146.0, MgO −569.3.
    expect(deltaG(L('nio'), 25) / 2).toBeCloseTo(-211.6, 0)
    expect(deltaG(L('al2o3'), 25) * 1.5).toBeCloseTo(-1582.3, 0)
    expect(deltaG(L('cu2o'), 25) / 2).toBeCloseTo(-146.0, 0)
    expect(deltaG(L('mgo'), 25) / 2).toBeCloseTo(-569.3, 0)
  })

  it('has the familiar order of stability (lower = more stable)', () => {
    const order = ['cu2o', 'nio', 'feo', 'cr2o3', 'sio2', 'al2o3', 'cao'].map((id) => deltaG(L(id), 1000))
    for (let i = 1; i < order.length; i++) expect(order[i]).toBeLessThan(order[i - 1])
  })

  it('silver oxide decomposes on mild heating (about 190 °C)', () => {
    const t = decompositionTemp(L('ag2o'))!
    expect(t).toBeGreaterThan(150)
    expect(t).toBeLessThan(250)
  })

  it('carbon to CO is the only line that falls with temperature', () => {
    expect(L('co').dS).toBeGreaterThan(0)
    for (const l of ALL_LINES.filter((x) => x.id !== 'co' && x.id !== 'co2')) expect(l.dS, l.id).toBeLessThan(0)
  })

  it('carbon reduces iron oxide above roughly 700 °C, zinc oxide only near 1000 °C', () => {
    const fe = reduction(L('feo'), L('co'))
    expect(fe.kind).toBe('above')
    if (fe.kind === 'above') expect(fe.temp).toBeGreaterThan(600)
    if (fe.kind === 'above') expect(fe.temp).toBeLessThan(800)
    const zn = reduction(L('zno'), L('co'))
    if (zn.kind === 'above') expect(zn.temp).toBeGreaterThan(900)
    else throw new Error('expected a temperature')
  })

  it('aluminum reduces chromium oxide at every temperature (thermite), but not CaO', () => {
    expect(reduction(L('cr2o3'), L('al2o3')).kind).toBe('always')
    expect(reduction(L('cao'), L('al2o3')).kind).toBe('never')
  })

  it('gives very low equilibrium oxygen pressures for stable oxides', () => {
    expect(log10PO2(L('al2o3'), 1000)).toBeLessThan(-30)
    expect(log10PO2(L('cu2o'), 1000)).toBeGreaterThan(-12)
    expect(OXIDES.length).toBe(12)
  })
})

describe('Jominy hardenability', () => {
  it('starts at the martensite hardness and falls with distance', () => {
    for (const s of STEELS) {
      expect(hardness(s, 0)).toBeCloseTo(s.hMax, 5)
      for (let d = 1; d <= MAX_DISTANCE; d++) expect(hardness(s, d)).toBeLessThan(hardness(s, d - 1))
    }
  })

  it('alloy steels keep their hardness deeper than plain carbon steels', () => {
    const at = (id: string, d: number) => hardness(steelById.get(id)!, d)
    expect(at('4340', 25)).toBeGreaterThan(at('4140', 25))
    expect(at('4140', 25)).toBeGreaterThan(at('8640', 25))
    expect(at('8640', 25)).toBeGreaterThan(at('1040', 25))
    expect(depthTo(steelById.get('1040')!, 40)!).toBeLessThan(depthTo(steelById.get('4140')!, 40)!)
  })

  it('cooling is fast at the quenched end and slow far away', () => {
    expect(coolingRate(1.6)).toBeCloseTo(270, 0)
    expect(coolingRate(50)).toBeGreaterThan(1)
    expect(coolingRate(50)).toBeLessThan(5)
  })
})

describe('XRD patterns', () => {
  it('follows the extinction rules', () => {
    expect(structureFactor2('bcc', 1, 0, 0)).toBe(0)
    expect(structureFactor2('bcc', 1, 1, 0)).toBeGreaterThan(0)
    expect(structureFactor2('fcc', 1, 1, 0)).toBe(0)
    expect(structureFactor2('fcc', 1, 1, 1)).toBeGreaterThan(0)
    expect(structureFactor2('diamond', 2, 0, 0)).toBe(0)
    expect(structureFactor2('diamond', 2, 2, 0)).toBeGreaterThan(0)
    expect(structureFactor2('diamond', 2, 2, 2)).toBe(0)
  })

  it('counts plane multiplicities', () => {
    expect(multiplicity(1, 0, 0)).toBe(6)
    expect(multiplicity(1, 1, 0)).toBe(12)
    expect(multiplicity(1, 1, 1)).toBe(8)
    expect(multiplicity(2, 1, 0)).toBe(24)
    expect(multiplicity(3, 2, 1)).toBe(48)
  })

  const cu = TUBES.find((t) => t.id === 'cu')!.wavelength
  const peaksOf = (id: string) => {
    const p = PRESETS.find((x) => x.id === id)!
    return pattern(p.lattice, p.a, cu)
  }

  it('puts the first peaks of iron, copper and silicon where reference patterns do (Cu Kα)', () => {
    const fe = peaksOf('fe')
    expect(hklLabel(fe[0].hkl)).toBe('(110)')
    expect(fe[0].twoTheta).toBeCloseTo(44.67, 1)
    const cuP = peaksOf('cu')
    expect(cuP.slice(0, 3).map((p) => hklLabel(p.hkl))).toEqual(['(111)', '(200)', '(220)'])
    expect(cuP[0].twoTheta).toBeCloseTo(43.3, 1)
    const si = peaksOf('si')
    expect(si.slice(0, 3).map((p) => hklLabel(p.hkl))).toEqual(['(111)', '(220)', '(311)'])
    expect(si[0].twoTheta).toBeCloseTo(28.44, 1)
  })

  it('makes the first low-angle peak strong and scales the strongest to 100', () => {
    const cuP = peaksOf('cu')
    expect(Math.max(...cuP.map((p) => p.intensity))).toBeCloseTo(100, 5)
    expect(cuP[0].intensity).toBe(100)
  })
})

describe('Fatigue crack growth', () => {
  const steel = crackMaterialById.get('steel')!

  it('finds the critical crack length from fracture toughness', () => {
    // a_c = (1/π)(80 / (1 × 200))² = 0.0509 m
    expect(criticalCrack(steel, 200, 1)).toBeCloseTo(0.0509, 3)
  })

  it('integrates the Paris law consistently in both directions', () => {
    const n = cyclesBetween(steel, 150, 1.12, 0.001, 0.01)
    expect(crackAfter(steel, 150, 1.12, 0.001, n)).toBeCloseTo(0.01, 6)
    // Doubling the stress range shortens life by 2^m.
    expect(cyclesBetween(steel, 75, 1.12, 0.001, 0.01) / n).toBeCloseTo(2 ** steel.m, 5)
  })

  it('spends most of the life while the crack is small', () => {
    const early = cyclesBetween(steel, 150, 1.12, 0.001, 0.002)
    const late = cyclesBetween(steel, 150, 1.12, 0.01, 0.02)
    expect(early).toBeGreaterThan(late * 2)
  })

  it('counts inspections between the detectable and critical sizes', () => {
    const life = crackLife(steel, 150, 1.12, 0.0005, 0.002, 50_000)
    expect(life.failsAtOnce).toBe(false)
    expect(life.window).toBeLessThan(life.life)
    expect(life.inspections).toBe(Math.floor(life.window / 50_000))
    expect(crackLife(steel, 400, 1.12, 0.05, 0.002, 1000).failsAtOnce).toBe(true)
    for (const m of CRACK_MATERIALS) expect(criticalCrack(m, 100, 1)).toBeGreaterThan(0)
  })
})
