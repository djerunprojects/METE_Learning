import type { LibraryChapter } from '../types'

// Library · chapters for the Biomaterials skills added in version 2.1. Summaries in our own words.

export const bioPlusChapters: LibraryChapter[] = [
  {
    nodeId: 'joint-replacement',
    overview: [
      'Total joint replacement is one of the most successful operations in medicine: worn hip and knee joints are replaced by a **metal, ceramic and polymer** assembly that lets patients walk without pain for 20 years or more.',
      'The materials challenge is the **bearing**: two surfaces sliding millions of times a year in body fluid. Wear of the polymer liner releases fine particles that trigger **osteolysis**, the main long-term cause of failure, so bearing materials have been steadily improved.',
    ],
    keyIdeas: [
      'A hip implant has a **femoral stem** (Ti-6Al-4V or CoCrMo), a **femoral head** (CoCrMo or alumina/zirconia-toughened alumina) and an **acetabular cup** with a **UHMWPE** or ceramic liner.',
      'Stems are fixed with **PMMA bone cement** or **cementless**, by bone growing into a porous or hydroxyapatite-coated surface.',
      'Polyethylene wears by **adhesion** and **abrasion**; third bodies (cement, bone, metal particles) and scratched heads raise wear sharply.',
      'Sub-micron wear particles are taken up by **macrophages**, which release signals that activate **osteoclasts**: bone is resorbed and the implant **loosens**.',
      '**Highly crosslinked UHMWPE** (gamma or electron-beam irradiation, then remelting or vitamin E stabilization against oxidation) cut wear by more than 80%.',
      '**Ceramic heads** are harder and smoother than CoCr; ceramic-on-ceramic has the lowest wear but a small risk of fracture and squeaking.',
      '**Metal-on-metal** bearings released cobalt and chromium ions and caused soft-tissue reactions; most were withdrawn.',
      'Knee implants use a CoCr femoral component, a Ti or CoCr tibial tray and a UHMWPE insert; rolling-sliding contact causes **fatigue** wear (pitting and delamination).',
    ],
    equations: [],
    terms: [
      { term: 'Bearing couple', definition: 'The two sliding surfaces of a joint implant, such as metal-on-polyethylene or ceramic-on-ceramic.' },
      { term: 'UHMWPE', definition: 'Ultra-high-molecular-weight polyethylene, the standard tough, low-friction liner material.' },
      { term: 'Osteolysis', definition: 'Loss of bone, here caused by the body’s reaction to wear particles.' },
      { term: 'Aseptic loosening', definition: 'Loosening of an implant without infection, usually after osteolysis.' },
      { term: 'Revision surgery', definition: 'An operation to remove and replace a failed implant.' },
      { term: 'Third-body wear', definition: 'Extra wear caused by hard particles trapped between the sliding surfaces.' },
      { term: 'Crosslinking', definition: 'Bonds formed between polymer chains by radiation, making polyethylene far more wear-resistant.' },
    ],
    sources: ['Ratner et al., Biomaterials Science (3rd ed.), ch. II.5.6 (orthopedic applications)', 'Kurtz, UHMWPE Biomaterials Handbook (3rd ed.)', 'Park & Lakes, Biomaterials: An Introduction, ch. 15'],
  },
  {
    nodeId: 'cardiovascular-devices',
    overview: [
      'Cardiovascular devices such as **stents, heart valves and vascular grafts** must work in flowing blood for years. Blood clots on most foreign surfaces, so **hemocompatibility** is the first requirement, followed by long-term **fatigue** resistance under hundreds of millions of heartbeats.',
      'Stents show how materials choices evolve: from **316L stainless steel** to stronger **CoCr** alloys with thinner struts, to **nitinol** for self-expanding stents, and to **drug-eluting** coatings that stop scar tissue from re-narrowing the artery.',
    ],
    keyIdeas: [
      'Blood contact starts **protein adsorption**, **platelet adhesion** and the **coagulation cascade**; surfaces, flow and patient drugs together decide whether a clot (thrombus) forms.',
      'Balloon-expandable stents are plastically deformed open, so they need ductility and strength: **316L** or **CoCr** (L605, MP35N); CoCr allows thinner struts and better X-ray visibility.',
      'Restenosis (scar tissue regrowth) is reduced by **drug-eluting stents**, which release anti-proliferative drugs (such as sirolimus) from a thin polymer coating.',
      '**Nitinol** (about 50 at% Ni) is superelastic at body temperature: stress-induced martensite gives up to about 8% recoverable strain. It is used for self-expanding stents, filters and guidewires.',
      'Its **shape memory** comes from the reversible, diffusionless austenite–martensite transformation; the transformation temperature is set by composition and heat treatment.',
      'Mechanical heart valves use **pyrolytic carbon** (very wear-resistant, thromboresistant enough with lifelong anticoagulants); bioprosthetic valves use glutaraldehyde-fixed tissue, which **calcifies** over time.',
      'Large grafts are woven or knitted **polyester** or **expanded PTFE**; grafts under about 6 mm diameter tend to clot and fail.',
      'Devices are qualified by **accelerated fatigue tests** to hundreds of millions of cycles; peripheral (leg) stents face bending and torsion and fracture more often.',
    ],
    equations: [],
    terms: [
      { term: 'Hemocompatibility', definition: 'The ability of a material to contact blood without causing clotting or damaging blood cells.' },
      { term: 'Thrombus', definition: 'A blood clot that forms in a vessel or on a device surface.' },
      { term: 'Stent', definition: 'A small mesh tube that holds a narrowed blood vessel open.' },
      { term: 'Restenosis', definition: 'Re-narrowing of an artery after treatment, mainly from scar tissue growth.' },
      { term: 'Superelasticity', definition: 'Large recoverable strain from a stress-induced martensitic transformation, as in nitinol.' },
      { term: 'Shape memory effect', definition: 'Recovery of a set shape on heating, after deformation in the martensitic state.' },
      { term: 'Pyrolytic carbon', definition: 'A dense, hard, blood-compatible carbon used for mechanical heart valve leaflets.' },
    ],
    sources: ['Ratner et al., Biomaterials Science (3rd ed.), ch. II.2.6 and II.5.3 (blood–materials interactions; cardiovascular medical devices)', 'Duerig, Pelton & Stöckel, Materials Science and Engineering A 273–275 (1999), nitinol medical applications', 'Park & Lakes, Biomaterials: An Introduction, ch. 14'],
  },
]
