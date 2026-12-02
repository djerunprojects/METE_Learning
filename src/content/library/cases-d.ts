import type { CaseStudy } from '../types'
import { no, ok } from './cases-a'

// Library · Case studies, part D: "What went wrong?" cases built around real micrographs (DoITPoMS Micrograph
// Library, University of Cambridge, CC BY-NC-SA 4.0; credits in `photos.ts`). Composite teaching scenarios based on
// ASM Handbook Vol. 11 (Failure Analysis), Krauss (Steels) and Callister & Rethwisch (ch. 8, 11).

export const casesD: CaseStudy[] = [
  {
    id: 'brittle-forging',
    title: 'The brittle forging',
    summary: 'A quenched and tempered steel forging snapped in a cold-morning impact. The fracture surface tells why.',
    kind: 'failure',
    intro: [
      'A **quenched and tempered alloy steel** forging broke suddenly when a crane hook knocked it on a cold morning. Sister forgings from the same batch passed their impact tests last year.',
    ],
    steps: [
      {
        evidence: ['The two halves fit together cleanly. There is **no necking** and almost no bending near the crack.'],
        question: 'What kind of fracture does this point to?',
        options: [
          ok('Brittle fracture with little plastic work', 'Clean mating halves with no necking show the part absorbed very little energy before breaking.'),
          no('Ductile overload after heavy bending', 'Ductile overload leaves necking, bending and shear lips.'),
          no('Slow creep at high temperature', 'Creep needs high temperature and long times; this broke in a cold impact.'),
        ],
      },
      {
        evidence: ['A piece of the fracture surface is examined in the scanning electron microscope.'],
        photo: 'intergranular_doitpoms_146',
        question: 'What path did the crack take?',
        options: [
          ok('Along the grain boundaries', 'The surface shows rounded grain faces, like a pile of stones: an intergranular fracture.'),
          no('Straight through the grains by cleavage', 'Cleavage gives flat facets that cross grains with river lines, not whole grain faces.'),
          no('Through the grains by void growth', 'Void growth leaves dimples, not smooth grain faces.'),
        ],
      },
      {
        evidence: ['Chemical analysis shows small amounts of **phosphorus, tin and antimony**. The forging was tempered at about **500 °C** and cooled **slowly** in the furnace.'],
        question: 'Which mechanism best explains brittle grain boundaries here?',
        options: [
          ok('Temper embrittlement by impurity segregation', 'Holding or slow cooling through about 375–575 °C lets P, Sn and Sb segregate to prior austenite grain boundaries and weaken them.'),
          no('Martensite left untempered by mistake', 'Untempered martensite is brittle but usually fails by quasi-cleavage, and the part was tempered.'),
          no('Hydrogen picked up from a plating bath', 'Hydrogen can cause intergranular cracking, but there was no plating and the chemistry points to impurities.'),
        ],
      },
      {
        evidence: ['Impact tests on the broken part show a **ductile-to-brittle transition temperature far higher** than the original certificate.'],
        diagram: 'charpy_dbtt',
        question: 'Why did it fail on a cold morning but not in summer?',
        options: [
          ok('The transition temperature rose above the cold-morning temperature', 'Embrittlement shifts the DBTT up; below it the steel is on the brittle lower shelf.'),
          no('Steel always gets stronger and tougher in the cold', 'BCC steels lose toughness below their transition temperature.'),
          no('Cold air made the steel contract and crack', 'Thermal contraction from a cold morning is far too small to crack a forging.'),
        ],
      },
      {
        evidence: ['The plant asks how to prevent this in future forgings.'],
        question: 'Which action is most effective?',
        options: [
          ok('Cool quickly after tempering and limit P, Sn and Sb', 'Fast cooling through the embrittling range and cleaner steel stop the segregation.'),
          no('Temper at a lower temperature for much longer', 'Long holds in the embrittling range make segregation worse.'),
          no('Paint the forging to keep it warm', 'Paint does not change the steel’s toughness.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: temper embrittlement',
      body: ['Slow furnace cooling after tempering let **phosphorus, tin and antimony** segregate to the prior austenite grain boundaries. The **transition temperature rose**, so on a cold morning a small impact sent a crack **along the grain boundaries**.'],
      lessons: [
        'An intergranular fracture surface points to weak grain boundaries.',
        'Temper embrittlement comes from impurity segregation between about 375 and 575 °C.',
        'Embrittlement shows up as a higher ductile-to-brittle transition temperature.',
        'Fast cooling after tempering and clean steel prevent it.',
      ],
    },
    chapters: ['fractography', 'heat-treatment-steels', 'fracture-toughness'],
    sources: ['ASM Handbook Vol. 11, Failure Analysis and Prevention', 'Krauss, Steels: Processing, Structure, and Performance'],
  },
  {
    id: 'cracked-bracket',
    title: 'The cracked cast bracket',
    summary: 'A cast iron bracket cracked when a truck hit it. Was it the right cast iron?',
    kind: 'failure',
    intro: [
      'A **cast iron bracket** holding a loading-dock bumper cracked in two after a truck reversed into it. The drawing calls for **ductile iron**. The supplier insists the casting is fine.',
    ],
    steps: [
      {
        evidence: ['The fracture surface is **grey and flat**, with no bending. A second bracket from the same supplier is sectioned and polished.'],
        photo: 'grey_doitpoms_381',
        question: 'Which cast iron does the polished section show?',
        options: [
          ok('Grey cast iron with graphite flakes', 'Curved graphite flakes throughout the metal mark grey iron.'),
          no('Ductile iron with graphite nodules', 'Ductile iron shows round, separate nodules, not flakes.'),
          no('White cast iron with no graphite', 'White iron has no graphite; its carbon is in cementite.'),
        ],
      },
      {
        evidence: ['For comparison, a bracket that passed its impact test is also sectioned.'],
        photo: 'ductile_doitpoms_780',
        question: 'Why is this structure so much tougher than the first one?',
        options: [
          ok('Round graphite does not concentrate stress like sharp flakes', 'Flake tips act like small cracks; nodules do not, so ductile iron can stretch before breaking.'),
          no('It has no graphite in it at all', 'It still contains graphite, only in round nodules.'),
          no('Its graphite flakes are much longer', 'Longer flakes would make it weaker, not tougher.'),
        ],
      },
      {
        evidence: ['The foundry’s records show the **magnesium treatment** of the melt was skipped for one ladle that day.'],
        question: 'What does magnesium do in making ductile iron?',
        options: [
          ok('It makes graphite grow as spheres instead of flakes', 'Mg (or Ce) changes how graphite grows, giving nodules.'),
          no('It removes all the carbon from the iron', 'The carbon stays; only the graphite shape changes.'),
          no('It hardens the iron by forming martensite', 'Mg does not form martensite; its job is graphite shape.'),
        ],
      },
      {
        evidence: ['The cracked bracket and the supplier’s certificate disagree.'],
        question: 'Which quick check could have caught the wrong iron before shipping?',
        options: [
          ok('A polished section to check graphite shape', 'Nodularity is checked on a polished section in minutes; foundries do it per ladle.'),
          no('Weighing each bracket carefully', 'Grey and ductile iron have almost the same density.'),
          no('Checking the colour of the paint', 'Paint tells you nothing about the graphite inside.'),
        ],
      },
      {
        evidence: ['The customer asks what to do with the brackets already installed.'],
        question: 'What is the safest action?',
        options: [
          ok('Find brackets from that ladle and replace them with ductile iron', 'Traceability to the untreated ladle lets you replace only the suspect parts.'),
          no('Leave them: cast iron is always brittle anyway', 'Properly treated ductile iron is tough; the spec chose it for that reason.'),
          no('Heat-treat them in place to turn flakes into nodules', 'Heat treatment cannot change flake graphite into nodules.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: grey iron delivered instead of ductile iron',
      body: ['One ladle missed its **magnesium treatment**, so graphite grew as **flakes**. The flake tips act as cracks, so the bracket was brittle and broke on impact, while correctly made **nodular** brackets survive.'],
      lessons: [
        'Graphite shape controls cast iron toughness.',
        'Magnesium or cerium treatment gives nodular graphite.',
        'A polished section quickly shows flakes or nodules.',
        'Traceability lets you recall only the affected parts.',
      ],
    },
    chapters: ['solidification-casting', 'fe-c-diagram', 'fractography'],
    sources: ['ASM Handbook Vol. 1, Properties and Selection: Irons, Steels', 'Callister & Rethwisch, Materials Science and Engineering (ch. 11)'],
  },
  {
    id: 'loosening-hip',
    title: 'The loosening hip',
    summary: 'A hip replacement that worked well for twelve years starts to ache. Nothing is broken. What went wrong?',
    kind: 'failure',
    intro: [
      'A 58-year-old keen hiker had a **total hip replacement** twelve years ago: a titanium stem, a **CoCrMo head** and a conventional **UHMWPE** liner sterilized by gamma radiation in air. Now the hip aches and feels unstable.',
    ],
    steps: [
      {
        evidence: ['X-rays show no fracture. The stem is intact, but there are **dark, rounded zones** in the bone around the stem and the cup where bone used to be.'],
        question: 'What do the dark zones around the implant show?',
        options: [
          ok('Bone loss (osteolysis) around the implant', 'Dark areas on X-ray mean less mineral: bone has been resorbed next to the implant.'),
          no('New, extra-dense bone growing on the stem', 'Dense bone would look brighter, not darker.'),
          no('Cracks in the titanium stem', 'The stem is intact; the changes are in the bone.'),
        ],
      },
      {
        evidence: ['At revision surgery the liner is **thinned and shifted** on one side, and the surrounding tissue is grey and full of **fine particles**.'],
        question: 'Where did the particles most likely come from?',
        options: [
          ok('Wear of the polyethylene liner by the head', 'Twelve years of active sliding wore the UHMWPE and released millions of tiny particles.'),
          no('The titanium stem dissolving in body fluid', 'Titanium is protected by a stable oxide and does not dissolve significantly.'),
          no('Dust that entered during the first operation', 'Operating theatres are clean; the debris built up over years of use.'),
        ],
      },
      {
        evidence: ['Under the microscope, **macrophages** in the tissue are packed with sub-micron polyethylene particles, and **osteoclasts** line the bone surface.'],
        question: 'How do the particles lead to bone loss?',
        options: [
          ok('Macrophages react to them and signal osteoclasts to resorb bone', 'The inflammatory chain from particle uptake to osteoclast activation drives osteolysis.'),
          no('The particles cut through the bone like sandpaper', 'Particles are far too small and soft to cut bone mechanically.'),
          no('The particles block blood flow so bone starves', 'The damage is driven by cell signals, not blocked blood vessels.'),
        ],
      },
      {
        evidence: ['The liner surface is yellowed and **cracked**. It had been stored for three years after gamma sterilization in air before it was implanted.'],
        question: 'Why might this liner have worn faster than expected?',
        options: [
          ok('Oxidation after irradiation in air embrittled it', 'Free radicals from irradiation reacted with oxygen during storage and use, breaking chains and speeding up wear and cracking.'),
          no('Gamma radiation turned it into a ceramic', 'Radiation crosslinks or breaks chains; it does not make a ceramic.'),
          no('Storage made the polyethylene absorb water and swell', 'Polyethylene absorbs almost no water; oxidation is the problem.'),
        ],
      },
      {
        evidence: ['The surgeon must choose a new bearing for an active patient who plans to keep hiking.'],
        question: 'Which bearing best limits wear and debris from now on?',
        options: [
          ok('A ceramic head on highly crosslinked, vitamin E stabilized polyethylene', 'Crosslinking cuts polyethylene wear dramatically, vitamin E prevents oxidation, and a ceramic head stays smooth.'),
          no('The same conventional polyethylene, but a thicker liner', 'A thicker liner lasts longer but still produces the same harmful debris.'),
          no('A large metal-on-metal bearing', 'Metal-on-metal releases cobalt and chromium ions and was largely abandoned.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: wear-debris osteolysis and aseptic loosening',
      body: ['Years of active use wore the **oxidized, conventional UHMWPE** liner. The **sub-micron debris** triggered macrophages, which signalled osteoclasts to resorb bone, so the implant **loosened** without any part breaking.'],
      lessons: [
        'Joint implants usually fail biologically, from wear debris, not by breaking.',
        'Bone loss shows as dark zones on X-ray around the implant.',
        'Irradiation in air plus shelf storage oxidizes polyethylene and speeds up wear.',
        'Highly crosslinked, stabilized polyethylene and ceramic heads cut wear sharply.',
      ],
    },
    chapters: ['joint-replacement', 'biocompatibility', 'polymer-structure'],
    sources: ['Kurtz, UHMWPE Biomaterials Handbook (3rd ed.)', 'Ratner et al., Biomaterials Science (3rd ed.), ch. II.5.6'],
  },
  {
    id: 'fractured-stent',
    title: 'The fractured leg stent',
    summary: 'A nitinol stent in a thigh artery broke after two years, yet heart stents of the same alloy rarely do. Why?',
    kind: 'failure',
    intro: [
      'A patient received a **self-expanding nitinol stent** in the **superficial femoral artery** of the thigh. Two years later the leg pain is back, and an X-ray shows the stent broken into **two pieces**.',
    ],
    steps: [
      {
        evidence: ['The stent material passed all its tests. Nitinol is **superelastic** at body temperature and recovers several percent strain.'],
        question: 'Why can nitinol stents spring open by themselves?',
        options: [
          ok('Stress-induced martensite reverts and the stent recovers its set shape', 'Superelasticity lets the stent be crimped small and then open to its set diameter once released.'),
          no('Body heat melts and re-casts the stent wires', 'Nitinol melts at about 1310 °C; body heat only sets it in the austenite phase.'),
          no('A balloon inside it is left inflated forever', 'Self-expanding stents need no balloon; they open by themselves.'),
        ],
      },
      {
        evidence: ['The fracture surfaces of the struts are **flat** with fine curved marks spreading from a point on the **inner edge of a strut bend**.'],
        question: 'What kind of fracture is this?',
        options: [
          ok('Fatigue crack growth from a stress concentration', 'Flat surfaces with curved growth marks from an origin at a highly strained bend point to fatigue.'),
          no('A single overload when the stent was crimped', 'An overload break would be rough and show no progressive growth marks.'),
          no('Corrosion that dissolved the struts evenly', 'Even corrosion would thin struts everywhere, not leave flat cracks from one point.'),
        ],
      },
      {
        evidence: ['The thigh artery **bends, twists, stretches and is squeezed** every time the patient walks, sits or climbs stairs, on top of the pulsing blood pressure.'],
        question: 'Why does this make leg stents fail more often than heart stents?',
        options: [
          ok('Large extra cyclic strains add to the pulse load', 'Walking adds big bending and torsion cycles, so the strain amplitude at strut bends is much larger than in the heart.'),
          no('Blood in the leg is much more corrosive', 'Blood chemistry is the same throughout the body.'),
          no('Leg arteries are always colder than the heart', 'Small temperature differences do not cause fatigue fractures.'),
        ],
      },
      {
        evidence: ['Fatigue tests of nitinol show that life depends mainly on the **strain amplitude**: small cyclic strains are survived for hundreds of millions of cycles, larger ones fail much sooner.'],
        question: 'Which design change most improves fatigue life in this artery?',
        options: [
          ok('A flexible design that lowers peak strain at strut bends', 'Spreading the deformation over more, shorter or curved links lowers the local strain amplitude, which controls fatigue life.'),
          no('A much stiffer stent that resists all bending', 'A very stiff stent concentrates strain at its ends and fights the artery’s natural motion.'),
          no('A thicker polymer drug coating', 'The coating does not carry load; strain at the metal bends controls fatigue.'),
        ],
      },
      {
        evidence: ['Inclusions such as titanium carbide and oxide particles were found near the crack origin.'],
        question: 'How do such inclusions affect fatigue life?',
        options: [
          ok('They act as crack starters and shorten life', 'Hard, brittle inclusions concentrate stress and start fatigue cracks; cleaner melting extends life.'),
          no('They stop cracks and make the stent last longer', 'Brittle inclusions start cracks rather than stop them.'),
          no('They have no effect on fatigue in nitinol', 'Inclusion size and number are known to control nitinol fatigue life.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: high-strain fatigue from leg motion',
      body: ['Walking bends, twists and squeezes the thigh artery, adding large **cyclic strains** at the stent’s **strut bends**. Fatigue cracks started at a strain concentration near **inclusions** and grew until the stent broke.'],
      lessons: [
        'Superelastic nitinol recovers large strains but still suffers fatigue under cyclic strain.',
        'Leg arteries load stents far more harshly than coronary arteries.',
        'Fatigue life depends mainly on the cyclic strain amplitude at the weakest point.',
        'Flexible designs and cleaner alloys (fewer inclusions) extend stent life.',
      ],
    },
    chapters: ['cardiovascular-devices', 'martensitic-transformations', 'fatigue-creep'],
    sources: ['Duerig, Pelton & Stöckel, Materials Science and Engineering A 273–275 (1999)', 'Pelton et al., Journal of the Mechanical Behavior of Biomedical Materials 1 (2008), fatigue and durability of nitinol stents'],
  },
]
