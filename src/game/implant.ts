// Bone and implant stiffness: typical Young's moduli and a simple load-sharing picture for stress shielding.
// Values are typical room-temperature figures from Ratner et al., Biomaterials Science (3rd ed.); Niinomi,
// Acta Biomaterialia 2008 (titanium alloys); Callister & Rethwisch (metals, ceramics, polymers).

export interface StiffnessEntry {
  id: string
  name: string
  /** Typical Young's modulus, GPa. */
  e: number
  group: 'bone' | 'metal' | 'ceramic' | 'polymer'
}

export const BONES: StiffnessEntry[] = [
  { id: 'cortical', name: 'Cortical bone', e: 18, group: 'bone' },
  { id: 'cancellous', name: 'Cancellous (spongy) bone', e: 1, group: 'bone' },
]

export const IMPLANTS: StiffnessEntry[] = [
  { id: 'cocrmo', name: 'CoCrMo alloy', e: 230, group: 'metal' },
  { id: '316l', name: '316L stainless steel', e: 193, group: 'metal' },
  { id: 'tantalum', name: 'Tantalum', e: 186, group: 'metal' },
  { id: 'ti64', name: 'Ti-6Al-4V', e: 110, group: 'metal' },
  { id: 'cp-ti', name: 'Commercially pure titanium', e: 105, group: 'metal' },
  { id: 'nitinol', name: 'Nitinol (austenite)', e: 75, group: 'metal' },
  { id: 'beta-ti', name: 'β titanium (Ti-Nb-Zr-Ta)', e: 60, group: 'metal' },
  { id: 'mg', name: 'Magnesium alloy (WE43)', e: 44, group: 'metal' },
  { id: 'porous-ta', name: 'Porous tantalum (~80% porous)', e: 3, group: 'metal' },
  { id: 'alumina', name: 'Alumina', e: 380, group: 'ceramic' },
  { id: 'zirconia', name: 'Zirconia (Y-TZP)', e: 210, group: 'ceramic' },
  { id: 'ha', name: 'Hydroxyapatite (dense)', e: 100, group: 'ceramic' },
  { id: 'cf-peek', name: 'Carbon-fibre PEEK', e: 18, group: 'polymer' },
  { id: 'peek', name: 'PEEK', e: 3.6, group: 'polymer' },
  { id: 'pmma', name: 'PMMA bone cement', e: 2.5, group: 'polymer' },
  { id: 'uhmwpe', name: 'UHMWPE', e: 0.9, group: 'polymer' },
]

/** Share of the load an implant carries when bonded side by side with bone of the same cross-section (same strain). */
export function implantLoadShare(implantE: number, boneE: number): number {
  return implantE / (implantE + boneE)
}

export type ShieldingRisk = 'low' | 'moderate' | 'high'

/** Stress shielding risk from the stiffness ratio: high when the implant is much stiffer than the bone around it. */
export function shieldingRisk(implantE: number, boneE: number): ShieldingRisk {
  const r = implantE / boneE
  return r <= 2 ? 'low' : r <= 5 ? 'moderate' : 'high'
}
