// Schematic TTT and CCT behavior of a eutectoid (0.76 wt% C) plain-carbon steel, shaped after
// Callister & Rethwisch Figs. 10.22 and 10.27. Times are approximate.

export const A1 = 727
export const MS = 220
export const M50 = 150
export const M90 = 100

/** Start and finish of the isothermal transformation: [T °C, log10 t (s)], top to bottom. */
export const TTT_START: [number, number][] = [
  [720, 3.0],
  [700, 1.2],
  [650, 0.45],
  [600, 0.05],
  [540, -0.15],
  [500, 0.05],
  [450, 0.5],
  [400, 0.95],
  [350, 1.45],
  [300, 1.95],
  [250, 2.5],
  [220, 2.8],
]
export const TTT_FINISH: [number, number][] = [
  [720, 4.6],
  [700, 3.0],
  [650, 1.7],
  [600, 1.05],
  [540, 0.85],
  [500, 1.15],
  [450, 1.7],
  [400, 2.25],
  [350, 2.85],
  [300, 3.4],
  [250, 4.0],
  [220, 4.4],
]

/** log10 time on a curve at temperature t (linear in T between points). */
export function curveTime(curve: [number, number][], t: number): number {
  for (let i = 0; i < curve.length - 1; i++) {
    const [t0, l0] = curve[i]
    const [t1, l1] = curve[i + 1]
    if (t <= t0 && t >= t1) return l0 + ((t - t0) / (t1 - t0)) * (l1 - l0)
  }
  return t > curve[0][0] ? Infinity : curve[curve.length - 1][1]
}

/** Which product forms isothermally at temperature t. */
export function isothermalProduct(t: number): string {
  if (t >= 650) return 'Coarse pearlite'
  if (t >= 540) return 'Fine pearlite'
  if (t >= 350) return 'Upper bainite'
  return 'Lower bainite'
}

export interface Constituent {
  name: string
  /** Percent, whole numbers adding to 100. */
  percent: number
}

export interface Outcome {
  constituents: Constituent[]
  /** One or two sentences: what happened and why. */
  explain: string
  /** Rough relative hardness, for a 1–5 bar. */
  hardness: number
}

/**
 * Isothermal heat treatment: quench from austenite to `hold` °C, hold for 10^logTime s, quench to room temperature.
 * Transformation progress grows smoothly (in log time) from 1% at the start curve to 99% at the finish curve;
 * any austenite left at the end becomes martensite on the final quench.
 */
export function isothermal(hold: number, logTime: number): Outcome {
  const start = curveTime(TTT_START, hold)
  const finish = curveTime(TTT_FINISH, hold)
  let f = 0
  if (logTime >= finish) f = 1
  else if (logTime > start) {
    const p = (logTime - start) / (finish - start)
    f = p * p * (3 - 2 * p)
  }
  const product = isothermalProduct(hold)
  const transformed = Math.round(f * 100)
  const constituents: Constituent[] = []
  if (transformed > 0) constituents.push({ name: product, percent: transformed })
  if (transformed < 100) constituents.push({ name: 'Martensite', percent: 100 - transformed })
  const hard: Record<string, number> = { 'Coarse pearlite': 1, 'Fine pearlite': 2, 'Upper bainite': 3, 'Lower bainite': 3.5 }
  const hardness = (hard[product] * transformed + 5 * (100 - transformed)) / 100
  let explain: string
  if (transformed === 0)
    explain = `The hold ended before the transformation started (left of the start curve), so the austenite turns into martensite on the final quench.`
  else if (transformed === 100)
    explain = `The hold passed the finish curve, so all the austenite transformed to ${product.toLowerCase()} at ${hold} °C.`
  else
    explain = `The hold ended between the start and finish curves: about ${transformed}% became ${product.toLowerCase()}, and the remaining austenite became martensite on the final quench.`
  return { constituents, explain, hardness }
}

/** Critical cooling rates for the eutectoid steel (Callister Fig. 10.27), °C/s. */
export const RATE_ALL_PEARLITE = 35
export const RATE_ALL_MARTENSITE = 140

/** Continuous cooling at a constant rate (°C/s). Bainite does not form in this steel on continuous cooling. */
export function continuous(rate: number): Outcome {
  if (rate >= RATE_ALL_MARTENSITE)
    return {
      constituents: [{ name: 'Martensite', percent: 100 }],
      explain: `Faster than the critical rate (${RATE_ALL_MARTENSITE} °C/s): the cooling curve misses the pearlite nose, so all the austenite becomes martensite below Ms.`,
      hardness: 5,
    }
  if (rate <= RATE_ALL_PEARLITE) {
    const coarse = rate < 1
    return {
      constituents: [{ name: coarse ? 'Coarse pearlite' : 'Fine pearlite', percent: 100 }],
      explain: coarse
        ? 'Very slow cooling: pearlite forms just below 727 °C, where diffusion is fast, so the layers are coarse and the steel is soft.'
        : `Slower than ${RATE_ALL_PEARLITE} °C/s: the curve crosses the finish line, so all the austenite becomes pearlite. Faster cooling makes it finer and harder.`,
      hardness: coarse ? 1 : 2,
    }
  }
  const p = (Math.log10(RATE_ALL_MARTENSITE) - Math.log10(rate)) / (Math.log10(RATE_ALL_MARTENSITE) - Math.log10(RATE_ALL_PEARLITE))
  const pearl = Math.round(p * 100)
  return {
    constituents: [
      { name: 'Fine pearlite', percent: pearl },
      { name: 'Martensite', percent: 100 - pearl },
    ],
    explain: `Between the critical rates (${RATE_ALL_PEARLITE}–${RATE_ALL_MARTENSITE} °C/s): pearlite starts to form but stops at the cut-off line; the rest of the austenite becomes martensite below Ms.`,
    hardness: (2 * pearl + 5 * (100 - pearl)) / 100,
  }
}

export const PRESETS: { id: string; label: string; rate: number; note: string }[] = [
  { id: 'furnace', label: 'Furnace cool (anneal)', rate: 0.02, note: 'About 0.02 °C/s' },
  { id: 'air', label: 'Air cool (normalize)', rate: 10, note: 'About 10 °C/s' },
  { id: 'oil', label: 'Oil quench', rate: 70, note: 'About 70 °C/s at the surface' },
  { id: 'water', label: 'Water quench', rate: 300, note: 'About 300 °C/s at the surface' },
]
