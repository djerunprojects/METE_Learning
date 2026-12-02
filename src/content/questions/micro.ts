import type { Question } from '../types'
import { forNode } from './build'

// "Which microstructure is this?" questions on real micrographs (DoITPoMS Micrograph Library, University of
// Cambridge, CC BY-NC-SA 4.0) the UCM Metallographic Atlas (CC BY-NC-SA 4.0), NASA Kennedy Space Center and the NTSB (public domain); credits in `photos.ts`). Corrosion
// explanations: Fontana, Corrosion Engineering; Callister & Rethwisch (ch. 17). Sources for the explanations: Callister & Rethwisch
// (ch. 10–11); Krauss, Steels: Processing, Structure, and Performance; Bhadeshia, Bainite in Steels.

const ht = forNode('heat-treatment-steels')
const tt = forNode('ttt-cct')
const mt = forNode('martensitic-transformations')
const fg = forNode('fractography')
const fl = forNode('fracture-toughness')
const sc = forNode('solidification-casting')
const fc = forNode('fe-c-diagram')
const IRONS = ['Grey cast iron', 'White cast iron', 'Ductile cast iron', 'Malleable cast iron']
const rx = forNode('recovery-recrystallization')
const mg = forNode('microstructure-grains')
const pd = forNode('phase-diagrams')
const ps = forNode('polymer-structure')
const fcx = forNode('fiber-composites')
const sn = forNode('sintering')
const TREAT = ['Slow furnace cooling (annealing)', 'Water quenching', 'Austempering (isothermal hold)', 'Long anneal of white iron']
const fo = forNode('forms-of-corrosion')
const fcr = forNode('fatigue-creep')
const FORMS = ['Uniform corrosion', 'Pitting', 'Galvanic corrosion', 'Dezincification']
const mi = forNode('metallic-implants')
const TI = ['Equiaxed α + β', 'Basket-weave α', 'Duplex (bimodal)', 'Martensite plates']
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
  sc.im('mi-12', 'Which cast iron is this?', 'grey_doitpoms_381', IRONS, 0,
    'Dark, curved **graphite flakes** spread through the metal mark **grey cast iron**. The flake tips act like small cracks, so grey iron is weak in tension but damps vibration and machines well.'),
  sc.im('mi-13', 'Which cast iron is this?', 'white_doitpoms_365', IRONS, 1,
    'There is no graphite: dark pearlite dendrites sit in a light, continuous network of cementite (ledeburite). That is **white cast iron**, very hard and wear-resistant but brittle.'),
  sc.im('mi-14', 'Which cast iron is this?', 'ductile_doitpoms_780', IRONS, 2,
    'Round, separate **graphite nodules** in a ferrite matrix mark **ductile (nodular) iron**. Mg or Ce added to the melt makes graphite grow as spheres, which do not act as cracks.'),
  sc.im('mi-15', 'Which cast iron is this?', 'malleable_doitpoms_795', IRONS, 3,
    'Ragged, clustered graphite rosettes (**temper carbon**) in ferrite mark **malleable iron**, made by a long anneal of white iron that breaks its cementite down into graphite.'),
  fc.im('mi-16', 'Why is this cast iron much tougher than grey iron with the same carbon content?', 'ductile_doitpoms_780',
    ['Round graphite does not act like sharp cracks', 'It contains no graphite at all, only ferrite', 'Its graphite flakes are longer and thinner', 'It is cooled fast so it forms martensite'], 0,
    'Graphite is weak, so its shape controls toughness. Flakes have sharp tips that concentrate stress; nodules do not, so ductile iron can stretch 10–20% before breaking.'),
  fc.im('mi-17', 'What is this cast iron most often used for?', 'white_doitpoms_365',
    ['Wear parts such as mill liners and rolls', 'Engine blocks that need easy machining', 'Thin parts that must bend without breaking', 'Pipes that need high toughness when cold'], 0,
    'White iron is hard and brittle because of its cementite, so it suits abrasion-resistant parts (grinding balls, mill liners, rolls) and is also the starting point for malleable iron.'),
  rx.im('mi-18', 'This brass was cold rolled and then annealed. What are the straight-sided bands inside many grains?', 'twins_doitpoms_427',
    ['Annealing twins', 'Slip bands from rolling', 'Cracks along cleavage planes', 'Second-phase plates'], 0,
    'Straight, parallel-sided bands crossing a grain are **annealing twins**. They form as grains recrystallize and grow in FCC metals with low stacking-fault energy, such as brass and copper.'),
  mg.im('mi-19', 'What does the shape of these grains tell you about the metal?', 'twins_doitpoms_427',
    ['It is recrystallized: equiaxed, strain-free grains', 'It is heavily cold worked: grains are stretched', 'It is as cast: grains grew as dendrites', 'It is two-phase: the bands are a new phase'], 0,
    'Grains of similar size in all directions (**equiaxed**) with straight boundaries are typical of a recrystallized metal. Cold-worked grains are elongated in the rolling direction.'),
  mg.im('mi-20', 'This copper–nickel alloy was cast. What are the tree-like shapes?', 'dendrites_doitpoms_10',
    ['Dendrites with coring', 'Annealing twins', 'Recrystallized grains', 'Graphite flakes'], 0,
    'The branched, tree-like shapes are **dendrites** grown from the melt. The light-dark contrast is **coring**: the first solid to form is richer in nickel than the last.'),
  sc.im('mi-21', 'How can the uneven composition seen in this casting be removed?', 'dendrites_doitpoms_10',
    ['A homogenizing anneal at high temperature', 'Quenching it from the melt even faster', 'Cold rolling it at room temperature', 'Cooling it more slowly from the anneal'], 0,
    'Coring comes from too little time for diffusion during solidification. A long **homogenizing** anneal just below the solidus lets Cu and Ni diffuse and even out.'),
  pd.im('mi-22', 'This Al–Cu alloy has less copper than the eutectic composition. What are the large light, rounded regions?', 'hypoeutectic_doitpoms_1',
    ['Primary aluminium (α) dendrites', 'Eutectic lamellae of Al and CuAl₂', 'Pores left by shrinkage', 'Large CuAl₂ crystals'], 0,
    'In a **hypoeutectic** alloy, primary α forms first as dendrites while cooling through the two-phase field. The remaining liquid reaches the eutectic composition and freezes as the fine, striped **eutectic** between them.'),
  pd.im('mi-23', 'How could you estimate the fraction of the light primary phase in this alloy?', 'hypoeutectic_doitpoms_1',
    ['Lever rule just above the eutectic temperature', 'Lever rule at room temperature only', 'It always equals the copper content', 'It is always exactly one half'], 0,
    'Just above the eutectic temperature the alloy is primary α plus liquid of eutectic composition; the **lever rule** there gives the primary fraction, and that liquid becomes the eutectic.'),
  ps.im('mi-24', 'This thin polymer film is seen between crossed polarizers. What are the round features with a dark cross?', 'spherulites_doitpoms_601',
    ['Spherulites', 'Gas bubbles', 'Filler particles', 'Crazes'], 0,
    '**Spherulites** are radial arrays of folded-chain crystalline lamellae growing out from a nucleus. In polarized light they show the typical **Maltese cross**; where neighbours meet, straight boundaries form.'),
  ps.im('mi-25', 'What would give smaller, more numerous features of this kind in the same polymer?', 'spherulites_doitpoms_601',
    ['Adding a nucleating agent', 'Cooling the melt more slowly', 'Raising the molecular weight', 'Holding near the melting point'], 0,
    'Each spherulite starts at a nucleus. **Nucleating agents** (or faster cooling) create many more nuclei, so spherulites stay small, which improves clarity and often toughness.'),
  fcx.im('mi-26', 'This plastic part was injection moulded. What are the short light streaks?', 'shortfibre_doitpoms_596',
    ['Short glass fibres', 'Continuous carbon fibres', 'Cracks from moulding', 'Air bubbles'], 0,
    'The short, light, randomly placed streaks are **short glass fibres** cut at different angles. Their orientation follows the melt flow in the mould, so properties vary with direction.'),
  fcx.im('mi-27', 'What kind of composite does this section show?', 'woven_doitpoms_670',
    ['Woven continuous fibre bundles', 'Randomly placed short fibres', 'Particles in a metal matrix', 'A single unreinforced polymer'], 0,
    'The regular bands are bundles (tows) of **continuous fibres** woven in two directions, seen in cross-section and along their length. Weaving gives good stiffness and strength in both in-plane directions.'),
  sn.im('mi-28', 'This salt powder was heated below its melting point. What are the narrow bridges joining the particles?', 'sintering_doitpoms_628',
    ['Sintering necks formed by diffusion', 'Liquid that melted and froze again', 'Glue added to bind the powder', 'Cracks from cooling too fast'], 0,
    'Atoms diffuse toward the contacts to lower the total surface energy, growing **necks** between particles. This is the first stage of **sintering**, well below the melting point.'),
  sn.im('mi-29', 'The particles here joined but the pores stayed open. What would help the compact become denser?', 'sintering_doitpoms_628',
    ['Higher temperature or finer powder', 'Lower temperature and a shorter time', 'Coarser particles with less contact', 'Cooling the powder before heating it'], 0,
    'Densification needs grain-boundary and lattice diffusion, which speed up at higher temperature, and finer powders have more surface energy to drive it. Pressure (hot pressing) also helps.'),
  ht.im('mi-30', 'Which heat treatment most likely produced this steel structure?', 'pearlite_doitpoms_14', TREAT, 0,
    'Coarse lamellar **pearlite** forms when austenite transforms slowly near the eutectoid temperature, as in a full anneal with furnace cooling.'),
  ht.im('mi-31', 'Which heat treatment most likely produced this structure?', 'martensite_doitpoms_45', TREAT, 1,
    'Martensite plates form only when austenite is cooled fast enough to miss the pearlite and bainite noses, as in a **quench**.'),
  ht.im('mi-32', 'Which heat treatment most likely produced this steel structure?', 'bainite_doitpoms_135', TREAT, 2,
    'Bainite forms during an **isothermal hold** between the pearlite and martensite ranges (austempering), here at 250 °C.'),
  ht.im('mi-33', 'Which treatment most likely produced this cast iron?', 'malleable_doitpoms_795', TREAT, 3,
    'Temper-carbon rosettes form when cementite in **white iron** breaks down into graphite during a long anneal, which makes malleable iron.'),
  fo.im('mi-34', 'A stainless steel screw held this aluminum part outdoors for six months. Which form of corrosion is this?', 'galvanic_ksc', FORMS, 2,
    'Two different metals in electrical contact with a wet electrolyte form a cell. The more active **aluminum** becomes the anode and corrodes next to the more noble stainless screw: **galvanic corrosion**.'),
  fo.im('mi-35', 'This stainless steel tube split in service. Which form of corrosion does its wall show?', 'pit_ksc', FORMS, 1,
    'A deep, narrow cavity in an otherwise intact wall is a **pit**. Chlorides break the passive film at one spot, and the acidic, chloride-rich solution inside the pit keeps it growing.'),
  fo.im('mi-36', 'This brass fitting came from a water system. What happened at its surface?', 'dezinc_ksc', FORMS, 3,
    'Zinc was selectively dissolved, leaving a weak, porous **copper plug**: **dezincification**, a form of dealloying. Inhibited brasses (with As, Sb or P) resist it.'),
  fo.im('mi-37', 'Which form of corrosion has thinned this steel structure fairly evenly until holes appeared?', 'uniform_ksc', FORMS, 0,
    '**Uniform (general) corrosion** removes metal over the whole exposed surface at a similar rate. It is the largest loss by tonnage, but it is predictable and handled by corrosion allowances, coatings and cathodic protection.'),
  fo.im('mi-38', 'How can the attack shown on this aluminum part be prevented?', 'galvanic_ksc',
    ['Insulate the metals or use a matched fastener', 'Use a larger stainless screw', 'Paint only the stainless screw', 'Add more salt water to wash it'], 0,
    'Break the galvanic cell: insulating washers or sleeves, a fastener of a similar metal, or coating the **cathode** (or both). A small anode next to a large cathode is the worst case.'),
  fo.im('mi-39', 'Why is this kind of attack more dangerous than uniform corrosion of the same total metal loss?', 'pit_ksc',
    ['It can perforate a wall while little metal is lost', 'It always makes the metal much harder', 'It only happens to gold and platinum', 'It turns the metal into a ceramic'], 0,
    'Pits concentrate the attack in tiny spots, so a wall can be **perforated** or cracked with little weight loss, and pits are hard to detect. Molybdenum (as in 316) improves pitting resistance.'),
  ht.im('mi-40', 'This medium-carbon steel was held just below the eutectoid temperature for many hours. Which microstructure is it?', 'spheroidite_ucm_ac7', NAMES, 1,
    'Small, round carbide particles spread through a ferrite matrix are **spheroidite**. Long heating below A1 lets cementite ball up to reduce its interface energy.'),
  ht.im('mi-41', 'Why are steels often given this structure before machining or cold forming?', 'spheroidite_ucm_ac7',
    ['It is the softest, most ductile steel structure', 'It is the hardest structure a steel can have', 'It makes the steel fully stainless', 'It removes all carbon from the steel'], 0,
    'Round, widely spaced carbides block dislocations least, so **spheroidite** is soft and ductile: easier to machine and cold form. The part is hardened afterwards.'),
  rx.im('mi-42', 'This brass was cold drawn. What are the many fine parallel lines inside the grains?', 'colddrawn_ucm_x31',
    ['Slip bands from dislocation glide', 'Pearlite lamellae', 'Grain boundaries of new grains', 'Cracks from the etchant'], 0,
    'Cold work makes dislocations glide on slip planes; where they emerge they leave steps seen as **slip bands**. The grains are also elongated and the twins are bent.'),
  rx.im('mi-43', 'The same brass was then annealed at 600 °C for 1 hour. What happened?', 'recrystallized_ucm_x32',
    ['It recrystallized into new strain-free grains', 'It melted and solidified as dendrites', 'It transformed into martensite', 'Nothing: it only cooled down again'], 0,
    'Annealing above the recrystallization temperature lets new, **strain-free, equiaxed grains** with straight annealing twins replace the deformed ones.'),
  rx.im('mi-44', 'Compared with the cold-drawn state, how have this brass’s properties changed after annealing?', 'recrystallized_ucm_x32',
    ['Softer and more ductile', 'Harder and more brittle', 'Exactly the same as before', 'Stronger and less ductile'], 0,
    'Recrystallization removes most of the dislocations stored by cold work, so the strain hardening is lost: lower strength and hardness, much higher ductility.'),
  ht.im('mi-45', 'This high-carbon steel was annealed for 24 hours in air. What is the light band along the surface?', 'decarb_ucm_ac5',
    ['A decarburized layer of mostly ferrite', 'A hard nitrided case', 'A layer of martensite from quenching', 'A plated layer of zinc'], 0,
    'Oxygen in the furnace atmosphere removed carbon from the surface, leaving a low-carbon layer that is mostly (light-etching) **ferrite**: **decarburization**.'),
  ht.im('mi-46', 'Why is the surface layer seen here a problem for a tool or spring steel?', 'decarb_ucm_ac5',
    ['It cannot harden properly when quenched', 'It makes the surface too hard to use', 'It makes the part heavier', 'It stops the steel from rusting'], 0,
    'With little carbon the surface cannot form hard martensite on quenching, so wear and fatigue resistance drop exactly where loads are highest. Protective atmospheres or grinding the layer off prevent it.'),
  fcr.im('mi-47', 'This aircraft wing part broke in service. What are the curved bands spreading out from the hole?', 'beachmarks_ntsb',
    ['Beach marks from fatigue crack growth', 'Machining marks from drilling', 'Dimples from ductile overload', 'Corrosion pits along the edge'], 0,
    '**Beach marks** are curved bands centred on the crack origin. Each marks a stop or change in loading as the fatigue crack grew step by step, here from both sides of a **fastener hole**.'),
  fcr.im('mi-48', 'Where did the fatigue crack in this part most likely start?', 'beachmarks_ntsb',
    ['At the fastener hole', 'At the far edge of the part', 'Evenly across the whole section', 'Inside the ruler at the bottom'], 0,
    'Beach marks curve around their origin, and here they centre on the **fastener hole**, a stress concentration. Holes, notches and scratches are the usual fatigue origins.'),
  fo.im('mi-49', 'Which form of corrosion has made this steel channel swell into layers?', 'exfoliation_ksc',
    ['Exfoliation', 'Pitting', 'Galvanic corrosion', 'Dezincification'], 0,
    '**Exfoliation** is intergranular attack along elongated, rolled grains. The bulky corrosion products wedge the layers apart, so the metal swells and peels like pages of a book.'),
  mi.im('mi-50', 'This Ti-6Al-4V was heated above the β transus (1050 °C) and air cooled. Which microstructure is it?', 'ti64_widman_ucm', TI, 1,
    'Cooling from the β field makes α grow as plates in several fixed orientations inside each old β grain, giving a criss-cross **basket-weave (Widmanstätten)** pattern.'),
  mi.im('mi-51', 'This Ti-6Al-4V was annealed at 955 °C, in the α + β field, and furnace cooled. Which microstructure is it?', 'ti64_equiaxed_ucm', TI, 0,
    'Annealing below the β transus coarsens rounded **equiaxed α** grains with small angular β between them, the usual mill-annealed condition of implant-grade Ti-6Al-4V.'),
  mi.im('mi-52', 'This Ti-6Al-4V was held briefly at 970 °C and air cooled. Which microstructure is it?', 'ti64_duplex_ucm', TI, 2,
    'Rounded **primary α** grains plus regions of fine lamellar α + β make a **duplex (bimodal)** structure: it combines the fatigue strength of equiaxed α with the toughness of lamellae.'),
  mi.im('mi-53', 'Implant makers usually prefer this fine, equiaxed structure for hip stems. Why?', 'ti64_equiaxed_ucm',
    ['Better fatigue crack initiation resistance', 'It is much stiffer than the other forms', 'It is the only form that resists corrosion', 'It makes the alloy fully β at body heat'], 0,
    'Hip stems see millions of load cycles. Fine **equiaxed α** resists fatigue crack initiation best; lamellar structures resist crack growth and are tougher, so duplex is a compromise.'),
]
