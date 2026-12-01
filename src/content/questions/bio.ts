import type { Question } from '../types'

// Applications · Biomaterials.
// Sources: Ratner et al., Biomaterials Science: An Introduction to Materials in Medicine; Park & Lakes, Biomaterials;
// Hench (1991), Bioceramics: From Concept to Clinic; Callister & Rethwisch (biomaterials case studies).

const biocompat: Question[] = [
  {
    id: 'bc-001',
    nodeId: 'biocompatibility',
    type: 'multiple_choice',
    prompt: 'What does "biocompatible" mean?',
    options: [
      'It performs its job with an appropriate host response',
      'It causes no reaction of any kind in the body',
      'It slowly dissolves and is replaced by tissue',
      'It is made from natural rather than synthetic sources',
    ],
    answer: 0,
    explanation:
      'No material is completely inert in the body. Biocompatibility depends on the application: what works in bone may fail in contact with blood.',
  },
  {
    id: 'bc-002',
    nodeId: 'biocompatibility',
    type: 'multiple_choice',
    prompt: 'What happens first when an implant is placed in the body?',
    options: [
      'Proteins adsorb on its surface within seconds',
      'Bone grows into it within the first few minutes',
      'It starts to dissolve as soon as blood touches it',
      'Nothing happens for several weeks while it settles',
    ],
    answer: 0,
    explanation:
      'Cells never meet the bare material; they meet the protein layer on it. Surface chemistry and roughness control which proteins adsorb and how, which steers the rest of the response.',
  },
  {
    id: 'bc-003',
    nodeId: 'biocompatibility',
    type: 'multiple_choice',
    prompt: 'What is the typical end result of the foreign body response to a non-degradable implant in soft tissue?',
    options: [
      'A thin fibrous (collagen) capsule walls off the implant',
      'The implant is digested completely',
      'The implant turns into bone',
      'Blood vessels grow through the implant',
    ],
    answer: 0,
    explanation:
      'Macrophages try and fail to remove the implant, then fibroblasts build a collagen capsule around it. A thin, stable capsule is usually acceptable; a thick or inflamed one is not.',
  },
  {
    id: 'bc-004',
    nodeId: 'biocompatibility',
    type: 'matching',
    prompt: 'Match each type of material–tissue interaction to an example.',
    pairs: [
      { left: 'Bioinert', right: 'Alumina femoral head: minimal interaction, thin capsule' },
      { left: 'Bioactive', right: 'Bioactive glass: bonds chemically to bone' },
      { left: 'Bioresorbable', right: 'Polylactic acid screw: gradually replaced by tissue' },
    ],
    explanation:
      'Biomaterials are often grouped by how they interact with tissue: tolerated, bonded, or replaced over time.',
  },
  {
    id: 'bc-005',
    nodeId: 'biocompatibility',
    type: 'true_false',
    prompt: 'Wear debris from a joint replacement, such as polyethylene particles, can trigger inflammation that dissolves the surrounding bone and loosens the implant.',
    answer: true,
    explanation:
      'Macrophages that engulf micrometer-sized wear particles release signals that activate bone resorption (osteolysis). Wear resistance is therefore a biocompatibility issue, which led to highly crosslinked UHMWPE.',
  },
  {
    id: 'bc-006',
    nodeId: 'biocompatibility',
    type: 'multiple_choice',
    prompt: 'Why is corrosion a biocompatibility concern for metal implants?',
    options: [
      'Released ions can cause allergy or toxicity, and corrosion weakens it',
      'Corrosion products make the implant much heavier over time',
      'Body fluids are not corrosive, so this is only a storage concern',
      'Corrosion changes only the color of the implant, not its function',
    ],
    answer: 0,
    explanation:
      'Body fluids are warm, oxygenated chloride solutions, which are quite aggressive to metals. Implant alloys rely on stable passive films (TiO₂ or Cr₂O₃).',
  },
  {
    id: 'bc-007',
    nodeId: 'biocompatibility',
    type: 'multiple_choice',
    prompt: 'What is the main extra requirement for materials that contact blood, such as heart valves and stents?',
    options: [
      'They must not trigger blood clotting',
      'They must be magnetic so they can be located',
      'They must be transparent to X-rays',
      'They must dissolve within a few days',
    ],
    answer: 0,
    explanation:
      'Adsorbed proteins and activated platelets can start clots that block the device or travel elsewhere. Surface treatments and anticoagulant drugs are used to manage this.',
  },
  {
    id: 'bc-008',
    nodeId: 'biocompatibility',
    type: 'trend',
    prompt: 'Think about the surface of a titanium dental implant.',
    change: 'the surface is made moderately rougher at the micrometer scale (e.g. by grit blasting and acid etching)',
    target: 'bone attachment (osseointegration)',
    answer: 'increases',
    explanation:
      'Micro-rough surfaces give bone cells more area and better anchoring, which speeds up and strengthens direct bone contact compared with machined, smooth surfaces.',
  },
  {
    id: 'bc-009',
    nodeId: 'biocompatibility',
    type: 'multiple_choice',
    prompt: 'Why must the sterilization method be chosen carefully for polymer implants?',
    options: [
      'Gamma rays or steam can break, crosslink or deform the chains',
      'Polymers cannot be sterilized at all, so they are packed sterile',
      'Sterilization makes polymers magnetic, which affects MRI scans',
      'Only metals need sterilizing, since bacteria cannot live on polymers',
    ],
    answer: 0,
    explanation:
      'Gamma irradiation in air can oxidize UHMWPE over time, and steam can melt or hydrolyze some polymers. Ethylene oxide gas or irradiation in inert packaging are alternatives.',
  },
  {
    id: 'bc-010',
    nodeId: 'biocompatibility',
    type: 'cause_effect',
    prompt: 'Select every correct statement.',
    scenario: 'A new alloy is proposed for a permanent hip stem.',
    options: [
      'Its corrosion resistance in warm saline must be tested',
      'The biological effects of any released ions must be evaluated',
      'Its fatigue strength matters, because a hip is loaded millions of times per year',
      'Only its tensile strength matters',
    ],
    answers: [0, 1, 2],
    explanation:
      'Implant materials must satisfy mechanical, corrosion and biological requirements together. People take roughly a million or more steps a year, so fatigue resistance is essential.',
  },
]

const metallic: Question[] = [
  {
    id: 'mi-001',
    nodeId: 'metallic-implants',
    type: 'matching',
    prompt: 'Match each implant alloy to a typical use.',
    pairs: [
      { left: 'Ti-6Al-4V', right: 'Hip stems and dental implants that bond to bone' },
      { left: 'Co–Cr–Mo', right: 'Wear-resistant joint bearing surfaces' },
      { left: '316L stainless steel', right: 'Temporary fracture plates and screws' },
      { left: 'Nitinol (Ni–Ti)', right: 'Self-expanding stents' },
    ],
    explanation:
      'Titanium alloys combine biocompatibility with lower stiffness, Co–Cr alloys resist wear, stainless steel is cheap and easy to form, and Nitinol is superelastic.',
  },
  {
    id: 'mi-002',
    nodeId: 'metallic-implants',
    type: 'multiple_choice',
    prompt: 'What is stress shielding?',
    options: [
      'A stiff implant takes most of the load, so nearby bone resorbs',
      'A coating that shields the implant from corrosion in body fluids',
      'Bone carrying all the load around a flexible implant and fracturing',
      'Lead shielding used to protect patients during X-ray imaging',
    ],
    answer: 0,
    explanation:
      'Bone adapts to the loads it carries (Wolff’s law). Cortical bone has a modulus of about 10–30 GPa, far below stainless steel or Co–Cr (about 200 GPa), so a stiff stem takes the load and the bone thins.',
  },
  {
    id: 'mi-003',
    nodeId: 'metallic-implants',
    type: 'trend',
    prompt: 'Compare hip stems made of different alloys with the same shape.',
    change: 'the elastic modulus of the stem material decreases toward that of bone',
    target: 'stress shielding of the surrounding bone',
    answer: 'decreases',
    explanation:
      'A less stiff stem shares more load with the bone. Ti-6Al-4V (about 110 GPa) shields less than Co–Cr, and β-titanium alloys (around 55–85 GPa) less still.',
  },
  {
    id: 'mi-004',
    nodeId: 'metallic-implants',
    type: 'multiple_choice',
    prompt: 'Why are titanium alloys so well accepted by bone?',
    options: [
      'A stable TiO₂ film resists corrosion and lets bone grow onto it',
      'Titanium slowly dissolves and is turned into new bone',
      'Titanium is magnetic, which helps bone cells line up',
      'Titanium is the stiffest implant metal, so bone is never overloaded',
    ],
    answer: 0,
    explanation:
      'The oxide film re-forms instantly if scratched and is very inert. Dental implants rely on bone bonding directly to it.',
  },
  {
    id: 'mi-005',
    nodeId: 'metallic-implants',
    type: 'multiple_choice',
    prompt: 'Why is implant stainless steel the low-carbon "L" grade (316L)?',
    options: [
      'Low carbon avoids chromium carbides at grain boundaries',
      'Low carbon makes the steel magnetic for imaging',
      'Carbon itself is toxic to the surrounding tissue',
      'Low carbon makes the steel harder and more wear resistant',
    ],
    answer: 0,
    explanation:
      'Chromium carbide formation (sensitization) would leave chromium-depleted zones that corrode. Molybdenum in 316L also improves resistance to chloride pitting in body fluids.',
  },
  {
    id: 'mi-006',
    nodeId: 'metallic-implants',
    type: 'true_false',
    prompt: 'Nitinol stents can be compressed into a thin catheter and spring back to full size in the artery because the alloy is superelastic.',
    answer: true,
    explanation:
      'Under stress, Nitinol’s austenite transforms to martensite and back, allowing recoverable strains of several percent, far more than ordinary metals.',
  },
  {
    id: 'mi-007',
    nodeId: 'metallic-implants',
    type: 'multiple_choice',
    prompt: 'Why are Co–Cr–Mo alloys chosen for bearing surfaces in some joint replacements?',
    options: [
      'High hardness, wear and corrosion resistance',
      'They are the lightest implant metals available',
      'Their stiffness is close to that of bone',
      'They slowly dissolve as the bone heals',
    ],
    answer: 0,
    explanation:
      'Co–Cr femoral heads articulate against polyethylene with low wear. Ti-6Al-4V is a poor bearing material because it galls and wears.',
  },
  {
    id: 'mi-008',
    nodeId: 'metallic-implants',
    type: 'trend',
    prompt: 'A titanium alloy hip stem experiences cyclic loading from walking.',
    change: 'the stem has a rougher, scratched surface instead of a smooth, shot-peened one',
    target: 'its fatigue life',
    answer: 'decreases',
    explanation:
      'Fatigue cracks start at surface stress concentrators. Smooth surfaces and compressive residual stress from peening extend life, which is critical for loads cycled millions of times a year.',
  },
  {
    id: 'mi-009',
    nodeId: 'metallic-implants',
    type: 'multiple_choice',
    prompt: 'Why are many patients tested or monitored when an implant contains nickel?',
    options: [
      'Nickel is a common metal allergen if ions are released',
      'Nickel is radioactive and must be tracked over time in the patient',
      'Nickel makes implants invisible on X-ray images',
      'Nickel dissolves bone directly around the implant',
    ],
    answer: 0,
    explanation:
      'Nickel sensitivity affects a notable fraction of people. Nitinol relies on its titanium-rich oxide surface to limit nickel release.',
  },
  {
    id: 'mi-010',
    nodeId: 'metallic-implants',
    type: 'cause_effect',
    prompt: 'Select every correct statement.',
    scenario: 'A surgeon chooses a titanium-alloy plate over a stainless steel plate for a long-term bone fixation.',
    options: [
      'Titanium’s lower modulus reduces stress shielding',
      'Titanium has excellent corrosion resistance in body fluids',
      'Titanium causes fewer artifacts in MRI images and is non-magnetic',
      'Titanium is the cheaper option',
    ],
    answers: [0, 1, 2],
    explanation:
      'Titanium is lighter, less stiff, highly corrosion resistant and non-magnetic. Its main drawback is cost; stainless steel remains common for temporary fixation.',
  },
]

const bioceramics: Question[] = [
  {
    id: 'bcr-001',
    nodeId: 'bioceramics',
    type: 'multiple_choice',
    prompt: 'Why are alumina and zirconia used for femoral heads in hip replacements?',
    options: [
      'They are very hard, wear-resistant and bioinert',
      'They bond chemically to bone',
      'They dissolve and are replaced by bone',
      'They are very ductile',
    ],
    answer: 0,
    explanation:
      'Polished ceramic heads produce far less wear debris than metal heads. Their brittleness is managed with high-purity, fine-grained material and careful design.',
  },
  {
    id: 'bcr-002',
    nodeId: 'bioceramics',
    type: 'multiple_choice',
    prompt: 'Why is HA a good coating for bone implants?',
    options: [
      'It resembles bone mineral, so bone bonds to it',
      'It is the strongest ceramic known, so it never wears',
      'It is a metal, so it conducts heat away from tissue',
      'It prevents proteins from adsorbing on the implant',
    ],
    answer: 0,
    explanation:
      'Bone mineral is a calcium phosphate close to hydroxyapatite. HA coatings on titanium stems speed up bone attachment.',
  },
  {
    id: 'bcr-003',
    nodeId: 'bioceramics',
    type: 'true_false',
    prompt: 'Bulk HA is too brittle to be used alone for heavily loaded implants, which is why it is mostly used as a coating or filler.',
    answer: true,
    explanation:
      'HA has low fracture toughness (around 1 MPa·√m). Putting a thin coating on a tough metal core combines bone bonding with load-bearing ability.',
  },
  {
    id: 'bcr-004',
    nodeId: 'bioceramics',
    type: 'multiple_choice',
    prompt: 'How does bioactive glass (such as 45S5 Bioglass) bond to bone?',
    options: [
      'It forms a surface apatite layer that bone bonds to',
      'It melts slightly at body temperature and fuses with bone',
      'It is glued to the bone with acrylic cement',
      'It forms metallic bonds with the calcium in bone',
    ],
    answer: 0,
    explanation:
      'Sodium and calcium ions leave the glass, a silica-rich gel forms, and calcium phosphate deposits on it as an apatite layer within hours to days. Bone and even soft tissue can bond to it.',
  },
  {
    id: 'bcr-005',
    nodeId: 'bioceramics',
    type: 'trend',
    prompt: 'Compare calcium phosphate bone substitutes.',
    change: 'the material is β-tricalcium phosphate instead of dense, well-crystallized HA',
    target: 'the rate at which the body resorbs it',
    answer: 'increases',
    explanation:
      'β-tricalcium phosphate is more soluble than HA, so it is gradually resorbed and replaced by new bone. Mixtures of the two let the resorption rate be tuned.',
  },
  {
    id: 'bcr-006',
    nodeId: 'bioceramics',
    type: 'multiple_choice',
    prompt: 'What is "low-temperature degradation" of zirconia implants?',
    options: [
      'Slow surface change from tetragonal to monoclinic in body fluids',
      'Zirconia melting slowly at body temperature over many years',
      'Zirconia becoming magnetic, which interferes with imaging',
      'Zirconia dissolving completely in the acidic joint fluid',
    ],
    answer: 0,
    explanation:
      'Water speeds up the tetragonal-to-monoclinic transformation that gives zirconia its toughness. Some zirconia heads failed this way in the early 2000s; alumina-toughened zirconia composites reduce the risk.',
  },
  {
    id: 'bcr-007',
    nodeId: 'bioceramics',
    type: 'trend',
    prompt: 'Alumina femoral heads are made with different grain sizes.',
    change: 'the grain size is made finer (with high purity and density)',
    target: 'the strength and reliability of the head',
    answer: 'increases',
    explanation:
      'Finer grains mean smaller flaws and higher strength. Modern medical alumina has much finer grains than early versions, which cut fracture rates dramatically.',
  },
  {
    id: 'bcr-008',
    nodeId: 'bioceramics',
    type: 'multiple_choice',
    prompt: 'Why is a ceramic-on-ceramic hip bearing attractive?',
    options: [
      'Very little wear debris, so less particle-driven bone loss',
      'It is the cheapest type of bearing available',
      'It can never fracture, even after a severe fall',
      'It is soft, so it squeaks less than metal bearings',
    ],
    answer: 0,
    explanation:
      'Hard, smooth ceramics wear far less than polyethylene. The trade-offs are a small fracture risk and occasional squeaking.',
  },
  {
    id: 'bcr-009',
    nodeId: 'bioceramics',
    type: 'true_false',
    prompt: 'Bioactive glasses can bond to soft tissue as well as to bone.',
    answer: true,
    explanation:
      'Some compositions, such as 45S5, form their apatite layer fast enough that soft tissue such as collagen can attach. This is unusual among biomaterials.',
  },
  {
    id: 'bcr-010',
    nodeId: 'bioceramics',
    type: 'cause_effect',
    prompt: 'Select every correct statement.',
    scenario: 'A dentist fills a bone defect with porous calcium phosphate granules.',
    options: [
      'Bone can grow into the pores',
      'The granules provide a scaffold that new bone builds on (osteoconduction)',
      'A more resorbable calcium phosphate would be replaced by bone faster',
      'The granules must be fully dense to work',
    ],
    answers: [0, 1, 2],
    explanation:
      'Interconnected porosity lets cells and blood vessels move in. Resorbable phases make room for new bone. Dense granules would block ingrowth.',
  },
]

const biodegradable: Question[] = [
  {
    id: 'bd-001',
    nodeId: 'biodegradable-materials',
    type: 'multiple_choice',
    prompt: 'What is the main clinical advantage of a biodegradable bone screw?',
    options: [
      'No second surgery: it dissolves as the bone heals',
      'It is always stronger than a titanium screw',
      'It never causes any reaction in the tissue',
      'It stays in place permanently, like a metal screw',
    ],
    answer: 0,
    explanation:
      'Temporary fixation is only needed for weeks to months. A device that gradually disappears avoids removal surgery and long-term stress shielding.',
  },
  {
    id: 'bd-002',
    nodeId: 'biodegradable-materials',
    type: 'multiple_choice',
    prompt: 'How do PLA and PGA degrade in the body?',
    options: [
      'Hydrolysis of ester bonds',
      'Melting at body temperature',
      'Rusting like steel',
      'Evaporating slowly through the skin',
    ],
    answer: 0,
    explanation:
      'Water breaks the ester links, lowering molecular weight until fragments are absorbed. The acids are metabolized, though a burst of acid can irritate tissue.',
  },
  {
    id: 'bd-003',
    nodeId: 'biodegradable-materials',
    type: 'trend',
    prompt: 'Compare biodegradable polyesters.',
    change: 'the polymer is PGA instead of PLA',
    target: 'the degradation rate',
    answer: 'increases',
    explanation:
      'PGA is more hydrophilic, so water attacks it faster; it loses strength in weeks, while PLA takes months to years. PLGA copolymers let surgeons choose rates in between.',
  },
  {
    id: 'bd-004',
    nodeId: 'biodegradable-materials',
    type: 'trend',
    prompt: 'Compare PLA devices of the same shape.',
    change: 'the crystallinity of the PLA increases',
    target: 'the degradation rate',
    answer: 'decreases',
    explanation:
      'Water penetrates crystalline regions slowly, so amorphous regions are attacked first. Highly crystalline PLA can persist for years.',
  },
  {
    id: 'bd-005',
    nodeId: 'biodegradable-materials',
    type: 'multiple_choice',
    prompt: 'What happens when a magnesium alloy implant degrades in the body?',
    options: [
      'It corrodes, releasing Mg²⁺ ions and hydrogen gas',
      'It slowly turns into titanium oxide where it touches the bone',
      'It melts gradually at body temperature',
      'It becomes stronger as it absorbs calcium',
    ],
    answer: 0,
    explanation:
      'Magnesium reacts with water: Mg + 2H₂O → Mg(OH)₂ + H₂. Magnesium ions are naturally present in the body, but hydrogen released too quickly can form gas pockets.',
  },
  {
    id: 'bd-006',
    nodeId: 'biodegradable-materials',
    type: 'multiple_choice',
    prompt: 'Why is magnesium attractive for bone implants besides being degradable?',
    options: [
      'Its modulus is closer to bone, reducing stress shielding',
      'It is the stiffest metal available, so it never bends under body loads',
      'It never corrodes, so it stays strong until removed',
      'It is heavier than steel, which helps bone grow denser',
    ],
    answer: 0,
    explanation:
      'Magnesium’s density (about 1.74 g/cm³) and stiffness are close to those of bone, and it is stronger than biodegradable polymers.',
  },
  {
    id: 'bd-007',
    nodeId: 'biodegradable-materials',
    type: 'true_false',
    prompt: 'A key design goal for biodegradable implants is that they lose strength at about the same rate as the tissue heals and takes over the load.',
    answer: true,
    explanation:
      'Too fast, and the bone or vessel is unsupported before it heals. Too slow, and the device behaves like a permanent implant.',
  },
  {
    id: 'bd-008',
    nodeId: 'biodegradable-materials',
    type: 'cause_effect',
    prompt: 'Select every way to slow down the degradation.',
    scenario: 'A magnesium alloy stent degrades too quickly in early tests.',
    options: [
      'Refine alloy purity, since iron and nickel impurities cause fast galvanic corrosion',
      'Add a protective coating',
      'Alloy with elements that form a more protective surface layer',
      'Add more iron impurities',
    ],
    answers: [0, 1, 2],
    explanation:
      'Impurities form tiny galvanic cells with magnesium. High-purity alloys, rare-earth or zinc additions and polymer or ceramic coatings are used to control the rate.',
  },
  {
    id: 'bd-009',
    nodeId: 'biodegradable-materials',
    type: 'multiple_choice',
    prompt: 'Which everyday medical product commonly uses biodegradable polymers?',
    options: ['Absorbable surgical sutures', 'Hip replacement stems', 'Ceramic dental crowns', 'Titanium pacemaker cases'],
    answer: 0,
    explanation:
      'PGA and PLGA sutures hold wounds closed for a few weeks and then dissolve, so they do not need removal.',
  },
  {
    id: 'bd-010',
    nodeId: 'biodegradable-materials',
    type: 'trend',
    prompt: 'Think about a large, thick PLA implant compared with a thin one.',
    change: 'the implant gets thicker',
    target: 'the risk of acid build-up and faster degradation inside the bulk',
    answer: 'increases',
    explanation:
      'Acidic degradation products trapped inside a thick part catalyze further hydrolysis (autocatalysis), so the interior can degrade faster than the surface and release acid in a burst.',
  },
]

const scaffolds: Question[] = [
  {
    id: 'ts-001',
    nodeId: 'tissue-scaffolds',
    type: 'multiple_choice',
    prompt: 'What is a tissue engineering scaffold for?',
    options: [
      'A temporary porous structure that guides new tissue, then degrades',
      'A permanent metal implant that replaces a whole bone',
      'A coating that stops cells from attaching to an implant',
      'A slow-release pill that delivers growth factors',
    ],
    answer: 0,
    explanation:
      'The scaffold mimics the ECM: it gives cells something to attach to and a 3D shape to fill, and it is replaced by new tissue over time.',
  },
  {
    id: 'ts-002',
    nodeId: 'tissue-scaffolds',
    type: 'multiple_choice',
    prompt: 'Why must scaffold pores be interconnected?',
    options: [
      'So cells, nutrients and blood vessels reach the interior',
      'To make the scaffold heavier and more stable',
      'To keep cells out until the scaffold has degraded',
      'So the scaffold dissolves only from the outside in',
    ],
    answer: 0,
    explanation:
      'Isolated pores cannot be reached. Cells deeper than a few hundred micrometers from a nutrient supply die without blood vessels growing in.',
  },
  {
    id: 'ts-003',
    nodeId: 'tissue-scaffolds',
    type: 'multiple_choice',
    prompt: 'For bone ingrowth, scaffold pores typically need to be at least about:',
    options: ['100 µm across', '1 nm across', '10 mm across', '0.1 µm across'],
    answer: 0,
    explanation:
      'Pores of roughly 100 µm and up (often 200–500 µm is targeted) allow bone cells and blood vessels to grow in. Much smaller pores block ingrowth; much larger ones weaken the scaffold.',
  },
  {
    id: 'ts-004',
    nodeId: 'tissue-scaffolds',
    type: 'trend',
    prompt: 'Compare scaffolds made of the same material.',
    change: 'the porosity increases',
    target: 'the scaffold’s strength and stiffness',
    answer: 'decreases',
    explanation:
      'More open space means less material carrying load. This is the central trade-off in scaffold design: enough porosity for tissue growth, enough strength to survive implantation and use.',
  },
  {
    id: 'ts-005',
    nodeId: 'tissue-scaffolds',
    type: 'matching',
    prompt: 'Match each scaffold fabrication method to what it produces.',
    pairs: [
      { left: 'Electrospinning', right: 'Mats of nanofibers resembling natural collagen fibers' },
      { left: '3D printing', right: 'Precisely designed pore shapes and patient-specific outer shapes' },
      { left: 'Salt leaching', right: 'Pores left where dissolved salt crystals were' },
      { left: 'Freeze-drying', right: 'Pores left where ice crystals sublimated' },
    ],
    explanation:
      'Each method gives a different control over pore size, shape and interconnection. 3D printing gives the most control.',
  },
  {
    id: 'ts-006',
    nodeId: 'tissue-scaffolds',
    type: 'true_false',
    prompt: 'Ideally, a scaffold degrades at roughly the same rate that new tissue forms.',
    answer: true,
    explanation:
      'The scaffold should hand over its support gradually. Too fast and the tissue collapses; too slow and the scaffold gets in the way of the new tissue.',
  },
  {
    id: 'ts-007',
    nodeId: 'tissue-scaffolds',
    type: 'multiple_choice',
    prompt: 'Why are the surfaces of polymer scaffolds sometimes coated with proteins or short peptide sequences?',
    options: [
      'To help cells recognize and attach to it',
      'To make the scaffold waterproof',
      'To stop the scaffold from degrading',
      'To make the scaffold visible on X-ray images',
    ],
    answer: 0,
    explanation:
      'Cells attach through receptors that bind specific protein sequences, such as the RGD peptide found in fibronectin. Synthetic polymers often lack these signals.',
  },
  {
    id: 'ts-008',
    nodeId: 'tissue-scaffolds',
    type: 'trend',
    prompt: 'Cells sense the stiffness of the material they grow on.',
    change: 'a scaffold for bone is made much softer than bone tissue',
    target: 'how well it supports bone-forming behavior of stem cells',
    answer: 'decreases',
    explanation:
      'Stem cells tend to follow the stiffness cues of their surroundings: soft substrates favor soft-tissue types, stiffer ones favor bone. Matching stiffness to the target tissue helps.',
  },
  {
    id: 'ts-009',
    nodeId: 'tissue-scaffolds',
    type: 'multiple_choice',
    prompt: 'Why is PCL popular for 3D-printed scaffolds?',
    options: [
      'It melts near 60 °C, prints easily and degrades slowly',
      'It is a ceramic, so it bonds directly to bone',
      'It never degrades, so it supports tissue permanently',
      'It is as stiff as steel, so scaffolds can carry full loads',
    ],
    answer: 0,
    explanation:
      'PCL’s low melting point makes melt extrusion easy, and its slow degradation suits long healing times. It is often combined with calcium phosphates for bone.',
  },
  {
    id: 'ts-010',
    nodeId: 'tissue-scaffolds',
    type: 'cause_effect',
    prompt: 'Select every likely cause.',
    scenario: 'In a thick scaffold, cells survive near the surface but die in the center.',
    options: [
      'Nutrients and oxygen cannot diffuse far enough into the center',
      'Pores are too small or poorly interconnected',
      'Blood vessels have not yet grown into the center',
      'The center has too many nutrients',
    ],
    answers: [0, 1, 2],
    explanation:
      'Without vascularization, cells depend on diffusion, which only reaches a few hundred micrometers. Larger, connected pores and growth factors that encourage blood vessels help.',
  },
]

export const bioQuestions: Question[] = [...biocompat, ...metallic, ...bioceramics, ...biodegradable, ...scaffolds]
