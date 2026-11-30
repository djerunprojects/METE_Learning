// Schematic engineering stress–strain curves built from a material's listed properties
// (Young's modulus, yield strength, tensile strength, elongation). Only those points are data;
// the shape between them is idealized.

export interface CurveInput {
  /** Young's modulus, GPa. */
  modulus: number
  /** 0.2% offset yield strength, MPa. */
  yield?: number
  /** Tensile (or flexural/compressive) strength, MPa. */
  strength: number
  /** Elongation at break, %. */
  elongation?: number
}

export interface Curve {
  /** [strain %, stress MPa] from the origin to fracture. */
  points: [number, number][]
  ductile: boolean
  /** True when no yield strength was listed and the curve assumes one. */
  yieldEstimated: boolean
  /** Strain at yield (or fracture for brittle), %. */
  elasticStrain: number
  yieldStress: number
  uts: number
  fractureStrain: number
  /** Area under the whole curve: energy to fracture per volume, MJ/m³. */
  toughness: number
  /** Elastic energy per volume up to yield, σy²/(2E), MJ/m³. */
  resilience: number
}

/** Ductile if it stretches at least 1% before breaking. */
export const DUCTILE_MIN_ELONGATION = 1

/** Yield assumed for ductile materials with no yield strength listed (fraction of tensile strength). */
export const ASSUMED_YIELD_RATIO = 0.7

export function buildCurve(m: CurveInput, steps = 40): Curve {
  const E = m.modulus * 1000 // MPa
  const uts = m.strength
  const elong = m.elongation ?? 0
  const ductile = elong >= DUCTILE_MIN_ELONGATION

  if (!ductile) {
    // Brittle: straight line to fracture.
    const ef = (uts / E) * 100
    const resilience = (uts * uts) / (2 * E)
    return {
      points: [
        [0, 0],
        [ef, uts],
      ],
      ductile: false,
      yieldEstimated: false,
      elasticStrain: ef,
      yieldStress: uts,
      uts,
      fractureStrain: ef,
      toughness: resilience,
      resilience,
    }
  }

  const yieldEstimated = m.yield === undefined
  const sy = Math.min(m.yield ?? uts * ASSUMED_YIELD_RATIO, uts)
  const ey = (sy / E) * 100
  const ef = Math.max(elong, ey * 1.5)
  // Uniform strain (to the maximum) is taken as 60% of the elongation, at least past yield.
  const eu = Math.max(ey + (ef - ey) * 0.6, ey)
  const points: [number, number][] = [
    [0, 0],
    [ey, sy],
  ]
  // Strain hardening: a rounded rise from yield to the tensile strength.
  for (let i = 1; i <= steps; i++) {
    const t = i / steps
    points.push([ey + (eu - ey) * t, sy + (uts - sy) * (1 - (1 - t) ** 2)])
  }
  // Necking: engineering stress falls to about 85% of the maximum at fracture.
  const sf = uts * 0.85
  for (let i = 1; i <= steps / 2; i++) {
    const t = i / (steps / 2)
    points.push([eu + (ef - eu) * t, uts - (uts - sf) * t * t])
  }
  return {
    points,
    ductile: true,
    yieldEstimated,
    elasticStrain: ey,
    yieldStress: sy,
    uts,
    fractureStrain: ef,
    toughness: area(points),
    resilience: (sy * sy) / (2 * E),
  }
}

/** Area under the curve, MJ/m³ (stress in MPa × strain as a fraction). */
export function area(points: [number, number][]): number {
  let a = 0
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1]
    const [x1, y1] = points[i]
    a += ((x1 - x0) / 100) * ((y0 + y1) / 2)
  }
  return a
}

/** The curve up to a strain (for the elastic-region zoom), interpolating the last point. */
export function clipCurve(points: [number, number][], maxStrain: number): [number, number][] {
  const out: [number, number][] = []
  for (let i = 0; i < points.length; i++) {
    const p = points[i]
    if (p[0] <= maxStrain) out.push(p)
    else {
      const q = points[i - 1]
      const t = (maxStrain - q[0]) / (p[0] - q[0])
      out.push([maxStrain, q[1] + (p[1] - q[1]) * t])
      break
    }
  }
  return out
}
