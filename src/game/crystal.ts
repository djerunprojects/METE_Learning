// Unit cells (SC, BCC, FCC, HCP), their counting facts, Miller planes and directions in cubic cells,
// and a simple 3D → 2D projection for drawing. Lengths are in units of the lattice parameter a.

export type Vec3 = [number, number, number]
export type CellId = 'sc' | 'bcc' | 'fcc' | 'hcp'

export interface CellFacts {
  name: string
  /** How the atoms per cell are counted, e.g. "8 corners × ⅛ + 1 centre". */
  counting: string
  atoms: number
  coordination: number
  /** Atomic packing fraction (exact value). */
  apf: number
  /** Lattice parameter in terms of atomic radius. */
  aR: string
  closePacked: string
  slip: string
  examples: string
}

export interface Cell {
  id: CellId
  /** Atom centres. `share`: how much of the atom belongs to this cell (1/8, 1/2, 1/6, 1). */
  atoms: { p: Vec3; share: number }[]
  edges: [Vec3, Vec3][]
  facts: CellFacts
  cubic: boolean
}

const corners: Vec3[] = [
  [0, 0, 0],
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
  [1, 1, 0],
  [1, 0, 1],
  [0, 1, 1],
  [1, 1, 1],
]

/** The 12 edges of the unit cube. */
export const CUBE_EDGES: [Vec3, Vec3][] = corners.flatMap((a, i) =>
  corners.slice(i + 1).flatMap((b) => (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) === 1 ? [[a, b] as [Vec3, Vec3]] : [])),
)

const faces: Vec3[] = [
  [0.5, 0.5, 0],
  [0.5, 0.5, 1],
  [0.5, 0, 0.5],
  [0.5, 1, 0.5],
  [0, 0.5, 0.5],
  [1, 0.5, 0.5],
]

const C_OVER_A = Math.sqrt(8 / 3)
const hex = (z: number): Vec3[] =>
  Array.from({ length: 6 }, (_, i) => {
    const t = (i * Math.PI) / 3
    return [0.5 + 0.5 * Math.cos(t), 0.5 + 0.5 * Math.sin(t), z] as Vec3
  })
const hexTop = hex(C_OVER_A * 0.5)
const hexBottom = hex(0)

export const CELLS: Record<CellId, Cell> = {
  sc: {
    id: 'sc',
    cubic: true,
    atoms: corners.map((p) => ({ p, share: 1 / 8 })),
    edges: CUBE_EDGES,
    facts: {
      name: 'Simple cubic (SC)',
      counting: '8 corners × ⅛',
      atoms: 1,
      coordination: 6,
      apf: Math.PI / 6,
      aR: 'a = 2R',
      closePacked: 'Along the cube edges, ⟨100⟩',
      slip: 'Rare in metals (polonium is the only element)',
      examples: 'Polonium',
    },
  },
  bcc: {
    id: 'bcc',
    cubic: true,
    atoms: [...corners.map((p) => ({ p, share: 1 / 8 })), { p: [0.5, 0.5, 0.5] as Vec3, share: 1 }],
    edges: CUBE_EDGES,
    facts: {
      name: 'Body-centered cubic (BCC)',
      counting: '8 corners × ⅛ + 1 centre',
      atoms: 2,
      coordination: 8,
      apf: (Math.sqrt(3) * Math.PI) / 8,
      aR: 'a = 4R/√3',
      closePacked: 'Body diagonals, ⟨111⟩ (no close-packed plane)',
      slip: '{110}⟨111⟩: 12 slip systems',
      examples: 'α-iron, chromium, tungsten, molybdenum',
    },
  },
  fcc: {
    id: 'fcc',
    cubic: true,
    atoms: [...corners.map((p) => ({ p, share: 1 / 8 })), ...faces.map((p) => ({ p, share: 1 / 2 }))],
    edges: CUBE_EDGES,
    facts: {
      name: 'Face-centered cubic (FCC)',
      counting: '8 corners × ⅛ + 6 faces × ½',
      atoms: 4,
      coordination: 12,
      apf: Math.PI / (3 * Math.sqrt(2)),
      aR: 'a = 2R√2',
      closePacked: 'Face diagonals ⟨110⟩ and the {111} planes',
      slip: '{111}⟨110⟩: 12 slip systems',
      examples: 'Aluminum, copper, nickel, γ-iron, gold',
    },
  },
  hcp: {
    id: 'hcp',
    cubic: false,
    atoms: [
      ...hexBottom.map((p) => ({ p, share: 1 / 6 })),
      ...hexTop.map((p) => ({ p, share: 1 / 6 })),
      { p: [0.5, 0.5, 0] as Vec3, share: 1 / 2 },
      { p: [0.5, 0.5, C_OVER_A * 0.5] as Vec3, share: 1 / 2 },
      // Three atoms in the middle layer, over alternate triangles of the base.
      ...[1, 3, 5].map((i) => {
        const t = (i * Math.PI) / 3 + Math.PI / 6
        const r = 0.5 / Math.sqrt(3)
        return { p: [0.5 + r * Math.cos(t), 0.5 + r * Math.sin(t), C_OVER_A * 0.25] as Vec3, share: 1 }
      }),
    ],
    edges: [
      ...hexBottom.map((p, i) => [p, hexBottom[(i + 1) % 6]] as [Vec3, Vec3]),
      ...hexTop.map((p, i) => [p, hexTop[(i + 1) % 6]] as [Vec3, Vec3]),
      ...hexBottom.map((p, i) => [p, hexTop[i]] as [Vec3, Vec3]),
    ],
    facts: {
      name: 'Hexagonal close-packed (HCP)',
      counting: '12 corners × ⅙ + 2 faces × ½ + 3 inside',
      atoms: 6,
      coordination: 12,
      apf: Math.PI / (3 * Math.sqrt(2)),
      aR: 'a = 2R, ideal c/a = 1.633',
      closePacked: 'The basal plane (0001) and its ⟨11̄20⟩ directions',
      slip: 'Basal (0001)⟨11̄20⟩: 3 slip systems',
      examples: 'Magnesium, titanium (α), zinc, cobalt',
    },
  },
}

/** Height of the HCP cell: c = 1.633a, with a = 0.5 drawing units (the hexagon side). */
export const HCP_TOP = hexTop[0][2]

/** Atoms per cell from the shares, e.g. 8 × ⅛ + 6 × ½ = 4. */
export function atomsPerCell(cell: Cell): number {
  return cell.atoms.reduce((s, a) => s + a.share, 0)
}

// ---------------------------------------------------------------------------
// Miller indices (cubic)
// ---------------------------------------------------------------------------

/** Origin used for drawing: moved to the opposite corner along any negative index. */
export function millerOrigin(idx: Vec3): Vec3 {
  return idx.map((v) => (v < 0 ? 1 : 0)) as Vec3
}

/** Intercepts of plane (hkl) with the axes, in units of a, from the drawing origin (Infinity = parallel). */
export function intercepts(hkl: Vec3): number[] {
  return hkl.map((v) => (v === 0 ? Infinity : 1 / v))
}

const planeValue = (hkl: Vec3, o: Vec3, p: Vec3) => hkl[0] * (p[0] - o[0]) + hkl[1] * (p[1] - o[1]) + hkl[2] * (p[2] - o[2]) - 1

/** Corners of the polygon where plane (hkl) cuts the unit cube, in order around the polygon. */
export function planePolygon(hkl: Vec3): Vec3[] {
  if (hkl.every((v) => v === 0)) return []
  const o = millerOrigin(hkl)
  const pts: Vec3[] = []
  const add = (p: Vec3) => {
    if (!pts.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 1e-9)) pts.push(p)
  }
  for (const [a, b] of CUBE_EDGES) {
    const fa = planeValue(hkl, o, a)
    const fb = planeValue(hkl, o, b)
    if (Math.abs(fa) < 1e-12) add(a)
    if (Math.abs(fb) < 1e-12) add(b)
    if (fa * fb < 0) {
      const t = fa / (fa - fb)
      add([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t])
    }
  }
  if (pts.length < 3) return pts
  // Order around the centroid, using two axes in the plane.
  const c = pts.reduce<Vec3>((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length, s[2] + p[2] / pts.length], [0, 0, 0])
  const n = hkl.map((v) => v) as Vec3
  const u = normalize(cross(n, Math.abs(n[0]) < 0.9 * norm(n) ? [1, 0, 0] : [0, 1, 0]))
  const w = cross(n, u)
  return [...pts].sort((p, q) => angle(p, c, u, w) - angle(q, c, u, w))
}

/** Start and end of direction [uvw] inside the cell (scaled so the largest component is 1). */
export function directionSegment(uvw: Vec3): [Vec3, Vec3] | null {
  const m = Math.max(...uvw.map(Math.abs))
  if (m === 0) return null
  const o = millerOrigin(uvw)
  return [o, [o[0] + uvw[0] / m, o[1] + uvw[1] / m, o[2] + uvw[2] / m]]
}

/** True when direction [uvw] lies in plane (hkl): h·u + k·v + l·w = 0. */
export const inPlane = (hkl: Vec3, uvw: Vec3) => hkl[0] * uvw[0] + hkl[1] * uvw[1] + hkl[2] * uvw[2] === 0

/** Parses "1 -1 0", "1,-1,0", "1-10" or "1 1̄ 0" into indices (each −9…9). */
export function parseIndices(text: string): Vec3 | null {
  const cleaned = text.replace(/[()[\]{}<>⟨⟩]/g, '').replace(/(\d)̄/g, '-$1').trim()
  let parts: string[]
  if (/[\s,]/.test(cleaned)) parts = cleaned.split(/[\s,]+/).filter(Boolean)
  else parts = cleaned.match(/-?\d/g) ?? []
  if (parts.length !== 3) return null
  const nums = parts.map(Number)
  if (nums.some((v) => !Number.isInteger(v) || Math.abs(v) > 9)) return null
  return nums as Vec3
}

/** Index text with overbars for negatives, e.g. (1 1̄ 0). */
export function formatIndices(v: Vec3): string {
  return v.map((x) => (x < 0 ? `${-x}̄` : String(x))).join(' ')
}

// ---------------------------------------------------------------------------
// Projection
// ---------------------------------------------------------------------------

function cross(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
}
const norm = (a: Vec3) => Math.hypot(a[0], a[1], a[2])
const normalize = (a: Vec3): Vec3 => {
  const n = norm(a)
  return [a[0] / n, a[1] / n, a[2] / n]
}
function angle(p: Vec3, c: Vec3, u: Vec3, w: Vec3) {
  const d: Vec3 = [p[0] - c[0], p[1] - c[1], p[2] - c[2]]
  return Math.atan2(d[0] * w[0] + d[1] * w[1] + d[2] * w[2], d[0] * u[0] + d[1] * u[1] + d[2] * u[2])
}

/**
 * Orthographic view: crystal x points out of the screen (toward the viewer), y to the right, z up,
 * as in Callister's figures, then turned by `yaw` (about z) and `pitch` (tilt toward the viewer).
 * Returns screen x (right), y (up) and depth (larger = nearer).
 */
export function project(p: Vec3, yaw: number, pitch: number, center: Vec3): [number, number, number] {
  const x = p[0] - center[0]
  const y = p[1] - center[1]
  const z = p[2] - center[2]
  // Rotate about the vertical (z) axis.
  const cy = Math.cos(yaw)
  const sy = Math.sin(yaw)
  const xr = x * cy - y * sy
  const yr = x * sy + y * cy
  // Tilt about the screen's horizontal axis.
  const cp = Math.cos(pitch)
  const sp = Math.sin(pitch)
  const up = z * cp - xr * sp
  const depth = xr * cp + z * sp
  return [yr, up, depth]
}
