// Simplified binary phase diagrams for the explorer, shaped after Callister & Rethwisch
// (Figs. 9.3 Cu–Ni, 9.8 Pb–Sn, 9.24 Fe–Fe3C). Boundaries are straight segments or smooth fits
// through the textbook's key points, so values are approximate.

export interface Interval {
  /** Region id, e.g. "a+L". */
  id: string
  from: number
  to: number
  /** One phase (single-phase field) or two: the phase at `from`, then the phase at `to`. */
  phases: string[]
}

export interface PhaseDiagram {
  id: 'cu-ni' | 'pb-sn' | 'fe-c'
  name: string
  /** Element on the left (x = 0) and the component on the right. */
  left: string
  right: string
  /** Composition axis label, e.g. "wt% Ni". */
  unit: string
  xMax: number
  tMin: number
  tMax: number
  /** Horizontal slice of the diagram at temperature T, left to right. */
  slice: (t: number) => Interval[]
  /** Lines to draw, as [x, T] points. */
  lines: [number, number][][]
  /** Field labels. */
  labels: { x: number; t: number; text: string; anchor?: 'start' | 'middle' | 'end' }[]
  /** Invariant reactions, shown under the diagram. */
  invariants: { name: string; t: number; text: string }[]
  /** Library chapter for more. */
  chapter: string
  /** Default point. */
  start: { x: number; t: number }
}

/** Linear interpolation of x along a boundary given as [x, T] points (T monotonic). */
export function boundary(points: [number, number][]) {
  return (t: number): number => {
    for (let i = 0; i < points.length - 1; i++) {
      const [x0, t0] = points[i]
      const [x1, t1] = points[i + 1]
      if ((t - t0) * (t - t1) <= 0 && t0 !== t1) return x0 + ((t - t0) / (t1 - t0)) * (x1 - x0)
    }
    // Outside: clamp to the nearest end.
    const first = points[0]
    const last = points[points.length - 1]
    return Math.abs(t - first[1]) < Math.abs(t - last[1]) ? first[0] : last[0]
  }
}

// ---------------------------------------------------------------------------
// Cu–Ni: isomorphous. Liquidus and solidus fitted through Callister's tie line at 1250 °C
// (35 wt% Ni alloy: CL = 31.5, Cα = 42.5 wt% Ni).
// ---------------------------------------------------------------------------

const CU = 1085
const NI = 1455
const lens = (a: number) => ({
  t: (x: number) => CU + (NI - CU) * x + a * x * (1 - x),
  x: (t: number) => {
    const b = NI - CU + a
    return (b - Math.sqrt(Math.max(0, b * b - 4 * a * (t - CU)))) / (2 * a)
  },
})
const liquidusCuNi = lens(224)
const solidusCuNi = lens(31.5)

const curve = (f: (x: number) => number, scale: number): [number, number][] =>
  Array.from({ length: 41 }, (_, i) => [(i / 40) * scale, f(i / 40)] as [number, number])

export const cuNi: PhaseDiagram = {
  id: 'cu-ni',
  name: 'Cu–Ni (isomorphous)',
  left: 'Cu',
  right: 'Ni',
  unit: 'wt% Ni',
  xMax: 100,
  tMin: 1000,
  tMax: 1600,
  slice: (t) => {
    if (t >= NI) return [{ id: 'L', from: 0, to: 100, phases: ['L'] }]
    if (t <= CU) return [{ id: 'a', from: 0, to: 100, phases: ['α'] }]
    const xl = liquidusCuNi.x(t) * 100
    const xs = solidusCuNi.x(t) * 100
    return [
      { id: 'L', from: 0, to: xl, phases: ['L'] },
      { id: 'a+L', from: xl, to: xs, phases: ['L', 'α'] },
      { id: 'a', from: xs, to: 100, phases: ['α'] },
    ]
  },
  lines: [curve(liquidusCuNi.t, 100), curve(solidusCuNi.t, 100)],
  labels: [
    { x: 20, t: 1450, text: 'Liquid (L)' },
    { x: 48, t: 1290, text: 'α + L' },
    { x: 70, t: 1150, text: 'α (FCC solid solution)' },
  ],
  invariants: [],
  chapter: 'phase-diagrams',
  start: { x: 35, t: 1250 },
}

// ---------------------------------------------------------------------------
// Pb–Sn: eutectic at 183 °C and 61.9 wt% Sn; α holds up to 18.3 and β down to 97.8 wt% Sn.
// ---------------------------------------------------------------------------

const PB = 327
const SN = 232
const TE = 183
const pbLiqA = boundary([[0, PB], [61.9, TE]])
const pbLiqB = boundary([[61.9, TE], [100, SN]])
const pbSolA = boundary([[0, PB], [18.3, TE]])
const pbSolB = boundary([[97.8, TE], [100, SN]])
const pbSolvA = boundary([[18.3, TE], [9, 120], [4, 50], [2, 0]])
const pbSolvB = boundary([[97.8, TE], [99, 100], [99.6, 0]])

export const pbSn: PhaseDiagram = {
  id: 'pb-sn',
  name: 'Pb–Sn (eutectic)',
  left: 'Pb',
  right: 'Sn',
  unit: 'wt% Sn',
  xMax: 100,
  tMin: 0,
  tMax: 350,
  slice: (t) => {
    if (t >= PB) return [{ id: 'L', from: 0, to: 100, phases: ['L'] }]
    if (t > SN)
      return [
        { id: 'a', from: 0, to: pbSolA(t), phases: ['α'] },
        { id: 'a+L', from: pbSolA(t), to: pbLiqA(t), phases: ['α', 'L'] },
        { id: 'L', from: pbLiqA(t), to: 100, phases: ['L'] },
      ]
    if (t > TE)
      return [
        { id: 'a', from: 0, to: pbSolA(t), phases: ['α'] },
        { id: 'a+L', from: pbSolA(t), to: pbLiqA(t), phases: ['α', 'L'] },
        { id: 'L', from: pbLiqA(t), to: pbLiqB(t), phases: ['L'] },
        { id: 'b+L', from: pbLiqB(t), to: pbSolB(t), phases: ['L', 'β'] },
        { id: 'b', from: pbSolB(t), to: 100, phases: ['β'] },
      ]
    return [
      { id: 'a', from: 0, to: pbSolvA(t), phases: ['α'] },
      { id: 'a+b', from: pbSolvA(t), to: pbSolvB(t), phases: ['α', 'β'] },
      { id: 'b', from: pbSolvB(t), to: 100, phases: ['β'] },
    ]
  },
  lines: [
    [[0, PB], [61.9, TE], [100, SN]],
    [[0, PB], [18.3, TE], [9, 120], [4, 50], [2, 0]],
    [[100, SN], [97.8, TE], [99, 100], [99.6, 0]],
    [[18.3, TE], [97.8, TE]],
  ],
  labels: [
    { x: 55, t: 290, text: 'L' },
    { x: 5, t: 230, text: 'α' },
    { x: 33, t: 225, text: 'α + L' },
    { x: 87, t: 192, text: 'β + L' },
    { x: 50, t: 100, text: 'α + β' },
  ],
  invariants: [{ name: 'Eutectic', t: TE, text: 'L (61.9 wt% Sn) → α (18.3 wt% Sn) + β (97.8 wt% Sn) at 183 °C' }],
  chapter: 'phase-diagrams',
  start: { x: 40, t: 150 },
}

// ---------------------------------------------------------------------------
// Fe–Fe3C, full diagram up to 6.70 wt% C (cementite).
// Peritectic 1493 °C, eutectic 1147 °C at 4.30 wt% C, eutectoid 727 °C at 0.76 wt% C.
// ---------------------------------------------------------------------------

const FE3C = 6.7
const liqL = boundary([[0, 1538], [0.53, 1493], [4.3, 1147]])
const liqR = boundary([[4.3, 1147], [FE3C, 1227]])
const deltaSol = boundary([[0, 1538], [0.09, 1493]])
const deltaGam = boundary([[0, 1394], [0.09, 1493]])
const gamDelta = boundary([[0, 1394], [0.17, 1493]])
const gamSol = boundary([[0.17, 1493], [2.14, 1147]])
const acm = boundary([[0.76, 727], [1.2, 870], [1.7, 1010], [2.14, 1147]])
const a3 = boundary([[0, 912], [0.4, 790], [0.76, 727]])
const alphaG = boundary([[0, 912], [0.022, 727]])
const alphaSolv = boundary([[0.022, 727], [0.008, 500], [0.002, 400]])

export const feC: PhaseDiagram = {
  id: 'fe-c',
  name: 'Fe–Fe₃C (steels and cast irons)',
  left: 'Fe',
  right: 'Fe₃C',
  unit: 'wt% C',
  xMax: FE3C,
  tMin: 400,
  tMax: 1600,
  slice: (t) => {
    if (t >= 1538) return [{ id: 'L', from: 0, to: FE3C, phases: ['L'] }]
    if (t > 1493)
      return [
        { id: 'd', from: 0, to: deltaSol(t), phases: ['δ'] },
        { id: 'd+L', from: deltaSol(t), to: liqL(t), phases: ['δ', 'L'] },
        { id: 'L', from: liqL(t), to: FE3C, phases: ['L'] },
      ]
    if (t > 1394)
      return [
        { id: 'd', from: 0, to: deltaGam(t), phases: ['δ'] },
        { id: 'd+g', from: deltaGam(t), to: gamDelta(t), phases: ['δ', 'γ'] },
        { id: 'g', from: gamDelta(t), to: gamSol(t), phases: ['γ'] },
        { id: 'g+L', from: gamSol(t), to: liqL(t), phases: ['γ', 'L'] },
        { id: 'L', from: liqL(t), to: FE3C, phases: ['L'] },
      ]
    if (t > 1227)
      return [
        { id: 'g', from: 0, to: gamSol(t), phases: ['γ'] },
        { id: 'g+L', from: gamSol(t), to: liqL(t), phases: ['γ', 'L'] },
        { id: 'L', from: liqL(t), to: FE3C, phases: ['L'] },
      ]
    if (t > 1147)
      return [
        { id: 'g', from: 0, to: gamSol(t), phases: ['γ'] },
        { id: 'g+L', from: gamSol(t), to: liqL(t), phases: ['γ', 'L'] },
        { id: 'L', from: liqL(t), to: liqR(t), phases: ['L'] },
        { id: 'L+c', from: liqR(t), to: FE3C, phases: ['L', 'Fe₃C'] },
      ]
    if (t > 912)
      return [
        { id: 'g', from: 0, to: acm(t), phases: ['γ'] },
        { id: 'g+c', from: acm(t), to: FE3C, phases: ['γ', 'Fe₃C'] },
      ]
    if (t > 727)
      return [
        { id: 'a', from: 0, to: alphaG(t), phases: ['α'] },
        { id: 'a+g', from: alphaG(t), to: a3(t), phases: ['α', 'γ'] },
        { id: 'g', from: a3(t), to: acm(t), phases: ['γ'] },
        { id: 'g+c', from: acm(t), to: FE3C, phases: ['γ', 'Fe₃C'] },
      ]
    return [
      { id: 'a', from: 0, to: alphaSolv(t), phases: ['α'] },
      { id: 'a+c', from: alphaSolv(t), to: FE3C, phases: ['α', 'Fe₃C'] },
    ]
  },
  lines: [
    [[0, 1538], [0.53, 1493], [4.3, 1147], [FE3C, 1227]],
    [[0, 1538], [0.09, 1493]],
    [[0, 1394], [0.09, 1493]],
    [[0, 1394], [0.17, 1493]],
    [[0.17, 1493], [2.14, 1147]],
    [[0.76, 727], [1.2, 870], [1.7, 1010], [2.14, 1147]],
    [[0, 912], [0.4, 790], [0.76, 727]],
    [[0, 912], [0.022, 727], [0.008, 500], [0.002, 400]],
    [[0.09, 1493], [0.53, 1493]],
    [[2.14, 1147], [FE3C, 1147]],
    [[0.022, 727], [FE3C, 727]],
    [[FE3C, 400], [FE3C, 1600]],
  ],
  labels: [
    { x: 3.2, t: 1450, text: 'L' },
    { x: 0.8, t: 1000, text: 'γ' },
    { x: 2.0, t: 1260, text: 'γ + L' },
    { x: 6.62, t: 1153, text: 'L+Fe₃C', anchor: 'end' },
    { x: 4.0, t: 950, text: 'γ + Fe₃C' },
    { x: 3.5, t: 560, text: 'α + Fe₃C' },
  ],
  invariants: [
    { name: 'Peritectic', t: 1493, text: 'δ (0.09 wt% C) + L (0.53 wt% C) → γ (0.17 wt% C) at 1493 °C' },
    { name: 'Eutectic', t: 1147, text: 'L (4.30 wt% C) → γ (2.14 wt% C) + Fe₃C (6.70 wt% C) at 1147 °C (ledeburite)' },
    { name: 'Eutectoid', t: 727, text: 'γ (0.76 wt% C) → α (0.022 wt% C) + Fe₃C (6.70 wt% C) at 727 °C (pearlite)' },
  ],
  chapter: 'fe-c-diagram',
  start: { x: 0.4, t: 780 },
}

export const DIAGRAMS: PhaseDiagram[] = [cuNi, pbSn, feC]

const PHASE_NAMES: Record<string, string> = {
  L: 'liquid',
  α: 'α',
  β: 'β',
  γ: 'austenite (γ)',
  δ: 'δ-ferrite',
  'Fe₃C': 'cementite (Fe₃C)',
}

export function phaseName(d: PhaseDiagram, p: string): string {
  if (d.id === 'fe-c' && p === 'α') return 'ferrite (α)'
  if (d.id === 'cu-ni' && p === 'α') return 'α (Cu–Ni solid solution)'
  return PHASE_NAMES[p] ?? p
}

export interface PhaseState {
  region: Interval
  /** Each phase present, its composition and its weight fraction (0–1). */
  phases: { phase: string; composition: number; fraction: number }[]
}

/** Phases, compositions (tie line) and amounts (lever rule) at overall composition x and temperature t. */
export function phaseAt(d: PhaseDiagram, x: number, t: number): PhaseState {
  const slice = d.slice(t)
  const region = slice.find((s) => x >= s.from && x <= s.to) ?? (x < slice[0].from ? slice[0] : slice[slice.length - 1])
  if (region.phases.length === 1) return { region, phases: [{ phase: region.phases[0], composition: x, fraction: 1 }] }
  const span = region.to - region.from
  const wRight = span > 0 ? (x - region.from) / span : 0
  return {
    region,
    phases: [
      { phase: region.phases[0], composition: region.from, fraction: 1 - wRight },
      { phase: region.phases[1], composition: region.to, fraction: wRight },
    ],
  }
}

/**
 * Room-temperature microstructure of a slowly cooled Fe–C alloy (below 727 °C), with the
 * proeutectoid fraction from the lever rule. Callister section 9.19.
 */
export function steelMicrostructure(c: number): { name: string; detail: string } {
  const pearlite = (from: number, to: number, x: number) => Math.round(((x - from) / (to - from)) * 100)
  if (c <= 0.022) return { name: 'Ferrite', detail: 'Almost pure iron: all ferrite grains.' }
  if (c < 0.76) {
    const p = pearlite(0.022, 0.76, c)
    return { name: 'Hypoeutectoid steel', detail: `Proeutectoid ferrite and pearlite: about ${p}% pearlite, ${100 - p}% proeutectoid ferrite.` }
  }
  if (Math.abs(c - 0.76) < 0.005) return { name: 'Eutectoid steel', detail: 'All pearlite: alternating layers of ferrite and cementite.' }
  if (c <= 2.14) {
    const p = Math.round(((6.7 - c) / (6.7 - 0.76)) * 100)
    return { name: 'Hypereutectoid steel', detail: `Pearlite with proeutectoid cementite on the old austenite grain boundaries: about ${p}% pearlite.` }
  }
  return {
    name: 'White cast iron',
    detail: 'Above 2.14 wt% C the alloy freezes through the eutectic (ledeburite); without silicon to form graphite it cools to pearlite and cementite.',
  }
}
