import type { Question } from '../types'
import { forNode } from './build'

// "Name the test curve" questions on one chart of four schematic tensile curves.
// Sources: Callister & Rethwisch (ch. 6, 12, 15); Dieter, Mechanical Metallurgy.

const mt = forNode('mechanical-testing')
const ss = forNode('stress-strain')
const pv = forNode('viscoelasticity')
const cs = forNode('ceramic-structures')
const xr = forNode('xrd')
const X = 'xrd_patterns'
const pt = forNode('polymer-thermal')
const D = 'dsc_curve'
const dd = forNode('defects-dislocations')
const PD = 'point_defects'
const scx = forNode('solidification-casting')
const wj = forNode('welding-joining')
const fcr = forNode('fatigue-creep')
const phd = forNode('phase-diagrams')
const ABC = ['Feature A', 'Feature B', 'Feature C', 'None of them']

const C = 'curve_families'
const ABCD = ['Curve A', 'Curve B', 'Curve C', 'Curve D']

export const curveQuestions: Question[] = [
  cs.ch('cv-01', 'Which curve belongs to a technical ceramic such as alumina?', C, ABCD, 0,
    'Curve A rises steeply in a straight line and stops with no plastic strain: high stiffness and **brittle fracture**, typical of ceramics.'),
  mt.ch('cv-02', 'Which curve belongs to a ductile metal such as annealed copper?', C, ABCD, 1,
    'Curve B has a steep elastic part, then yielding, **strain hardening** up to a maximum (the tensile strength) and **necking** before fracture.'),
  pv.ch('cv-03', 'Which curve belongs to a semicrystalline thermoplastic such as polyethylene?', C, ABCD, 2,
    'Curve C shows an upper yield point, a drop as a neck forms, a long flat stretch while the neck spreads (**cold drawing**), then stiffening as chains align.'),
  pv.ch('cv-04', 'Which curve belongs to an elastomer such as natural rubber?', C, ABCD, 3,
    'Curve D has a very low modulus and huge recoverable strain. Coiled, crosslinked chains straighten out, and the curve stiffens only near the end.'),
  ss.ch('cv-05', 'Which curve has the highest elastic modulus?', C, ABCD, 0,
    'The modulus is the initial slope. Curve A (the ceramic) is the steepest, because strong ionic and covalent bonds resist stretching.'),
  pv.ch('cv-06', 'Why does curve C stay almost flat over a long range of strain?', C,
    ['The neck spreads along the bar as chains align', 'The material has stopped carrying any load', 'Cracks are growing steadily across the bar', 'The machine grips are slowly slipping'], 0,
    'In cold drawing the neck travels along the gauge length; material inside it has oriented chains and is stronger, so the load stays nearly constant until the whole bar is drawn.'),
  pv.ch('cv-07', 'Why does curve D rise steeply only near its end?', C,
    ['The coiled chains become almost straight', 'The rubber suddenly starts to crystallize fully', 'Crosslinks break and the chains slide apart', 'The rubber cools down while being stretched'], 0,
    'At small strains the chains uncoil easily (entropic elasticity). Once they are nearly straight, further strain must stretch the backbone bonds, so stiffness climbs.'),
  mt.ch('cv-08', 'For curve B, where is the tensile strength?', C,
    ['At the highest point of the curve', 'At the point where the line breaks', 'Where the straight part first ends', 'At the very end of the strain axis'], 0,
    'Tensile strength is the maximum engineering stress, the top of the curve. After it, necking concentrates the strain and the engineering stress falls.'),
  xr.ch('cv-09', 'Pattern A comes from a cubic metal. Which crystal structure does it show?', X,
    ['Body-centred cubic (BCC)', 'Face-centred cubic (FCC)', 'Simple cubic', 'Hexagonal close-packed'], 0,
    'BCC reflects only planes with h + k + l even: 110, 200, 211, 220… with fairly even spacing in sin²θ. Pattern A has that sequence, starting with a strong 110 peak.'),
  xr.ch('cv-10', 'Pattern B comes from a cubic metal. Which crystal structure does it show?', X,
    ['Face-centred cubic (FCC)', 'Body-centred cubic (BCC)', 'Simple cubic', 'Diamond cubic'], 0,
    'FCC reflects only planes whose h, k, l are all odd or all even: 111, 200, 220, 311, 222. The close pair 111 and 200 at low angle, then a gap, is its fingerprint.'),
  xr.ch('cv-11', 'Why is there no 100 peak in either pattern?', X,
    ['Waves from the other atoms in the cell cancel it', 'The 100 planes are too far apart to diffract', 'The X-rays are absorbed before reaching them', 'The 100 peak lies above 2θ = 100° here'], 0,
    'In BCC and FCC, extra atoms sit halfway between the 100 planes and scatter exactly out of phase, so the structure factor is zero and the peak is **systematically absent**.'),
  xr.ch('cv-12', 'If the lattice parameter of the metal in pattern A were larger, how would its peaks move?', X,
    ['To lower 2θ angles', 'To higher 2θ angles', 'They would not move at all', 'They would become taller only'], 0,
    "Larger a means larger plane spacings d. By **Bragg's law** (λ = 2d sin θ), a larger d needs a smaller θ, so every peak shifts to lower angle."),
  pt.ch('cv-13', 'Which feature is the glass transition (Tg)?', D, ABC, 0,
    'At **Tg** the amorphous regions go from glassy to rubbery and the heat capacity rises, so DSC shows a **step** in the baseline, not a peak: feature A.'),
  pt.ch('cv-14', 'Which feature is melting of the crystals?', D, ABC, 2,
    'Melting absorbs latent heat, so it is an **endothermic peak** (downward here): feature C, at Tm.'),
  pt.ch('cv-15', 'Why does this quenched polymer show the upward peak B on heating?', D,
    ['Chains that could not crystallize on quenching do so now', 'The crystals melt and absorb heat at this point', 'The sample loses its absorbed water as steam', 'Crosslinks form and permanently cure the resin'], 0,
    'Quenching froze the chains in a mostly amorphous state. Above Tg they are mobile enough to crystallize (**cold crystallization**), which releases heat: an exothermic peak.'),
  pt.ch('cv-16', 'If this polymer were cooled slowly instead of quenched, what would change on this curve?', D,
    ['Peak B would shrink or vanish', 'Peak C would disappear completely', 'Step A would become a sharp peak', 'Nothing would change at all'], 0,
    'Slow cooling lets the polymer crystallize during cooling, so little amorphous material is left to cold-crystallize on reheating: **peak B shrinks**. Melting (C) remains.'),
  dd.pr('cv-17', 'Tap the vacancy.', PD, 'vacancy',
    'A **vacancy** is a lattice site with its atom missing. Vacancies are always present above 0 K and let atoms diffuse by hopping into them.'),
  dd.pr('cv-18', 'Tap the interstitial atom.', PD, 'interstitial',
    'An **interstitial** atom sits in the gap between regular sites. Small atoms such as C, N and H in iron take these positions.'),
  dd.pr('cv-19', 'Tap the substitutional impurity atom.', PD, 'substitutional',
    'A **substitutional** atom replaces a host atom on a regular site. A size mismatch strains the lattice around it, which is the basis of solid-solution strengthening.'),
  dd.pr('cv-20', 'Tap the core of the edge dislocation.', PD, 'dislocation',
    'Above the core the crystal has one more column of atoms than below it: an **extra half-plane** that ends inside the crystal. Its edge is the dislocation line.'),
  dd.mc('cv-21', 'Which of these defects is a line defect?', ['Edge dislocation', 'Vacancy', 'Interstitial atom', 'Substitutional atom'], 0,
    'Point defects (vacancies, interstitials, substitutional atoms) affect one site. A **dislocation** runs along a line through the crystal.'),
  dd.lb('cv-22', 'Label the diagram: match each lettered region to its defect.', PD,
    ['Vacancy', 'Interstitial atom', 'Substitutional atom', 'Edge dislocation'],
    'A is an empty site (vacancy), B a small atom between sites (interstitial), C a larger atom on a site (substitutional), and D the end of an extra half-plane (edge dislocation).'),
  scx.lb('cv-23', 'Label the cast ingot: match each lettered region to its name.', 'casting_section',
    ['Chill zone', 'Columnar grains', 'Equiaxed grains', 'Shrinkage pipe', 'Gas pores'],
    'Fine **chill** grains form at the cold mould wall, **columnar** grains grow inward along the heat flow, **equiaxed** grains fill the centre, the last liquid leaves a **shrinkage pipe** at the top, and dissolved gas leaves round **pores**.'),
  wj.lb('cv-24', 'Label the weld cross-section: match each lettered region to its name.', 'weld_section',
    ['Base metal', 'Heat-affected zone', 'Fusion zone', 'Toe crack'],
    'The **fusion zone** melted and froze; the **heat-affected zone** around it was heated enough to change its microstructure without melting; beyond it is unaffected **base metal**. Cracks often start at the weld **toe**, where stress concentrates.'),
  fcr.lb('cv-25', 'Label the fatigue fracture surface: match each lettered region to its name.', 'fatigue_surface',
    ['Fatigue origin', 'Beach-mark zone', 'Final overload zone'],
    'The crack starts at the **origin**, grows slowly leaving smooth **beach marks** that ring the origin, and the remaining section finally breaks fast in a rough **overload** zone.'),
  phd.lb('cv-26', 'Label the eutectic phase diagram: match each lettered field to its phases.', 'binary_eutectic',
    ['L', 'α + L', 'β + L', 'α', 'β', 'α + β'],
    'Liquid lies above the liquidus; α + L and β + L sit between liquidus and solidus on each side; single-phase α and β are at the edges; α + β fills the region below the eutectic line.'),
]
