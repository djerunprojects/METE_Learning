// Ellingham diagram: standard Gibbs energy of oxide formation per mole of O₂, ΔG° = ΔH° − TΔS°.
// Lines are built from standard enthalpies of formation and entropies at 298 K (NIST-JANAF / CRC values, as tabulated
// in Gaskell, Introduction to the Thermodynamics of Materials), assuming ΔH° and ΔS° stay constant. Melting and
// boiling of the metals (kinks in real diagrams, e.g. Zn above 907 °C, Mg above 1090 °C) are ignored, so the lines are
// approximate at high temperature.

export const R = 8.314

/** Standard entropies, J/(mol·K), at 298 K. */
const S = {
  O2: 205.1,
  Ag: 42.6, Cu: 33.15, Ni: 29.9, Fe: 27.3, Zn: 41.6, Cr: 23.8, Mn: 32.0, Si: 18.8, Ti: 30.7, Al: 28.3, Mg: 32.7, Ca: 41.6,
  C: 5.74, H2: 130.7, CO: 197.7,
}

export interface OxideLine {
  id: string
  /** Reaction per mole O₂, e.g. "2Ni + O₂ → 2NiO". */
  reaction: string
  /** Short name for menus. */
  name: string
  /** What is oxidized (the reducing agent when read the other way). */
  reducer: string
  /** ΔH°, J per mol O₂. */
  dH: number
  /** ΔS°, J/K per mol O₂. */
  dS: number
}

/**
 * Builds a line from the oxide's ΔHf° (kJ/mol) and S° and the reactant entropies.
 * `n` moles of oxide per mole O₂; `m` moles of the element per mole O₂.
 */
function line(id: string, name: string, reducer: string, reaction: string, n: number, dHf: number, sOxide: number, m: number, sElement: number): OxideLine {
  return { id, name, reducer, reaction, dH: n * dHf * 1000, dS: n * sOxide - m * sElement - S.O2 }
}

export const OXIDES: OxideLine[] = [
  line('ag2o', 'Ag₂O', 'Silver', '4Ag + O₂ → 2Ag₂O', 2, -31.1, 121.3, 4, S.Ag),
  line('cu2o', 'Cu₂O', 'Copper', '4Cu + O₂ → 2Cu₂O', 2, -168.6, 93.1, 4, S.Cu),
  line('nio', 'NiO', 'Nickel', '2Ni + O₂ → 2NiO', 2, -239.7, 38.0, 2, S.Ni),
  line('feo', 'FeO', 'Iron', '2Fe + O₂ → 2FeO', 2, -272.0, 60.75, 2, S.Fe),
  line('zno', 'ZnO', 'Zinc', '2Zn + O₂ → 2ZnO', 2, -350.5, 43.7, 2, S.Zn),
  line('cr2o3', 'Cr₂O₃', 'Chromium', '4/3Cr + O₂ → 2/3Cr₂O₃', 2 / 3, -1139.7, 81.2, 4 / 3, S.Cr),
  line('mno', 'MnO', 'Manganese', '2Mn + O₂ → 2MnO', 2, -385.2, 59.7, 2, S.Mn),
  line('sio2', 'SiO₂', 'Silicon', 'Si + O₂ → SiO₂', 1, -910.7, 41.5, 1, S.Si),
  line('tio2', 'TiO₂', 'Titanium', 'Ti + O₂ → TiO₂', 1, -944.0, 50.6, 1, S.Ti),
  line('al2o3', 'Al₂O₃', 'Aluminum', '4/3Al + O₂ → 2/3Al₂O₃', 2 / 3, -1675.7, 50.9, 4 / 3, S.Al),
  line('mgo', 'MgO', 'Magnesium', '2Mg + O₂ → 2MgO', 2, -601.6, 26.9, 2, S.Mg),
  line('cao', 'CaO', 'Calcium', '2Ca + O₂ → 2CaO', 2, -634.9, 38.1, 2, S.Ca),
]

/** Reactions of the common reducing agents (gases and carbon). */
export const GAS_LINES: OxideLine[] = [
  line('co', 'C → CO', 'Carbon (to CO)', '2C + O₂ → 2CO', 2, -110.5, S.CO, 2, S.C),
  line('co2', 'C → CO₂', 'Carbon (to CO₂)', 'C + O₂ → CO₂', 1, -393.5, 213.8, 1, S.C),
  { id: 'co-co2', name: 'CO → CO₂', reducer: 'Carbon monoxide', reaction: '2CO + O₂ → 2CO₂', dH: 2 * (-393.5 + 110.5) * 1000, dS: 2 * (213.8 - S.CO) - S.O2 },
  line('h2o', 'H₂ → H₂O', 'Hydrogen', '2H₂ + O₂ → 2H₂O(g)', 2, -241.8, 188.8, 2, S.H2),
]

export const ALL_LINES = [...OXIDES, ...GAS_LINES]
export const lineById = new Map(ALL_LINES.map((l) => [l.id, l]))

const K = (c: number) => c + 273.15

/** ΔG° in kJ per mol O₂ at a temperature in °C. */
export function deltaG(l: OxideLine, tempC: number): number {
  return (l.dH - K(tempC) * l.dS) / 1000
}

/** Temperature (°C) where ΔG° = 0 (the oxide decomposes above it), or null if outside a sensible range. */
export function decompositionTemp(l: OxideLine): number | null {
  if (l.dS >= 0) return null
  const t = l.dH / l.dS - 273.15
  return t > -273 && t < 5000 ? t : null
}

/** log₁₀ of the equilibrium oxygen pressure (atm) over metal and oxide at a temperature in °C. */
export function log10PO2(l: OxideLine, tempC: number): number {
  return (deltaG(l, tempC) * 1000) / (R * K(tempC) * Math.LN10)
}

export type Reduction =
  | { kind: 'always' }
  | { kind: 'never' }
  /** Works above / below this temperature (°C). */
  | { kind: 'above' | 'below'; temp: number }

/**
 * Can `reducer` reduce the oxide of `metal` between tMin and tMax °C? It can where the reducer's line lies below the
 * metal's line (its oxide is more stable), i.e. ΔG°(reducer) < ΔG°(metal).
 */
export function reduction(metal: OxideLine, reducer: OxideLine, tMin = 0, tMax = 2000): Reduction {
  // Difference d(T) = ΔG°(reducer) − ΔG°(metal) is linear in T.
  const dH = reducer.dH - metal.dH
  const dS = reducer.dS - metal.dS
  const d = (tc: number) => dH - K(tc) * dS
  const a = d(tMin) < 0
  const b = d(tMax) < 0
  if (a && b) return { kind: 'always' }
  if (!a && !b) return { kind: 'never' }
  const cross = dH / dS - 273.15
  return { kind: b ? 'above' : 'below', temp: cross }
}
