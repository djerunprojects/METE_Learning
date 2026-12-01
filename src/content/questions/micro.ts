import type { Question } from '../types'
import { forNode } from './build'

// "Which microstructure is this?" questions on real micrographs (DoITPoMS Micrograph Library, University of
// Cambridge, CC BY-NC-SA 4.0; credits in `photos.ts`). Sources for the explanations: Callister & Rethwisch
// (ch. 10–11); Krauss, Steels: Processing, Structure, and Performance; Bhadeshia, Bainite in Steels.

const ht = forNode('heat-treatment-steels')
const tt = forNode('ttt-cct')
const mt = forNode('martensitic-transformations')
const fg = forNode('fractography')
const fl = forNode('fracture-toughness')
const FRACTURE = ['Ductile dimples', 'Cleavage facets', 'Intergranular', 'Fatigue striations']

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
  fg.im('mi-07', 'This notched bar broke suddenly on impact. Which fracture type does its surface show?', 'cleavage_doitpoms_75', FRACTURE, 1,
    'Flat, shiny facets with straight steps, crossing whole grains, are **cleavage**: the crack split the crystals along low-index planes with little plastic work.'),
  fg.im('mi-08', 'Which fracture type does this steel impact specimen show?', 'intergranular_doitpoms_146', FRACTURE, 2,
    'The surface is made of rounded, many-sided grain faces, like a pile of stones: the crack ran **along the grain boundaries**, a sign of weakened boundaries (for example temper embrittlement or segregated impurities).'),
  fg.im('mi-09', 'Which fracture type does this copper bar show?', 'dimples_doitpoms_142', FRACTURE, 0,
    'Cup-shaped hollows all over the surface are **dimples**: voids opened at particles, grew and joined up (microvoid coalescence), the mark of ductile fracture.'),
  fl.im('mi-10', 'How much energy did this fracture absorb, compared with a cleavage fracture of a similar part?', 'dimples_doitpoms_142',
    ['Much more: voids grew by plastic flow', 'Much less: the crack ran straight through', 'About the same: only the path differs', 'None: dimples form after the fracture'], 0,
    'Every dimple is a void that grew by plastic deformation, so ductile fracture absorbs far more energy than cleavage, which splits crystals with little plastic work.'),
  fl.im('mi-11', 'A steel part shows this surface after breaking in service. What is a likely cause to check?', 'intergranular_doitpoms_146',
    ['Grain boundaries weakened by segregation', 'Too much plastic stretching before failure', 'The load was applied far too slowly', 'The part was made far too tough'], 0,
    'Intergranular fracture in steel points to weak boundaries: temper embrittlement (P, Sb, Sn segregation), hydrogen embrittlement, or grain-boundary films or precipitates.'),
]
