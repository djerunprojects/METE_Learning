// Fatigue crack growth with the Paris law (Callister & Rethwisch §8.9; Dowling, Mechanical Behavior of Materials ch. 11):
//   da/dN = C (ΔK)^m,  ΔK = Y Δσ √(πa)   (a in m, ΔK in MPa√m, R = 0 so σmax = Δσ)
// Failure when Kmax = Y σmax √(πa) reaches K_Ic: a_c = (1/π) (K_Ic / (Y σmax))².
// Material constants are typical textbook values; real data depend on the alloy, the stress ratio and the environment.

export interface CrackMaterial {
  id: string
  name: string
  /** Paris constant, m/cycle with ΔK in MPa√m. */
  c: number
  m: number
  /** Fracture toughness, MPa√m. */
  kic: number
}

export const CRACK_MATERIALS: CrackMaterial[] = [
  { id: 'steel', name: 'Ferrite–pearlite steel', c: 6.9e-12, m: 3.0, kic: 80 },
  { id: 'martensitic', name: 'Martensitic steel', c: 1.35e-10, m: 2.25, kic: 60 },
  { id: 'al2024', name: 'Aluminum 2024-T3', c: 1.6e-11, m: 3.6, kic: 34 },
  { id: 'ti64', name: 'Ti-6Al-4V', c: 1e-11, m: 3.2, kic: 60 },
]

export const crackMaterialById = new Map(CRACK_MATERIALS.map((m) => [m.id, m]))

/** Critical crack length, m. */
export function criticalCrack(mat: CrackMaterial, stressMPa: number, y: number): number {
  return (1 / Math.PI) * (mat.kic / (y * stressMPa)) ** 2
}

/** Cycles to grow a crack from a0 to a1 (m) at a stress range Δσ (MPa), by integrating the Paris law exactly. */
export function cyclesBetween(mat: CrackMaterial, stressMPa: number, y: number, a0: number, a1: number): number {
  if (a1 <= a0) return 0
  const k = mat.c * (y * stressMPa * Math.sqrt(Math.PI)) ** mat.m
  const e = 1 - mat.m / 2
  if (Math.abs(e) < 1e-9) return Math.log(a1 / a0) / k
  return (a1 ** e - a0 ** e) / (k * e)
}

/** Crack length (m) after N cycles starting from a0 (inverse of cyclesBetween). */
export function crackAfter(mat: CrackMaterial, stressMPa: number, y: number, a0: number, n: number): number {
  const k = mat.c * (y * stressMPa * Math.sqrt(Math.PI)) ** mat.m
  const e = 1 - mat.m / 2
  if (Math.abs(e) < 1e-9) return a0 * Math.exp(k * n)
  const v = a0 ** e + k * e * n
  return v <= 0 ? Infinity : v ** (1 / e)
}

export interface CrackLife {
  /** Critical crack length, m. */
  critical: number
  /** Cycles from the initial crack to failure. */
  life: number
  /** Cycles from the detectable size to failure (0 if detectable ≥ critical). */
  window: number
  /** Inspections that fall inside that window at the given interval. */
  inspections: number
  /** Already at or past the critical size. */
  failsAtOnce: boolean
}

export function crackLife(mat: CrackMaterial, stressMPa: number, y: number, a0: number, detectable: number, interval: number): CrackLife {
  const critical = criticalCrack(mat, stressMPa, y)
  if (a0 >= critical) return { critical, life: 0, window: 0, inspections: 0, failsAtOnce: true }
  const life = cyclesBetween(mat, stressMPa, y, a0, critical)
  const window = detectable >= critical ? 0 : cyclesBetween(mat, stressMPa, y, Math.max(a0, detectable), critical)
  return { critical, life, window, inspections: interval > 0 ? Math.floor(window / interval) : 0, failsAtOnce: false }
}
