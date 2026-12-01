import type { Question } from '../types'
import { forNode } from './build'

// "Which microstructure is this?" questions on drawn micrographs of steels.
// Sources: Callister & Rethwisch (ch. 10–11); Krauss, Steels: Processing, Structure, and Performance;
// Porter & Easterling, Phase Transformations in Metals and Alloys.

const ht = forNode('heat-treatment-steels')
const tt = forNode('ttt-cct')
const mt = forNode('martensitic-transformations')

const NAMES = ['Pearlite', 'Spheroidite', 'Martensite', 'Bainite']

export const microQuestions: Question[] = [
  tt.ch('mi-01', 'This sketch shows a slowly cooled eutectoid steel. Which microstructure is it?', 'micro_pearlite', NAMES, 0,
    'Colonies of thin, parallel stripes, each colony at its own angle, are **pearlite**: alternating ferrite and cementite lamellae formed by diffusion during slow cooling.'),
  ht.ch('mi-02', 'This steel was held just below the eutectoid temperature for many hours. Which microstructure is it?', 'micro_spheroidite', NAMES, 1,
    'Small round carbide particles in a ferrite matrix are **spheroidite**. Long heating below the eutectoid lets cementite ball up to lower its interface energy, giving the softest, most ductile steel.'),
  mt.ch('mi-03', 'This steel was quenched in water from the austenite field. Which microstructure is it?', 'micro_martensite', NAMES, 2,
    'Needle- or lens-shaped plates crossing at set angles inside the old austenite grains are **martensite**, formed by a diffusionless shear transformation during the fast quench.'),
  tt.ch('mi-04', 'This steel was held isothermally at about 350 °C. Which microstructure is it?', 'micro_bainite', NAMES, 3,
    'Feathery sheaves of ferrite plates with fine carbides between them, growing from the grain boundaries, are **bainite**, which forms between the pearlite and martensite temperature ranges.'),
  ht.ch('mi-05', 'Which property is this microstructure best known for?', 'micro_spheroidite',
    ['Highest ductility and machinability', 'Highest hardness of any steel', 'Best wear resistance as quenched', 'Lowest toughness of all steels'], 0,
    'Spheroidite has the least ferrite–cementite boundary area to block dislocations, so it is the softest and most ductile steel structure, which helps machining and cold forming.'),
  mt.ch('mi-06', 'What is usually done next to a part with this microstructure?', 'micro_martensite',
    ['Temper it to regain some toughness', 'Anneal it to make it harder', 'Quench it again to make it tougher', 'Nothing: it is already very tough'], 0,
    'As-quenched martensite is very hard but brittle. **Tempering** lets carbon form fine carbides, trading a little hardness for much better toughness.'),
  tt.ch('mi-07', 'Compared with this structure formed at a higher temperature, what changes if it forms at a lower temperature?', 'micro_pearlite',
    ['The lamellae get finer and the steel harder', 'The lamellae get coarser and the steel softer', 'The stripes turn into round particles', 'Nothing: lamellar spacing is fixed'], 0,
    'At lower transformation temperatures carbon diffuses shorter distances, so **fine pearlite** forms with thinner lamellae, which is harder and stronger than coarse pearlite.'),
  tt.ch('mi-08', 'How does the hardness of this structure compare with pearlite and martensite in the same steel?', 'micro_bainite',
    ['Between pearlite and martensite', 'Softer than coarse pearlite', 'Harder than as-quenched martensite', 'The same as spheroidite'], 0,
    'Bainite has finer carbides than pearlite but is not supersaturated like martensite, so its hardness falls between them, usually with good toughness.'),
]
