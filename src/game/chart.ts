// Helpers for log-scale property charts (material selection chart).

/** Maps a value on a log10 scale from [d0, d1] to [r0, r1]. */
export function logScale(d0: number, d1: number, r0: number, r1: number) {
  const l0 = Math.log10(d0)
  const l1 = Math.log10(d1)
  const f = (v: number) => r0 + ((Math.log10(v) - l0) / (l1 - l0)) * (r1 - r0)
  f.invert = (px: number) => 10 ** (l0 + ((px - r0) / (r1 - r0)) * (l1 - l0))
  return f
}

/** Powers of ten inside [d0, d1], e.g. 0.1, 1, 10, 100. */
export function decadeTicks(d0: number, d1: number): number[] {
  const out: number[] = []
  for (let e = Math.ceil(Math.log10(d0) - 1e-9); e <= Math.floor(Math.log10(d1) + 1e-9); e++) out.push(10 ** e)
  return out
}

/** Short tick label: 0.01, 0.1, 1, 10, 100, 1000, 10⁴… */
export function tickLabel(v: number): string {
  const e = Math.round(Math.log10(v))
  if (e >= -2 && e <= 3) return String(Number(v.toPrecision(1)))
  const sup: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
  return `10${String(e)
    .split('')
    .map((c) => sup[c])
    .join('')}`
}

/**
 * A performance-index guide line on a log–log chart of y against density.
 * Index M = y^(1/n) / ρ is constant along y = (M·ρ)^n, a straight line of slope n.
 */
export function guideY(n: number, m: number, density: number): number {
  return (m * density) ** n
}

export function indexValue(n: number, y: number, density: number): number {
  return y ** (1 / n) / density
}

/** Smallest pixel distance from (x, y) to the points; returns the index or -1 if none within `max`. */
export function nearest(points: { x: number; y: number }[], x: number, y: number, max: number): number {
  let best = -1
  let bestD = max * max
  points.forEach((p, i) => {
    const d = (p.x - x) ** 2 + (p.y - y) ** 2
    if (d <= bestD) {
      bestD = d
      best = i
    }
  })
  return best
}
