import type { Question } from '../types'
import { forNode } from './build'

// "Name the test curve" questions on one chart of four schematic tensile curves.
// Sources: Callister & Rethwisch (ch. 6, 12, 15); Dieter, Mechanical Metallurgy.

const mt = forNode('mechanical-testing')
const ss = forNode('stress-strain')
const pv = forNode('viscoelasticity')
const cs = forNode('ceramic-structures')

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
]
