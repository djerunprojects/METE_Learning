import type { SkillLesson } from '../types'

// Lessons for the Biomaterials skills added in version 2.1.
// Sources: Ratner, Hoffman, Schoen & Lemons, Biomaterials Science (3rd ed.); Park & Lakes, Biomaterials: An Introduction;
// Kurtz, UHMWPE Biomaterials Handbook; Duerig, Pelton & Stöckel, An overview of nitinol medical applications;
// Anusavice, Phillips' Science of Dental Materials.

export const bioPlusLessons: SkillLesson[] = [
  {
    nodeId: 'joint-replacement',
    cards: [
      {
        title: 'Replacing a worn-out joint',
        body: [
          'A total hip replacement swaps the damaged ball and socket for a **femoral stem** in the thigh bone, a **femoral head** (the ball) and an **acetabular cup** with a liner (the socket).',
          'A knee replacement caps the ends of the femur and tibia with metal and puts a polymer insert between them.',
          'Each part needs different properties, so each is made of a different material.',
        ],
      },
      {
        title: 'Which material goes where',
        body: [
          '- **Stem**: Ti-6Al-4V or CoCrMo, strong in fatigue; often with a porous or hydroxyapatite coating so bone grows onto it.',
          '- **Head**: polished CoCrMo or a ceramic such as alumina or zirconia-toughened alumina, hard and smooth.',
          '- **Liner**: **UHMWPE**, a very long-chain polyethylene that slides well against the head; or a ceramic liner.',
          'The sliding pair is called the **bearing couple**, for example metal-on-polyethylene or ceramic-on-ceramic.',
        ],
      },
      {
        title: 'Wear makes debris',
        body: [
          'Every step slides the head against the liner. Over millions of cycles the polyethylene wears, mainly by **adhesive** and **abrasive** wear.',
          'Wear removes billions of sub-micron **particles**. The joint itself may still work, but the debris causes a slower problem.',
          'A scratch on a metal head, or hard third-body particles such as bone cement, can raise wear many times.',
        ],
      },
      {
        title: 'Debris, inflammation and loosening',
        body: [
          'Macrophages swallow the small particles and release signals that activate bone-resorbing cells. Bone around the implant is lost: **osteolysis**.',
          'As the bone support disappears, the implant **loosens** and hurts, and it must be replaced in a revision operation.',
          'Osteolysis from wear debris, not breakage, has been the main long-term reason hip replacements fail.',
        ],
      },
      {
        title: 'Better bearings',
        body: [
          '**Highly crosslinked UHMWPE** (irradiated, then heat treated or stabilized with vitamin E) wears far less than the older material.',
          '**Ceramic heads** are harder and smoother than metal and resist scratching, so they wear the liner less.',
          '**Ceramic-on-ceramic** has the lowest wear of all but can squeak or, rarely, fracture; **metal-on-metal** joints released metal ions and were largely abandoned.',
        ],
      },
    ],
    keyPoints: [
      'Hip replacement: stem (Ti or CoCr), head (CoCr or ceramic), cup with a UHMWPE or ceramic liner.',
      'Sliding wears the liner and makes tiny debris particles.',
      'Debris triggers inflammation and bone loss (osteolysis), which loosens the implant.',
      'Crosslinked UHMWPE and ceramic heads cut wear; metal-on-metal was abandoned.',
    ],
  },
  {
    nodeId: 'cardiovascular-devices',
    cards: [
      {
        title: 'Devices in the blood stream',
        body: [
          'Heart and blood-vessel devices include **stents**, **heart valves**, **vascular grafts**, pacemaker leads and catheters.',
          'Unlike a hip, they sit in flowing **blood**, which clots on foreign surfaces. **Blood compatibility** (hemocompatibility) is the first requirement.',
        ],
      },
      {
        title: 'Stents',
        body: [
          'A **stent** is a small metal mesh tube that holds a narrowed artery open after it is widened with a balloon.',
          'Early stents were **316L stainless steel**. **CoCr** alloys are stronger and denser, so struts can be thinner and still visible on X-ray.',
          'Many stents now release a drug from a thin polymer coating (**drug-eluting stents**) to stop scar tissue regrowing inside: **restenosis**.',
        ],
      },
      {
        title: 'Nitinol: shape memory and superelasticity',
        body: [
          '**Nitinol** is a nearly equal-atom nickel–titanium alloy. Its crystal structure switches between **austenite** and **martensite** by shear, without diffusion.',
          '**Shape memory**: deformed when cold (martensite), it returns to its set shape when warmed into austenite.',
          '**Superelasticity**: at body temperature, stress turns austenite into martensite, allowing up to about **8% strain** that springs back when unloaded.',
          'Self-expanding stents are crimped into a thin tube, released in the vessel, and open by themselves to their set diameter.',
        ],
      },
      {
        title: 'Heart valves and grafts',
        body: [
          '**Mechanical valves** use **pyrolytic carbon** leaflets: very durable but they need lifelong anticoagulant drugs.',
          '**Tissue valves** use chemically treated pig or cow tissue: no anticoagulants, but they stiffen and calcify over 10–20 years.',
          'Large artery grafts are knitted **polyester** (PET) or expanded **PTFE** tubes; small-diameter grafts still tend to clot.',
        ],
      },
      {
        title: 'Fatigue: billions of beats',
        body: [
          'The heart beats about **40 million times a year**, so stents and valves see hundreds of millions of load cycles over their life.',
          'Devices are designed and tested for **fatigue** at those cycle counts, for example by accelerated testing at many cycles per second.',
          'In leg arteries, bending, twisting and squeezing make stent fatigue fractures more likely than in the heart.',
        ],
      },
    ],
    keyPoints: [
      'Blood contact makes hemocompatibility the first requirement.',
      'Stents: 316L, CoCr or nitinol; drug-eluting coatings fight restenosis.',
      'Nitinol is superelastic at body temperature and has shape memory.',
      'Mechanical valves last but need anticoagulants; tissue valves calcify.',
      'Hundreds of millions of cycles make fatigue the key design check.',
    ],
  },
]
