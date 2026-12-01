import type { Question } from '../types'
import { forNode } from './build'

// "Which microstructure is this?" questions on real micrographs (DoITPoMS Micrograph Library, University of
// Cambridge, CC BY-NC-SA 4.0; credits in `photos.ts`). Sources for the explanations: Callister & Rethwisch
// (ch. 10–11); Krauss, Steels: Processing, Structure, and Performance; Bhadeshia, Bainite in Steels.

const ht = forNode('heat-treatment-steels')
const tt = forNode('ttt-cct')
const mt = forNode('martensitic-transformations')

const NAMES = ['Pearlite', 'Spheroidite', 'Martensite', 'Bainite']

export const microQuestions: Question[] = [
  tt.im('mi-01', 'This eutectoid (0.8 wt% C) steel was cooled slowly from austenite. Which microstructure is it?', 'pearlite_doitpoms_14', NAMES, 0,
    'The colonies of fine, wavy parallel stripes are **pearlite**: alternating ferrite and cementite lamellae that grow together by carbon diffusion during slow cooling.'),
  mt.im('mi-02', 'This iron alloy was quenched rapidly from austenite. Which microstructure is it?', 'martensite_doitpoms_45', NAMES, 2,
    'The dark lens- and needle-shaped plates at set angles to each other are **martensite** plates, formed by a diffusionless shear transformation during the quench.'),
  tt.im('mi-03', 'This high-carbon steel was held at 250 °C for a long time. Which microstructure is it (electron microscope image)?', 'bainite_doitpoms_135', NAMES, 3,
    'Parallel laths of ferrite separated by thin films of a second phase, formed by holding between the pearlite and martensite ranges, are **bainite** (here bainitic ferrite with retained austenite films).'),
  tt.im('mi-04', 'What would make the stripes in this structure finer?', 'pearlite_doitpoms_14',
    ['Transforming at a lower temperature', 'Cooling much more slowly in the furnace', 'Holding longer just below the eutectoid', 'Adding less carbon to the steel'], 0,
    'At lower transformation temperatures carbon can only diffuse short distances, so **fine pearlite** with thinner lamellae forms; it is harder than coarse pearlite.'),
  mt.im('mi-05', 'What is usually done next to a steel part with this as-quenched structure?', 'martensite_doitpoms_45',
    ['Temper it to regain some toughness', 'Anneal it to make it harder', 'Quench it again to toughen it', 'Nothing: it is already tough'], 0,
    'As-quenched martensite is hard but brittle. **Tempering** lets carbon form fine carbides, trading some hardness for much better toughness.'),
  ht.im('mi-06', 'How does the hardness of this kind of structure usually compare with pearlite and martensite in the same steel?', 'bainite_doitpoms_135',
    ['Between pearlite and martensite', 'Softer than coarse pearlite', 'Harder than fresh martensite', 'Equal to spheroidite'], 0,
    'Bainite has much finer features than pearlite but is not as supersaturated with carbon as martensite, so its hardness lies between them, usually with good toughness.'),
]
