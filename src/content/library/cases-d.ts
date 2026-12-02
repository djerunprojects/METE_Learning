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
]
