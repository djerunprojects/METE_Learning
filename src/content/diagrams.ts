import type { DiagramDef, DiagramId } from './types'

// Diagram definitions used by pick_region questions: the regions a question can refer to.
// The drawings live in `src/ui/diagramArt.tsx` (one art entry per diagram, same region ids).
// Regions are shown as letters A, B, C… in this order; names appear after checking.
export const diagrams: Record<DiagramId, DiagramDef> = {
  stress_strain_ductile: {
    id: 'stress_strain_ductile',
    title: 'Engineering stress–strain curve (ductile metal)',
    regions: [
      { id: 'elastic', label: 'Elastic region' },
      { id: 'uniform_plastic', label: 'Uniform plastic deformation (strain hardening)' },
      { id: 'necking', label: 'Necking' },
      { id: 'fracture', label: 'Fracture point' },
    ],
  },
  binary_eutectic: {
    id: 'binary_eutectic',
    title: 'Binary eutectic phase diagram (components A and B)',
    regions: [
      { id: 'liquid', label: 'L (liquid)' },
      { id: 'alpha_l', label: 'α + L' },
      { id: 'beta_l', label: 'β + L' },
      { id: 'alpha', label: 'α (A-rich solid solution)' },
      { id: 'beta', label: 'β (B-rich solid solution)' },
      { id: 'alpha_beta', label: 'α + β' },
    ],
  },
  fe_c_steel: {
    id: 'fe_c_steel',
    title: 'Fe–Fe₃C phase diagram, steel region (schematic; α field widened for visibility)',
    regions: [
      { id: 'gamma', label: 'γ (austenite)' },
      { id: 'alpha_gamma', label: 'α + γ' },
      { id: 'alpha', label: 'α (ferrite)' },
      { id: 'gamma_fe3c', label: 'γ + Fe₃C' },
      { id: 'alpha_fe3c', label: 'α + Fe₃C' },
    ],
  },
  ttt_eutectoid: {
    id: 'ttt_eutectoid',
    title: 'Isothermal transformation (TTT) diagram, eutectoid steel (schematic)',
    regions: [
      { id: 'stable_austenite', label: 'Stable austenite (above 727 °C)' },
      { id: 'unstable_austenite', label: 'Austenite, not yet transformed' },
      { id: 'pearlite', label: 'Pearlite forms' },
      { id: 'bainite', label: 'Bainite forms' },
      { id: 'martensite', label: 'Martensite (below Mₛ)' },
    ],
  },
  aging_curve: {
    id: 'aging_curve',
    title: 'Precipitation hardening: hardness vs aging time at a fixed aging temperature',
    regions: [
      { id: 'underaged', label: 'Underaged' },
      { id: 'peak', label: 'Peak aged' },
      { id: 'overaged', label: 'Overaged' },
    ],
  },
  polymer_modulus: {
    id: 'polymer_modulus',
    title: 'Modulus vs temperature for an amorphous thermoplastic (schematic)',
    regions: [
      { id: 'glassy', label: 'Glassy region' },
      { id: 'transition', label: 'Glass transition (around Tg)' },
      { id: 'rubbery', label: 'Rubbery plateau' },
      { id: 'viscous', label: 'Viscous flow' },
    ],
  },
  ashby_modulus_density: {
    id: 'ashby_modulus_density',
    title: 'Material property chart: Young’s modulus vs density (log–log, simplified)',
    regions: [
      { id: 'foams', label: 'Foams' },
      { id: 'elastomers', label: 'Elastomers' },
      { id: 'polymers', label: 'Polymers' },
      { id: 'woods', label: 'Woods (along the grain)' },
      { id: 'composites', label: 'Composites (CFRP, GFRP)' },
      { id: 'metals', label: 'Metals and alloys' },
      { id: 'ceramics', label: 'Technical ceramics' },
    ],
  },
  unit_cells: {
    id: 'unit_cells',
    title: 'Cubic unit cells (atoms drawn small so all positions are visible)',
    regions: [
      { id: 'sc', label: 'Simple cubic (SC)' },
      { id: 'bcc', label: 'Body-centered cubic (BCC)' },
      { id: 'fcc', label: 'Face-centered cubic (FCC)' },
    ],
  },
  cu_ni: {
    id: 'cu_ni',
    title: 'Cu–Ni phase diagram (isomorphous)',
    regions: [
      { id: 'liquid', label: 'L (liquid)' },
      { id: 'alpha_l', label: 'α + L' },
      { id: 'alpha', label: 'α (solid solution)' },
    ],
  },
  jominy: {
    id: 'jominy',
    title: 'Jominy end-quench curves: plain carbon steel (solid) and alloy steel (dashed)',
    regions: [
      { id: 'quenched_end', label: 'Near the quenched end: martensite (fastest cooling)' },
      { id: 'transition', label: 'Steep drop: martensite mixed with bainite or pearlite' },
      { id: 'far_end', label: 'Far end: pearlite (slowest cooling)' },
    ],
  },
  s_n: {
    id: 's_n',
    title: 'S–N curves: steel (solid, with a fatigue limit) and aluminum alloy (dashed)',
    regions: [
      { id: 'low_cycle', label: 'Low-cycle fatigue (high stress, few cycles)' },
      { id: 'high_cycle', label: 'High-cycle fatigue (failure after many cycles)' },
      { id: 'below_limit', label: 'Below the steel’s fatigue (endurance) limit' },
    ],
  },
  ellingham: {
    id: 'ellingham',
    title: 'Ellingham diagram (schematic): standard Gibbs energy of oxide formation per mol O₂',
    regions: [
      { id: 'noble', label: 'Easily reduced oxides (Cu₂O, NiO): high, near ΔG° = 0' },
      { id: 'middle', label: 'Oxides reduced by carbon or CO at high temperature (FeO, Cr₂O₃)' },
      { id: 'stable', label: 'Very stable oxides (Al₂O₃, CaO): carbon cannot reduce them at practical temperatures' },
      { id: 'crossing', label: 'Where the C → CO line crosses the Fe → FeO line: above this temperature carbon reduces FeO' },
    ],
  },
  pourbaix_fe: {
    id: 'pourbaix_fe',
    title: 'Simplified Pourbaix diagram for iron in water at 25 °C (dashed: water stability limits)',
    regions: [
      { id: 'immunity', label: 'Immunity: metallic Fe is stable' },
      { id: 'corrosion_fe2', label: 'Corrosion: soluble Fe²⁺ ions' },
      { id: 'corrosion_fe3', label: 'Corrosion: soluble Fe³⁺ ions (acidic and oxidizing)' },
      { id: 'passivation', label: 'Passivation: solid iron oxides (Fe₂O₃, Fe₃O₄)' },
    ],
  },
  cct_eutectoid: {
    id: 'cct_eutectoid',
    title: 'CCT diagram for a eutectoid steel, with slow, critical and fast cooling curves',
    regions: [
      { id: 'stable_austenite', label: 'Stable austenite (above 727 °C)' },
      { id: 'pearlite', label: 'Pearlite forms during cooling' },
      { id: 'austenite', label: 'Austenite not yet transformed' },
      { id: 'martensite', label: 'Martensite (below Mₛ)' },
    ],
  },
  creep_curve: {
    id: 'creep_curve',
    title: 'Creep curve: strain against time at constant load and high temperature',
    regions: [
      { id: 'primary', label: 'Primary creep (rate decreasing)' },
      { id: 'secondary', label: 'Secondary (steady-state) creep: minimum, constant rate' },
      { id: 'tertiary', label: 'Tertiary creep (rate increasing: necking, voids)' },
      { id: 'rupture', label: 'Rupture' },
    ],
  },
  goodman: {
    id: 'goodman',
    title: 'Goodman diagram: alternating stress against mean stress (dashed: Gerber parabola; dotted: Soderberg line to the yield strength)',
    regions: [
      { id: 'safe', label: 'Safe region: infinite life predicted' },
      { id: 'failure', label: 'Fatigue failure predicted' },
      { id: 'fatigue_limit', label: 'Fatigue limit (fully reversed loading, zero mean stress)' },
      { id: 'uts', label: 'Tensile strength (static failure, no alternating stress)' },
    ],
  },
  ashby_strength_density: {
    id: 'ashby_strength_density',
    title: 'Ashby chart: strength against density (log scales), with a line of constant σ/ρ',
    regions: [
      { id: 'foams', label: 'Foams' },
      { id: 'elastomers', label: 'Elastomers' },
      { id: 'polymers', label: 'Polymers' },
      { id: 'woods', label: 'Woods (along the grain)' },
      { id: 'composites', label: 'Composites (CFRP, GFRP)' },
      { id: 'metals', label: 'Metals and alloys' },
      { id: 'ceramics', label: 'Technical ceramics (compressive strength)' },
    ],
  },
  al_cu: {
    id: 'al_cu',
    title: 'Aluminum-rich end of the Al–Cu phase diagram (dashed line: Al–4 wt% Cu alloy)',
    regions: [
      { id: 'liquid', label: 'L (liquid)' },
      { id: 'alpha_l', label: 'α + L' },
      { id: 'alpha', label: 'α (aluminum-rich solid solution)' },
      { id: 'alpha_theta', label: 'α + θ (CuAl₂)' },
    ],
  },
  casting_section: {
    id: 'casting_section',
    title: 'Sketch: section through a solidified casting (etched)',
    regions: [
      { id: 'chill', label: 'Chill zone: fine grains at the mold wall' },
      { id: 'columnar', label: 'Columnar grains growing toward the center' },
      { id: 'equiaxed', label: 'Central equiaxed grains' },
      { id: 'shrinkage', label: 'Shrinkage cavity (pipe) where the last liquid froze' },
      { id: 'gas_pores', label: 'Gas porosity: small round pores' },
    ],
  },
  weld_section: {
    id: 'weld_section',
    title: 'Sketch: cross-section of a butt weld between two steel plates (etched)',
    regions: [
      { id: 'base_metal', label: 'Unaffected base metal' },
      { id: 'haz', label: 'Heat-affected zone (HAZ)' },
      { id: 'fusion_zone', label: 'Fusion zone (weld metal)' },
      { id: 'toe_crack', label: 'Crack at the weld toe' },
    ],
  },
  fatigue_surface: {
    id: 'fatigue_surface',
    title: 'Sketch: fatigue fracture surface of a round shaft',
    regions: [
      { id: 'origin', label: 'Fatigue origin (at a surface stress concentration)' },
      { id: 'beach_marks', label: 'Smooth fatigue zone with beach marks' },
      { id: 'final_overload', label: 'Rough final overload (fast fracture) zone' },
    ],
  },
  steel_micrograph: {
    id: 'steel_micrograph',
    title: 'Sketch: micrograph of an etched hypoeutectoid steel',
    regions: [
      { id: 'ferrite', label: 'Ferrite grain (light)' },
      { id: 'pearlite', label: 'Pearlite colony (striped ferrite + cementite)' },
      { id: 'inclusion', label: 'Elongated non-metallic inclusion (manganese sulfide stringer)' },
      { id: 'crack', label: 'Intergranular crack along a grain boundary' },
    ],
  },
  charpy_dbtt: {
    id: 'charpy_dbtt',
    title: 'Charpy impact energy against temperature: BCC steel (solid) and FCC metal (dashed)',
    regions: [
      { id: 'lower_shelf', label: 'Lower shelf: brittle cleavage fracture' },
      { id: 'transition', label: 'Ductile-to-brittle transition region' },
      { id: 'upper_shelf', label: 'Upper shelf: ductile fracture' },
    ],
  },
  evans_diagram: {
    id: 'evans_diagram',
    title: 'Evans diagram: potential against log current density for a metal corroding in acid (schematic)',
    regions: [
      { id: 'anodic', label: 'Anodic branch: metal oxidation M → Mⁿ⁺ + ne⁻' },
      { id: 'cathodic', label: 'Cathodic branch: hydrogen evolution 2H⁺ + 2e⁻ → H₂' },
      { id: 'corrosion_point', label: 'Mixed potential: corrosion potential and corrosion current density' },
    ],
  },
  passivation_curve: {
    id: 'passivation_curve',
    title: 'Anodic polarization curve of an active–passive metal such as stainless steel (schematic)',
    regions: [
      { id: 'active', label: 'Active region: current rises with potential' },
      { id: 'active_passive', label: 'Active–passive transition (critical current density)' },
      { id: 'passive', label: 'Passive region: low, nearly constant current' },
      { id: 'transpassive', label: 'Transpassive region: film breaks down, current rises again' },
    ],
  },
  case_profile: {
    id: 'case_profile',
    title: 'Hardness against depth for a carburized and quenched steel part (dashed: 50 HRC; dotted: effective case depth)',
    regions: [
      { id: 'case', label: 'Hard case' },
      { id: 'transition', label: 'Transition zone' },
      { id: 'core', label: 'Tough core' },
    ],
  },
  weibull_curves: {
    id: 'weibull_curves',
    title: 'Probability of failure against stress for two ceramics with similar median strength (schematic)',
    regions: [
      { id: 'high_m', label: 'Steep curve: high Weibull modulus (little scatter)' },
      { id: 'low_m', label: 'Shallow curve: low Weibull modulus (wide scatter)' },
    ],
  },
  tem_column: {
    id: 'tem_column',
    title: 'Sketch of a transmission electron microscope column, with electron paths (top to bottom)',
    regions: [
      { id: 'gun', label: 'Electron gun' },
      { id: 'condenser', label: 'Condenser lens' },
      { id: 'specimen', label: 'Thin specimen' },
      { id: 'objective', label: 'Objective lens' },
      { id: 'aperture', label: 'Objective aperture' },
      { id: 'projector', label: 'Projector lens' },
      { id: 'screen', label: 'Viewing screen or camera' },
    ],
  },
  ternary_section: {
    id: 'ternary_section',
    title: 'Schematic isothermal section of a ternary system with components X (top), Y (left) and Z (right); dashed: tie lines',
    regions: [
      { id: 'alpha', label: 'α (X-rich solid solution)' },
      { id: 'beta', label: 'β (Y-rich solid solution)' },
      { id: 'gamma', label: 'γ (Z-rich solid solution)' },
      { id: 'alpha_beta', label: 'α + β' },
      { id: 'alpha_gamma', label: 'α + γ' },
      { id: 'beta_gamma', label: 'β + γ' },
      { id: 'three_phase', label: 'α + β + γ (three-phase tie triangle)' },
    ],
  },
  ferro_loop: {
    id: 'ferro_loop',
    title: 'Hysteresis loop of a ferroelectric: polarization against applied electric field (schematic)',
    regions: [
      { id: 'saturation', label: 'Saturation polarization' },
      { id: 'remanent', label: 'Remanent polarization (field removed)' },
      { id: 'coercive', label: 'Coercive field (polarization switched to zero)' },
    ],
  },
  curve_families: {
    id: 'curve_families',
    title: 'Four tensile stress–strain curves, A to D (schematic, same axes)',
    regions: [{ id: 'field', label: 'Whole chart' }],
  },
  xrd_patterns: {
    id: 'xrd_patterns',
    title: 'Two X-ray powder diffraction patterns, A (top) and B (bottom), Cu Kα radiation (schematic peak heights)',
    regions: [{ id: 'field', label: 'Whole chart' }],
  },
  dsc_curve: {
    id: 'dsc_curve',
    title: 'DSC heating curve of a quenched semicrystalline polymer, with features A, B and C (schematic)',
    regions: [{ id: 'field', label: 'Whole chart' }],
  },
  point_defects: {
    id: 'point_defects',
    title: 'Sketch: crystal lattices with defects (left: a square lattice; right: a lattice with an extra half-plane)',
    regions: [
      { id: 'vacancy', label: 'Vacancy (empty lattice site)' },
      { id: 'interstitial', label: 'Interstitial atom (small atom between sites)' },
      { id: 'substitutional', label: 'Substitutional atom (larger atom on a lattice site)' },
      { id: 'dislocation', label: 'Edge dislocation core (end of the extra half-plane)' },
    ],
  },
}

