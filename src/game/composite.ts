// Continuous, aligned fiber composites with perfect bonding (Callister & Rethwisch, section 16.5):
//   along the fibers (isostrain):   Ecl = Em·Vm + Ef·Vf          (upper bound)
//   across the fibers (isostress):  Ect = Em·Ef / (Vm·Ef + Vf·Em) (lower bound)
//   density:                        ρc = ρm·Vm + ρf·Vf

export interface Phase {
  /** Young's modulus, GPa. */
  modulus: number
  /** g/cm³ */
  density: number
}

export function longitudinalModulus(f: Phase, m: Phase, vf: number): number {
  return f.modulus * vf + m.modulus * (1 - vf)
}

export function transverseModulus(f: Phase, m: Phase, vf: number): number {
  return (m.modulus * f.modulus) / ((1 - vf) * f.modulus + vf * m.modulus)
}

export function compositeDensity(f: Phase, m: Phase, vf: number): number {
  return f.density * vf + m.density * (1 - vf)
}

/** Fraction of a longitudinal load carried by the fibers: Ff/Fc = Ef·Vf / (Ef·Vf + Em·Vm). */
export function fiberLoadShare(f: Phase, m: Phase, vf: number): number {
  const ff = f.modulus * vf
  return ff / (ff + m.modulus * (1 - vf))
}
