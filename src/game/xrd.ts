// X-ray diffraction patterns of cubic crystals (Cullity & Stock, Elements of X-Ray Diffraction, ch. 3–4).
// Peak positions are exact (Bragg's law with d = a/√(h²+k²+l²) and the extinction rules of each lattice).
// Intensities are simplified: multiplicity × |F|² × Lorentz-polarization factor × a smooth fall-off for the atomic
// scattering factor and thermal vibration.

export type CubicLattice = 'sc' | 'bcc' | 'fcc' | 'diamond'

export const LATTICES: { id: CubicLattice; name: string; short: string; rule: string }[] = [
  { id: 'sc', name: 'Simple cubic', short: 'SC', rule: 'All planes reflect.' },
  { id: 'bcc', name: 'Body-centered cubic', short: 'BCC', rule: 'Peaks only when h + k + l is even.' },
  { id: 'fcc', name: 'Face-centered cubic', short: 'FCC', rule: 'Peaks only when h, k, l are all odd or all even.' },
  { id: 'diamond', name: 'Diamond cubic', short: 'Diamond', rule: 'FCC rule, and all-even planes only when h + k + l is a multiple of 4.' },
]

export const TUBES: { id: string; name: string; wavelength: number }[] = [
  { id: 'cu', name: 'Cu Kα', wavelength: 0.15406 },
  { id: 'co', name: 'Co Kα', wavelength: 0.1789 },
  { id: 'mo', name: 'Mo Kα', wavelength: 0.07107 },
]

export const PRESETS: { id: string; name: string; lattice: CubicLattice; a: number }[] = [
  { id: 'fe', name: 'α-Iron (ferrite)', lattice: 'bcc', a: 0.2866 },
  { id: 'w', name: 'Tungsten', lattice: 'bcc', a: 0.3165 },
  { id: 'cu', name: 'Copper', lattice: 'fcc', a: 0.3615 },
  { id: 'al', name: 'Aluminum', lattice: 'fcc', a: 0.4049 },
  { id: 'si', name: 'Silicon', lattice: 'diamond', a: 0.5431 },
  { id: 'po', name: 'α-Polonium', lattice: 'sc', a: 0.3359 },
]

/** |F|² per unit cell (atomic scattering factor taken as 1), or 0 for a forbidden reflection. */
export function structureFactor2(lattice: CubicLattice, h: number, k: number, l: number): number {
  const sum = h + k + l
  const parity = [h, k, l].map((x) => Math.abs(x) % 2)
  const allSame = parity.every((p) => p === parity[0])
  switch (lattice) {
    case 'sc':
      return 1
    case 'bcc':
      return sum % 2 === 0 ? 4 : 0
    case 'fcc':
      return allSame ? 16 : 0
    case 'diamond':
      if (!allSame) return 0
      if (parity[0] === 1) return 32
      return sum % 4 === 0 ? 64 : 0
  }
}

/** Number of planes in the {hkl} family of a cubic crystal. */
export function multiplicity(h: number, k: number, l: number): number {
  const set = new Set<string>()
  const perms = [
    [h, k, l], [h, l, k], [k, h, l], [k, l, h], [l, h, k], [l, k, h],
  ]
  for (const [a, b, c] of perms)
    for (const sa of [1, -1]) for (const sb of [1, -1]) for (const sc of [1, -1]) set.add(`${a * sa},${b * sb},${c * sc}`)
  return set.size
}

export interface Peak {
  hkl: [number, number, number]
  /** Diffraction angle 2θ, degrees. */
  twoTheta: number
  /** Interplanar spacing, nm. */
  d: number
  /** Relative intensity, strongest = 100. */
  intensity: number
  multiplicity: number
}

/** All reflections with 2θ up to `maxTwoTheta` degrees, sorted by angle. */
export function pattern(lattice: CubicLattice, a: number, wavelength: number, maxTwoTheta = 150): Peak[] {
  const peaks: Peak[] = []
  const nMax = Math.floor((2 * a) / wavelength) + 1
  for (let h = 0; h <= nMax; h++)
    for (let k = 0; k <= h; k++)
      for (let l = 0; l <= k; l++) {
        if (h === 0) continue
        const f2 = structureFactor2(lattice, h, k, l)
        if (f2 === 0) continue
        const n = h * h + k * k + l * l
        const d = a / Math.sqrt(n)
        const s = wavelength / (2 * d)
        if (s >= 1) continue
        const theta = Math.asin(s)
        const twoTheta = (2 * theta * 180) / Math.PI
        if (twoTheta > maxTwoTheta) continue
        // Planes with the same h²+k²+l² (e.g. 333 and 511) overlap: add them.
        const m = multiplicity(h, k, l)
        const lp = (1 + Math.cos(2 * theta) ** 2) / (Math.sin(theta) ** 2 * Math.cos(theta))
        const falloff = Math.exp(-4 * (Math.sin(theta) / (wavelength * 10)) ** 2)
        const raw = m * f2 * lp * falloff
        const same = peaks.find((p) => Math.abs(p.d - d) < 1e-9)
        if (same) {
          same.intensity += raw
          same.multiplicity += m
        } else peaks.push({ hkl: [h, k, l], twoTheta, d, intensity: raw, multiplicity: m })
      }
  peaks.sort((x, y) => x.twoTheta - y.twoTheta)
  const max = Math.max(...peaks.map((p) => p.intensity), 1)
  for (const p of peaks) p.intensity = (100 * p.intensity) / max
  return peaks
}

/** "(110)" style label. */
export const hklLabel = (hkl: [number, number, number]) => `(${hkl.join('')})`
