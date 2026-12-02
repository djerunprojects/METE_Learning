import type { SkillLesson } from '../types'

// Lessons for Metallography & Sample Preparation, Transmission Electron Microscopy, Ternary Phase Diagrams,
// Polymerization and Dielectric, Piezo- & Ferroelectric Materials (added in version 2.2).
// Sources: Vander Voort, Metallography: Principles and Practice; ASM Handbook Vol. 9 (metallography);
// Williams & Carter, Transmission Electron Microscopy; Goodhew, Humphreys & Beanland, Electron Microscopy and Analysis;
// West, Ternary Equilibrium Diagrams; Rhines, Phase Diagrams in Metallurgy; Odian, Principles of Polymerization;
// Young & Lovell, Introduction to Polymers; Callister & Rethwisch (ch. 14, 18); Moulson & Herbert, Electroceramics.

export const plusSkillLessonsB: SkillLesson[] = [
  {
    nodeId: 'metallography',
    cards: [
      {
        title: 'Seeing the microstructure',
        body: [
          '**Metallography** is the preparation and study of a metal’s microstructure, usually with a reflected-light microscope.',
          'A rough, sawn surface shows nothing: scratches scatter the light. The goal is a flat, scratch-free, undamaged surface that shows the **true structure**.',
          'The steps are: **sectioning**, **mounting**, **grinding**, **polishing** and **etching**.',
        ],
      },
      {
        title: 'Cutting and mounting',
        body: [
          'A sample is cut with an abrasive wheel under plenty of **coolant**. Overheating can temper martensite or recrystallize a cold-worked metal and give a false picture.',
          'Choosing **where** to cut matters: a transverse section shows grain shape across a rolled bar; a longitudinal one shows elongated grains and stringers of inclusions.',
          'Small samples are **mounted** in a polymer (hot-compression phenolic or cold-setting epoxy) so they are easy to hold and their edges stay flat, which matters for coatings and case depth.',
        ],
      },
      {
        title: 'Grinding and polishing',
        body: [
          '**Grinding** uses silicon carbide papers of ever finer grit (for example 240 → 400 → 800 → 1200). Each step removes the damage of the step before.',
          '**Polishing** uses diamond suspensions (such as 6, 3 and 1 µm) on cloths, often finished with colloidal silica or alumina.',
          'Each stage must remove the **deformed layer** left by the previous one; skipping a step leaves scratches or smeared metal that hides the true structure.',
          'An as-polished surface already shows **inclusions**, **porosity**, cracks and graphite in cast iron, because they reflect light differently.',
        ],
      },
      {
        title: 'Etching',
        body: [
          'A polished metal looks like a mirror. **Etching** attacks the surface selectively so features show contrast:',
          '- **Grain boundaries** etch faster because their atoms are less tightly bound; they appear as dark lines.',
          '- Different **phases** and grain orientations etch at different rates, so they look lighter or darker.',
          'Common etchants: **nital** (nitric acid in ethanol) for carbon steels, **picral** for pearlite and carbides, Keller’s reagent for aluminum. Over-etching blurs detail; under-etching shows too little.',
        ],
      },
      {
        title: 'Reading and measuring',
        body: [
          'In steel etched with nital, **ferrite** looks light, **pearlite** looks dark at low magnification and shows its lamellae at high magnification, and **martensite** shows needles or plates.',
          '**Quantitative metallography** measures features: **grain size** by counting intercepts on test lines (the ASTM grain-size number), **phase fractions** by point counting.',
          'Light microscopy resolves about 0.2 µm; finer features such as pearlite spacing in fine steels, precipitates or dislocations need an SEM or TEM.',
        ],
      },
    ],
    keyPoints: [
      'Steps: section, mount, grind, polish, etch, then examine.',
      'Each step removes the damage of the one before; heat and smearing give false structures.',
      'As-polished surfaces show inclusions, pores and graphite; etching reveals grains and phases.',
      'Grain boundaries etch faster and appear as dark lines.',
      'Intercept counting gives grain size; point counting gives phase fractions.',
    ],
  },
  {
    nodeId: 'tem',
    cards: [
      {
        title: 'Looking through the sample',
        formula: 'electron-wavelength',
        body: [
          'A **transmission electron microscope** sends a beam of high-energy electrons (typically 100–300 kV) **through** a very thin sample and forms an image from the electrons that come out.',
          'At 200 kV the electron wavelength is only about 0.0025 nm, so the resolution limit is set by lens aberrations, not by wavelength: modern instruments resolve below 0.1 nm, single atomic columns.',
          'The price: samples must be thinner than about 100 nm, and the field of view is tiny.',
        ],
      },
      {
        title: 'Inside the column',
        diagram: 'tem_column',
        body: [
          'An **electron gun** produces the beam; **condenser lenses** set how it illuminates the specimen.',
          'The **objective lens**, just below the specimen, forms the first image and the diffraction pattern; it decides the resolution.',
          'An **objective aperture** below it selects which electrons form the image. **Projector lenses** magnify the image onto a fluorescent screen or camera.',
          'The whole column is under high **vacuum**, because air would scatter the electrons.',
        ],
      },
      {
        title: 'Diffraction and contrast',
        body: [
          'A crystal diffracts electrons, just like X-rays. **Selected-area electron diffraction** (**SAED**) gives a spot pattern from one grain, showing its crystal structure and orientation.',
          '**Bright-field** image: the aperture lets only the direct beam through. Strongly diffracting regions look **dark**.',
          '**Dark-field** image: only one diffracted beam is used. Regions that diffract into that beam look **bright**, so one phase or one set of grains can be singled out.',
          'Where the lattice is bent, near a **dislocation**, diffraction changes locally, so dislocations appear as dark lines in bright field. This is **diffraction contrast**.',
        ],
      },
      {
        title: 'Making thin foils',
        body: [
          'Metals are cut to discs, ground to about 0.1 mm and then **electropolished** in a jet until a hole appears; the edges of the hole are thin enough.',
          'Ceramics and semiconductors are thinned by **ion milling**. A **focused ion beam** (**FIB**) can cut a thin slice from an exact spot, such as one grain boundary or a device.',
          'Preparation can create artifacts: extra dislocations from handling, or surface damage from ions.',
        ],
      },
      {
        title: 'What TEM shows',
        body: [
          '- **Dislocations**: density, arrangement, networks and tangles after deformation or creep.',
          '- **Precipitates**: size and spacing of fine particles such as GP zones and γ′ in superalloys.',
          '- **Interfaces**: grain boundaries, twins, stacking faults.',
          '- **Atomic structure** in high-resolution (**HRTEM**) and **STEM** images; chemistry by EDS and **EELS**.',
          'Because the volume examined is tiny, TEM results are combined with light microscopy and SEM to see whether they represent the whole part.',
        ],
      },
    ],
    keyPoints: [
      'TEM transmits high-energy electrons through samples thinner than about 100 nm.',
      'Very short electron wavelengths allow sub-nanometer resolution.',
      'Bright field uses the direct beam; dark field uses one diffracted beam.',
      'Dislocations and precipitates are seen by diffraction contrast.',
      'Foils are made by electropolishing, ion milling or FIB.',
    ],
  },
  {
    nodeId: 'ternary-phase-diagrams',
    cards: [
      {
        title: 'Three components, one triangle',
        body: [
          'Many alloys have three or more main elements: stainless steels (Fe–Cr–Ni), solders (Sn–Ag–Cu), refractories (CaO–Al₂O₃–SiO₂).',
          'At fixed pressure a binary diagram needs two axes: composition and temperature. A ternary needs **three**: two for composition and one for temperature, so the full diagram is a **triangular prism**.',
          'We usually read it in slices: **isothermal sections** at one temperature, **vertical sections** (isopleths), or a **liquidus projection** viewed from above.',
        ],
      },
      {
        title: 'Reading the Gibbs triangle',
        body: [
          'Compositions are plotted on an equilateral **Gibbs triangle**. Each corner is a pure component; each edge is a binary system.',
          'The amount of a component is read by its distance from the **opposite edge**: zero on that edge, 100% at its own corner.',
          'Lines parallel to an edge have a constant amount of the opposite corner’s component.',
          'A line from a corner to the opposite edge keeps the **ratio** of the other two components constant: adding more of the corner element moves the alloy along it.',
        ],
      },
      {
        title: 'Isothermal sections',
        diagram: 'ternary_section',
        body: [
          'At one temperature the triangle splits into phase fields:',
          '- **One-phase fields**: any composition inside is a single phase.',
          '- **Two-phase fields**: crossed by **tie lines**, which join the two phase compositions in equilibrium. Unlike binaries, tie lines must be **measured**; they are not simply horizontal.',
          '- **Three-phase tie triangles**: every alloy inside contains the same three phases, whose compositions are the triangle’s corners.',
          'The lever rule works along a tie line; inside a tie triangle a **center-of-gravity rule** gives the three phase amounts.',
        ],
      },
      {
        title: 'The phase rule in three components',
        formula: 'phase-rule',
        body: [
          'With C = 3 at constant pressure, F = C − P + 1 = 4 − P.',
          '- One phase: F = 3 (two compositions and temperature).',
          '- Two phases: F = 2. Three phases: F = 1, so three-phase equilibria run over a **temperature range**.',
          '- Four phases (such as a liquid and three solids): F = 0, an invariant point, the **ternary eutectic**.',
          'That is why a binary eutectic happens at one temperature, but a ternary three-phase reaction is spread out, and only the four-phase reaction is fixed.',
        ],
      },
      {
        title: 'Liquidus projections and solidification',
        body: [
          'A **liquidus projection** shows the liquidus surface from above, with contour lines (isotherms) and **valleys** where two solids crystallize together.',
          'Valleys run downhill to the **ternary eutectic point**, the lowest-melting composition.',
          'An alloy solidifies first as one solid, then the liquid composition moves to a valley and two solids form together, then it runs along the valley to the ternary eutectic, where the last liquid freezes as three solids.',
          'Engineers use ternary diagrams to design solders, refractories, slags and stainless steels, and **CALPHAD** software computes them for many components.',
        ],
      },
    ],
    keyPoints: [
      'Ternary compositions are plotted on the Gibbs triangle; corners are pure components.',
      'A component’s amount is read by distance from the opposite edge.',
      'Isothermal sections show one-, two- and three-phase fields; tie lines must be measured.',
      'At constant pressure F = 4 − P: three-phase reactions span a temperature range; four-phase ones are invariant.',
      'Liquidus projections show valleys running down to the ternary eutectic.',
    ],
  },
  {
    nodeId: 'polymerization',
    cards: [
      {
        title: 'Linking small molecules into chains',
        body: [
          '**Polymerization** joins small molecules, **monomers**, into long chains. How it happens decides the molecular weight, structure and properties of the polymer.',
          'There are two main mechanisms:',
          '- **Chain growth** (addition): monomers add one at a time to a reactive chain end. Examples: polyethylene, PP, PVC, polystyrene, PMMA.',
          '- **Step growth** (condensation): any two molecules with reactive groups can join; chains build up from dimers, trimers and so on. Examples: nylons, polyesters (PET), polycarbonate, epoxies, polyurethanes.',
        ],
      },
      {
        title: 'Chain growth: initiation, propagation, termination',
        body: [
          'A monomer with a C=C double bond (a **vinyl** monomer) is attacked by an **initiator**, often a free radical made by heating a peroxide.',
          '- **Initiation**: the radical opens a double bond and becomes a chain end.',
          '- **Propagation**: thousands of monomers add in a fraction of a second.',
          '- **Termination**: two radical ends combine or swap a hydrogen, and the chain stops growing.',
          'Long chains form right from the start, while most monomer is still unreacted. Other routes use ions or catalysts: **Ziegler–Natta** and metallocene catalysts make linear HDPE and stereoregular (isotactic) polypropylene.',
        ],
      },
      {
        title: 'Step growth and the Carothers equation',
        formula: 'carothers',
        body: [
          'In step growth, functional groups such as acids with amines or alcohols react, often releasing a small molecule like **water**.',
          'Monomers disappear early, but chains stay **short** until almost every group has reacted.',
          'The **Carothers equation** shows this: at 95% conversion the average chain has only 20 units; it takes about 99% to reach 100.',
          'So step-growth polymers need very pure monomers, an exact **1:1 balance** of reacting groups and removal of the by-product (water) to drive the reaction.',
        ],
      },
      {
        title: 'Molecular weight and its spread',
        body: [
          'A polymer is a mixture of chains of different lengths. We describe it with averages: number-average M_n and weight-average M_w.',
          'The **polydispersity index** (**PDI** = M_w / M_n) measures the spread: about 2 for typical step growth, 1.5–2 or higher for radical chain growth, close to 1 for **living** polymerization.',
          'Higher molecular weight raises strength, toughness and melt viscosity; processing needs a balance.',
          'Chain-transfer agents, temperature and initiator amount control chain length.',
        ],
      },
      {
        title: 'Structure from the reaction',
        body: [
          '- **Functionality**: monomers with two reactive groups give linear chains; three or more give **branched** or **crosslinked networks** (thermosets such as epoxies and phenolics).',
          '- **Copolymers**: two monomers can be arranged randomly, alternating, in **blocks** or as **grafts**, giving properties neither homopolymer has (for example ABS and SBS rubber).',
          '- **Tacticity**: catalysts can place side groups all on one side (isotactic), alternating (syndiotactic) or randomly (atactic); isotactic PP crystallizes, atactic PP does not.',
          'Industrial methods: **bulk**, **solution**, **suspension** and **emulsion** polymerization, chosen for heat removal and product form.',
        ],
      },
    ],
    keyPoints: [
      'Chain growth adds monomers to an active chain end; long chains form immediately.',
      'Step growth joins any two reactive molecules; long chains form only at very high conversion.',
      'Carothers: X_n = 1/(1 − p), so step growth needs near-complete reaction and balanced groups.',
      'PDI = M_w / M_n describes the spread of chain lengths.',
      'Functionality, copolymer type and tacticity follow from the chemistry and catalyst.',
    ],
  },
  {
    nodeId: 'dielectrics-ferroelectrics',
    cards: [
      {
        title: 'Insulators that store charge',
        formula: 'capacitance',
        body: [
          'A **dielectric** is an electrical insulator that becomes **polarized** in an electric field: its charges shift slightly and form dipoles.',
          'Placed between capacitor plates, a dielectric raises the capacitance by its **dielectric constant** ε_r. Air has about 1, polymers 2–4, alumina about 10, barium titanate over 1000.',
          'A good capacitor dielectric also needs high **dielectric strength** (the field it can take before breaking down) and low **loss**.',
        ],
      },
      {
        title: 'Where polarization comes from',
        formula: 'dielectric-polarization',
        body: [
          '- **Electronic**: the electron cloud shifts relative to the nucleus. Present in all materials, works up to optical frequencies.',
          '- **Ionic**: positive and negative ions move apart, as in NaCl or alumina.',
          '- **Orientation**: permanent dipoles, such as in water or PVC, rotate toward the field.',
          'Each mechanism needs time to respond, so the dielectric constant **falls** as frequency rises and the slower mechanisms drop out; near those frequencies energy is lost as heat.',
        ],
      },
      {
        title: 'Piezoelectricity',
        body: [
          'In crystals without a center of symmetry, **stress produces a voltage**, and a voltage produces a strain: the **piezoelectric effect**.',
          'Quartz, **PZT** (lead zirconate titanate) and the polymer **PVDF** are piezoelectric.',
          'Uses: sensors and microphones (stress → voltage), actuators, ultrasonic transducers and inkjet heads (voltage → motion), and quartz crystal oscillators in clocks.',
          'Polycrystalline ceramics must first be **poled**: a strong field at high temperature lines up their domains so the effects of the grains add rather than cancel.',
        ],
      },
      {
        title: 'Ferroelectrics and hysteresis',
        diagram: 'ferro_loop',
        body: [
          'A **ferroelectric** has a **spontaneous polarization** that an applied field can switch. Barium titanate is the classic example: below about 120 °C its Ti⁴⁺ ion sits off center in a tetragonal cell.',
          'Regions of equal polarization are **domains**. Cycling the field traces a **hysteresis loop**:',
          '- **Saturation**: all domains aligned.',
          '- **Remanent polarization**: what remains when the field is removed.',
          '- **Coercive field**: the reverse field needed to bring polarization back to zero.',
          'This two-state memory is used in ferroelectric memory chips.',
        ],
      },
      {
        title: 'The Curie temperature and applications',
        body: [
          'Above the **Curie temperature** the off-center distortion disappears, the crystal becomes cubic and **paraelectric**, and spontaneous polarization is lost.',
          'Near the Curie temperature the dielectric constant peaks, which is why BaTiO₃-based ceramics give the high capacitance of **multilayer ceramic capacitors** (**MLCCs**); dopants flatten the peak over the working range.',
          'All ferroelectrics are piezoelectric, but not all piezoelectrics (quartz, for example) are ferroelectric.',
          'Because PZT contains lead, lead-free alternatives such as potassium sodium niobate are being developed.',
        ],
      },
    ],
    keyPoints: [
      'Dielectrics are insulators that polarize; ε_r scales the capacitance.',
      'Electronic, ionic and orientation polarization respond at different frequencies.',
      'Piezoelectrics turn stress into voltage and voltage into strain; ceramics need poling.',
      'Ferroelectrics have switchable polarization and a hysteresis loop.',
      'Above the Curie temperature a ferroelectric becomes paraelectric.',
    ],
  },
]
