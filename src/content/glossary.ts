// Acronym glossary. Any of these appearing in content text (also as a plural,
// e.g. "MMCs") is shown with a tooltip giving its full name.
// The content tests fail if an all-caps acronym in the content is missing here.
export const glossary: Record<string, string> = {
  // Crystal structure
  SC: 'Simple Cubic',
  BCC: 'Body-Centered Cubic',
  FCC: 'Face-Centered Cubic',
  HCP: 'Hexagonal Close-Packed',
  APF: 'Atomic Packing Factor',
  CN: 'Coordination Number',
  BCT: 'Body-Centered Tetragonal',

  // Characterization
  SEM: 'Scanning Electron Microscope',
  TEM: 'Transmission Electron Microscope',
  XRD: 'X-Ray Diffraction',
  EDS: 'Energy-Dispersive X-ray Spectroscopy',
  DSC: 'Differential Scanning Calorimetry',
  SE: 'Secondary Electrons',
  BSE: 'Backscattered Electrons',
  EBSD: 'Electron Backscatter Diffraction',
  NA: 'Numerical Aperture',
  AFM: 'Atomic Force Microscopy',
  ELI: 'Extra-Low Interstitial (a purer grade of titanium alloy)',
  CMSX: 'Cannon-Muskegon Single Crystal (a family of superalloy trade names)',
  ASTM: 'ASTM International (standards organization; formerly American Society for Testing and Materials)',

  // Properties and failure
  UTS: 'Ultimate Tensile Strength',
  DBTT: 'Ductile-to-Brittle Transition Temperature',
  SCC: 'Stress Corrosion Cracking',
  NDT: 'Non-Destructive Testing',
  LCA: 'Life Cycle Assessment',

  // Kinetics and heat treatment
  TTT: 'Time–Temperature–Transformation',
  JMAK: 'Johnson–Mehl–Avrami–Kolmogorov (transformation kinetics)',
  WLF: 'Williams–Landel–Ferry (equation for polymer relaxation vs temperature)',
  GP: 'Guinier–Preston (zones: early solute clusters in aging)',
  PFZ: 'Precipitate-Free Zone',
  PH: 'Precipitation-Hardening (as in 17-4 PH stainless steel)',
  CCT: 'Continuous Cooling Transformation',

  // Processing
  HAZ: 'Heat-Affected Zone',
  BOF: 'Basic Oxygen Furnace',
  EAF: 'Electric Arc Furnace',
  DRI: 'Direct Reduced Iron',
  TIG: 'Tungsten Inert Gas (gas tungsten arc) welding',
  MIG: 'Metal Inert Gas (gas metal arc) welding',
  HIP: 'Hot Isostatic Pressing',
  LPBF: 'Laser Powder Bed Fusion',
  AM: 'Additive Manufacturing',
  CVD: 'Chemical Vapor Deposition',
  PVD: 'Physical Vapor Deposition',

  // Composites
  CFRP: 'Carbon-Fiber Reinforced Polymer',
  GFRP: 'Glass-Fiber Reinforced Polymer',
  MMC: 'Metal Matrix Composite',
  CMC: 'Ceramic Matrix Composite',

  // Polymers and biomaterials
  PE: 'Polyethylene',
  HDPE: 'High-Density Polyethylene',
  UHMWPE: 'Ultra-High-Molecular-Weight Polyethylene',
  PCL: 'Polycaprolactone',
  PLGA: 'Poly(lactic-co-glycolic acid)',
  ECM: 'Extracellular Matrix',
  RGD: 'Arginine–Glycine–Aspartic acid (cell-binding peptide)',
  LDPE: 'Low-Density Polyethylene',
  PP: 'Polypropylene',
  PVC: 'Polyvinyl Chloride',
  PET: 'Polyethylene Terephthalate',
  PMMA: 'Poly(methyl methacrylate)',
  PTFE: 'Polytetrafluoroethylene (Teflon)',
  UV: 'Ultraviolet',
  RTM: 'Resin Transfer Molding',
  PEEK: 'Polyether Ether Ketone',
  PLA: 'Polylactic Acid',
  PGA: 'Polyglycolic Acid',
  HA: 'Hydroxyapatite',
  ABS: 'Acrylonitrile Butadiene Styrene',
  PEG: 'Polyethylene Glycol',
  PZT: 'Lead Zirconate Titanate',

  // Aerospace and energy
  TBC: 'Thermal Barrier Coating',
  EBC: 'Environmental Barrier Coating',
  YSZ: 'Yttria-Stabilized Zirconia',
  TGO: 'Thermally Grown Oxide',
  CMAS: 'Calcium–Magnesium–Alumino-Silicate (molten sand and ash deposits)',
  RCC: 'Reinforced Carbon–Carbon',
  PICA: 'Phenolic-Impregnated Carbon Ablator',
  TPS: 'Thermal Protection System',
  PEM: 'Proton-Exchange Membrane',
  ODS: 'Oxide-Dispersion-Strengthened',
  LFP: 'Lithium Iron Phosphate (LiFePO₄)',
  NMC: 'Lithium Nickel Manganese Cobalt Oxide',
  SEI: 'Solid Electrolyte Interphase',
  SOFC: 'Solid Oxide Fuel Cell',
  PEMFC: 'Proton-Exchange Membrane Fuel Cell',
  PV: 'Photovoltaic',
  CIGS: 'Copper Indium Gallium Selenide (a thin-film solar cell absorber)',
  LED: 'Light-Emitting Diode',
  MOSFET: 'Metal–Oxide–Semiconductor Field-Effect Transistor',
  DC: 'Direct Current',
  AC: 'Alternating Current',
  MRI: 'Magnetic Resonance Imaging',
  SHE: 'Standard Hydrogen Electrode',

  // Nanomaterials and computational materials
  CNT: 'Carbon Nanotube',
  DFT: 'Density Functional Theory',
  MD: 'Molecular Dynamics',
  FEM: 'Finite Element Method',
  ICME: 'Integrated Computational Materials Engineering',
  CALPHAD: 'Calculation of Phase Diagrams',

  // Steels
  HSLA: 'High-Strength Low-Alloy (steel)',
  TWIP: 'Twinning-Induced Plasticity',
  TRIP: 'Transformation-Induced Plasticity',

  // Polymers and testing
  PEX: 'Crosslinked Polyethylene',
  PAN: 'Polyacrylonitrile (carbon fiber precursor)',
  TGA: 'Thermogravimetric Analysis',
  DMA: 'Dynamic Mechanical Analysis',
  TMA: 'Thermomechanical Analysis',
  CT: 'Computed Tomography',

  // Spectroscopy
  XRF: 'X-ray Fluorescence',
  XPS: 'X-ray Photoelectron Spectroscopy',
  WDS: 'Wavelength-Dispersive X-ray Spectroscopy',
  OES: 'Optical Emission Spectroscopy',
  SI: 'International System of Units',
  ZAF: 'Atomic number (Z), Absorption and Fluorescence correction in X-ray microanalysis',
  CNC: 'Computer Numerical Control (machining)',
  ADI: 'Austempered Ductile Iron',
  CGI: 'Compacted Graphite Iron',
  SAE: 'SAE International (formerly the Society of Automotive Engineers)',
  AISI: 'American Iron and Steel Institute (steel numbering system)',
  HSS: 'High-Speed Steel',
  CE: 'Carbon Equivalent',
  PREN: 'Pitting Resistance Equivalent Number',
  AHSS: 'Advanced High-Strength Steel',
  LPR: 'Linear Polarization Resistance',
  EIS: 'Electrochemical Impedance Spectroscopy',
  SCE: 'Saturated Calomel Electrode',
  MOR: 'Modulus of Rupture',
  SAED: 'Selected-Area Electron Diffraction',
  STEM: 'Scanning Transmission Electron Microscopy',
  HRTEM: 'High-Resolution Transmission Electron Microscopy',
  EELS: 'Electron Energy-Loss Spectroscopy',
  FIB: 'Focused Ion Beam',
  HAADF: 'High-Angle Annular Dark-Field (imaging)',
  SBS: 'Styrene–Butadiene–Styrene (block copolymer rubber)',
  KNN: 'Potassium Sodium Niobate ((K,Na)NbO₃, a lead-free piezoceramic)',
  BNT: 'Bismuth Sodium Titanate (a lead-free piezoceramic)',
  PDI: 'Polydispersity Index',
  PVDF: 'Polyvinylidene Fluoride',
  MLCC: 'Multilayer Ceramic Capacitor',
  HRC: 'Hardness Rockwell C (Rockwell hardness, C scale)',
}

export interface TextSegment {
  text: string
  /** The glossary key, when this segment is an acronym. */
  acronym?: string
}

const keys = Object.keys(glossary).sort((a, b) => b.length - a.length)
const acronymRe = new RegExp(`(?<![A-Za-z0-9])(${keys.join('|')})(s?)(?![A-Za-z0-9])`, 'g')

/** Splits text into plain segments and acronym segments. */
export function splitAcronyms(text: string): TextSegment[] {
  const out: TextSegment[] = []
  let last = 0
  for (const m of text.matchAll(acronymRe)) {
    if (m.index > last) out.push({ text: text.slice(last, m.index) })
    out.push({ text: m[0], acronym: m[1] })
    last = m.index + m[0].length
  }
  if (last < text.length) out.push({ text: text.slice(last) })
  return out
}

/** All-caps words that are chemical formulas or units, not acronyms (no tooltip, not checked). */
export const NON_ACRONYMS = new Set(['CO', 'WC', 'NO', 'HF', 'BN', 'OH', 'MJ'])

/**
 * Finds every all-caps token (2+ letters, optional plural "s") that should be in the glossary.
 * Used by the content tests. Chemical formulas are skipped: tokens followed by a subscript
 * number (SO₂, CO₂) and the ones listed in NON_ACRONYMS.
 */
export function findCapsTokens(text: string): string[] {
  return [...text.matchAll(/(?<![A-Za-z0-9])([A-Z]{2,})s?(?![A-Za-z0-9₀-₉])/g)]
    .map((m) => m[1])
    .filter((t) => !NON_ACRONYMS.has(t))
}
