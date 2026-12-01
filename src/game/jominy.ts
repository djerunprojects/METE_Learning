// Jominy end-quench hardenability: hardness against distance from the quenched end.
// Teaching curves: a smooth fit H(d) = Hmin + (Hmax − Hmin) / (1 + (d/d50)^k) shaped after the curves for these steels
// in Callister & Rethwisch (Figs. 11.13–11.14) and ASM hardenability data. Approximate, for comparing trends.

export interface JominySteel {
  id: string
  name: string
  /** Nominal composition, for the legend. */
  note: string
  /** Hardness at the quenched end (≈ fully martensitic), HRC. */
  hMax: number
  /** Hardness far from the end (pearlite/bainite), HRC. */
  hMin: number
  /** Distance where hardness is halfway between, mm. */
  d50: number
  /** Steepness of the drop. */
  k: number
}

export const STEELS: JominySteel[] = [
  { id: '1040', name: '1040', note: 'Plain carbon, 0.40% C', hMax: 56, hMin: 22, d50: 3.5, k: 2.2 },
  { id: '1060', name: '1060', note: 'Plain carbon, 0.60% C', hMax: 61, hMin: 28, d50: 4, k: 2.5 },
  { id: '1080', name: '1080', note: 'Plain carbon, 0.80% C', hMax: 64, hMin: 33, d50: 5, k: 2.5 },
  { id: '8640', name: '8640', note: '0.40% C with Ni, Cr, Mo', hMax: 59, hMin: 30, d50: 15, k: 2.2 },
  { id: '4140', name: '4140', note: '0.40% C with Cr, Mo', hMax: 57, hMin: 32, d50: 30, k: 2 },
  { id: '4340', name: '4340', note: '0.40% C with Ni, Cr, Mo', hMax: 57, hMin: 40, d50: 70, k: 2 },
]

export const steelById = new Map(STEELS.map((s) => [s.id, s]))
export const MAX_DISTANCE = 50

/** Hardness (HRC) at a distance (mm) from the quenched end. */
export function hardness(s: JominySteel, mm: number): number {
  return s.hMin + (s.hMax - s.hMin) / (1 + Math.max(0, mm / s.d50) ** s.k)
}

/**
 * Approximate cooling rate at 700 °C (°C/s) at a distance (mm) from the quenched end of a standard Jominy bar
 * (about 270 °C/s at 1.6 mm, falling to about 2 °C/s at 50 mm; Callister Fig. 11.11).
 */
export function coolingRate(mm: number): number {
  return 270 * (Math.max(mm, 1.6) / 1.6) ** -1.45
}

/** Distance (mm) where hardness drops to `hrc`, or null if it never does within the bar. */
export function depthTo(s: JominySteel, hrc: number): number | null {
  if (hrc >= s.hMax) return 0
  if (hrc <= s.hMin) return null
  const d = s.d50 * ((s.hMax - s.hMin) / (hrc - s.hMin) - 1) ** (1 / s.k)
  return d <= MAX_DISTANCE ? d : null
}
