// Carburizing: carbon diffusing into steel from a surface held at a fixed carbon content.
// Fick's second law for a semi-infinite solid (Callister & Rethwisch, Eq. 5.5):
//   (Cx − C0) / (Cs − C0) = 1 − erf(x / (2√(Dt)))
// with D = D0·exp(−Qd / RT) for carbon in austenite (D0 = 2.3 × 10⁻⁵ m²/s, Qd = 148 kJ/mol).

export const R = 8.314
export const CARBON_IN_AUSTENITE = { d0: 2.3e-5, q: 148_000 }

/** Error function (Abramowitz & Stegun 7.1.26, error below 1.5 × 10⁻⁷). */
export function erf(x: number): number {
  const s = Math.sign(x)
  const a = Math.abs(x)
  const t = 1 / (1 + 0.3275911 * a)
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a)
  return s * y
}

/** Inverse error function by bisection (for 0 ≤ y < 1). */
export function erfInv(y: number): number {
  if (y <= 0) return 0
  if (y >= 1) return Infinity
  let lo = 0
  let hi = 6
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2
    if (erf(mid) < y) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

/** Diffusion coefficient, m²/s, at a temperature in °C. */
export function diffusivity(tempC: number, d0 = CARBON_IN_AUSTENITE.d0, q = CARBON_IN_AUSTENITE.q): number {
  return d0 * Math.exp(-q / (R * (tempC + 273.15)))
}

/** Carbon content (wt%) at depth x (m) after t seconds. */
export function concentration(x: number, d: number, t: number, cs: number, c0: number): number {
  if (t <= 0) return x === 0 ? cs : c0
  return cs - (cs - c0) * erf(x / (2 * Math.sqrt(d * t)))
}

/** Depth (m) where carbon falls to `target` wt%; 0 if the target is not between C0 and Cs. */
export function caseDepth(d: number, t: number, cs: number, c0: number, target: number): number {
  if (t <= 0 || cs === c0) return 0
  const f = (cs - target) / (cs - c0)
  if (f <= 0 || f >= 1) return 0
  return 2 * Math.sqrt(d * t) * erfInv(f)
}
