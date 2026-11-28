import type { LibraryChapter } from '../types'

// Library · Foundations and Structure. Summaries in our own words of standard textbook chapters.

export const foundationsChapters: LibraryChapter[] = [
  {
    nodeId: 'classes-of-materials',
    overview: [
      'Materials science links four things: a material\'s **structure**, its **properties**, how it is **processed**, and how it **performs** in service. Change the processing and you change the structure, which changes the properties and so the performance.',
      'Solid materials are grouped into **metals**, **ceramics** and **polymers**, by their bonding and atomic arrangement. **Composites** combine two or more of these. Advanced groups such as semiconductors, biomaterials and nanomaterials cut across these classes and are defined by their use.',
    ],
    keyIdeas: [
      '**Metals** have metallic bonding with delocalized electrons: they conduct heat and electricity, are opaque and lustrous, and are usually ductile and tough.',
      '**Ceramics** are compounds of metals and non-metals (oxides, carbides, nitrides) with ionic or covalent bonds: hard, stiff, heat- and corrosion-resistant, but brittle.',
      '**Polymers** are long carbon-based chain molecules: low density, flexible, easy to shape, but soft and limited to modest temperatures.',
      '**Composites** combine materials so each covers the other\'s weakness, as in glass or carbon fibers in a polymer matrix.',
      'Properties fall into six groups: **mechanical, electrical, thermal, magnetic, optical** and **deteriorative** (how a material degrades).',
      'Choosing a material means balancing **service conditions**, likely **degradation** and **cost**; one material rarely wins on every property.',
    ],
    equations: [],
    terms: [
      { term: 'Structure', definition: 'The arrangement of a material\'s internal parts, from electrons and atoms up to grains seen by eye.' },
      { term: 'Property', definition: 'A material\'s response to a stimulus, such as deformation under a load or current under a voltage.' },
      { term: 'Processing', definition: 'The steps that make and shape a material, such as casting, rolling or heat treatment.' },
      { term: 'Ductility', definition: 'The amount of plastic deformation a material can take before it breaks.' },
      { term: 'Composite', definition: 'A material made of two or more distinct materials, designed to combine their best properties.' },
      { term: 'Biomaterial', definition: 'A material that works in contact with living tissue without harming it.' },
    ],
    sources: ['Callister & Rethwisch, ch. 1 (Introduction)', 'Ashby & Jones, Engineering Materials 1, ch. 1'],
  },
]

export const structureChapters: LibraryChapter[] = [
  {
    nodeId: 'atomic-bonding',
    overview: [
      'Atoms are held together by the attraction between charges. Each bond type comes from how the **valence electrons** are shared or transferred. The bond type explains much of a material\'s behavior: its melting point, stiffness, conductivity and brittleness.',
      'The net force between two atoms is the sum of a long-range **attraction** and a short-range **repulsion**. They balance at the **equilibrium spacing**, where the potential energy is at its minimum. The depth of this energy well is the **bonding energy**.',
    ],
    keyIdeas: [
      '**Ionic bonds** form when electrons transfer from a metal to a non-metal. The bond is non-directional, gives high melting points, and makes the material brittle and insulating (e.g. NaCl, MgO).',
      '**Covalent bonds** share electrons between neighbors. They are directional, can be very strong (diamond, SiC), and usually make materials poor conductors.',
      '**Metallic bonds** are a sea of delocalized electrons around positive ion cores. They are non-directional, give good conduction and let atoms slide, which allows ductility.',
      '**Secondary (van der Waals) bonds**, including hydrogen bonds, come from dipoles. They are weak, but they hold polymer chains together and give water its high boiling point.',
      'A **deeper, narrower energy well** means a higher melting point, a higher elastic modulus and a lower thermal expansion.',
      'Many real bonds are **mixed**. The larger the **electronegativity** difference between two atoms, the more ionic the bond.',
    ],
    equations: [],
    terms: [
      { term: 'Valence electrons', definition: 'The outer-shell electrons that take part in bonding.' },
      { term: 'Electronegativity', definition: 'How strongly an atom attracts shared electrons; differences between atoms set how ionic a bond is.' },
      { term: 'Bonding energy', definition: 'The energy needed to separate two bonded atoms to infinite distance; the depth of the energy well.' },
      { term: 'Equilibrium spacing', definition: 'The distance between atom centers where the attractive and repulsive forces cancel.' },
      { term: 'Dipole', definition: 'A separation of positive and negative charge within a molecule or atom.' },
      { term: 'Hydrogen bond', definition: 'The strongest secondary bond, between hydrogen bonded to F, O or N and a neighboring molecule.' },
    ],
    sources: ['Callister & Rethwisch, ch. 2 (Atomic Structure and Interatomic Bonding)', 'Askeland, ch. 2'],
  },
  {
    nodeId: 'crystal-structures',
    overview: [
      'In a **crystalline** solid the atoms sit in a pattern that repeats in three dimensions. The smallest repeating block is the **unit cell**. Most metals take one of three simple structures: **FCC**, **BCC** or **HCP**. Materials with no long-range order are **amorphous** (non-crystalline).',
      'Crystal structure matters because it decides how closely atoms pack and how easily planes of atoms can slip, which controls density and ductility.',
    ],
    keyIdeas: [
      '**FCC** (Cu, Al, Ni, austenite): 4 atoms per cell, coordination number 12, **APF 0.74**, many slip systems, so usually very ductile.',
      '**BCC** (α-Fe, Cr, W): 2 atoms per cell, coordination number 8, APF 0.68. Often strong, with a ductile-to-brittle transition at low temperature.',
      '**HCP** (Mg, Ti, Zn): coordination number 12, APF 0.74, but few easy slip systems, so it is often less ductile at room temperature.',
      'FCC and HCP are both made of **close-packed planes**; they differ only in the stacking sequence (A-B-C… versus A-B-A-B…).',
      '**Theoretical density** follows from the atoms per cell, the atomic mass and the cell volume.',
      'Points, directions and planes in a crystal are named by **Miller indices**, and properties can depend on direction (**anisotropy**).',
      '**Polymorphism** (allotropy) is when one material has more than one crystal structure, such as iron changing from BCC to FCC on heating.',
    ],
    equations: ['theoretical-density'],
    diagram: 'unit_cells',
    terms: [
      { term: 'Unit cell', definition: 'The smallest repeating unit that builds the whole crystal when stacked.' },
      { term: 'Lattice parameter', definition: 'The edge length of the unit cell.' },
      { term: 'Coordination number', definition: 'The number of nearest-neighbor atoms touching each atom.' },
      { term: 'Atomic packing factor', definition: 'The fraction of the unit cell volume filled by atoms, treated as hard spheres.' },
      { term: 'Miller indices', definition: 'A set of integers (hkl) that names a crystal plane or direction.' },
      { term: 'Polycrystalline', definition: 'Made of many small crystals (grains) with different orientations.' },
      { term: 'Allotropy', definition: 'Different crystal structures of the same element, stable in different temperature ranges.' },
    ],
    sources: ['Callister & Rethwisch, ch. 3 (The Structure of Crystalline Solids)', 'Askeland, ch. 3'],
  },
  {
    nodeId: 'defects-dislocations',
    overview: [
      'No real crystal is perfect. **Imperfections**, or defects, control many properties: strength, diffusion, conductivity and corrosion. Engineers add and arrange defects on purpose, for example by alloying or cold working.',
      'Defects are grouped by dimension: **point** defects (0-D), **line** defects or dislocations (1-D), **interfacial** defects such as grain boundaries (2-D), and **volume** defects such as pores and inclusions (3-D).',
    ],
    keyIdeas: [
      '**Vacancies** are missing atoms. Their number rises **exponentially with temperature**, and they let atoms diffuse.',
      '**Solid solutions** form when solute atoms replace host atoms (**substitutional**) or squeeze between them (**interstitial**, e.g. carbon in iron). The **Hume-Rothery rules** (similar size, structure, electronegativity and valence) predict wide substitutional solubility.',
      '**Dislocations** are lines where the crystal is misaligned. Their movement is what makes metals deform plastically.',
      'An **edge** dislocation has its **Burgers vector** perpendicular to the line; a **screw** dislocation has it parallel. Most real dislocations are mixed.',
      '**Grain boundaries** separate crystals of different orientation. They have extra energy and block dislocation motion.',
      'Other interfaces include **twin boundaries**, **stacking faults** and phase boundaries.',
      'In ionic solids, defects must keep the charge balanced: **Frenkel** (a vacancy plus an interstitial) and **Schottky** (a cation and anion vacancy pair).',
    ],
    equations: ['vacancy-concentration'],
    terms: [
      { term: 'Vacancy', definition: 'An empty lattice site where an atom should be.' },
      { term: 'Self-interstitial', definition: 'A host atom squeezed into a space between lattice sites.' },
      { term: 'Solid solution', definition: 'A crystal with solute atoms mixed in while keeping the host structure.' },
      { term: 'Dislocation', definition: 'A line defect around which atoms are misaligned; its motion causes slip.' },
      { term: 'Burgers vector', definition: 'The size and direction of the lattice distortion around a dislocation.' },
      { term: 'Grain boundary', definition: 'The interface between two crystals with different orientations.' },
      { term: 'Schottky defect', definition: 'A pair of a cation vacancy and an anion vacancy in an ionic solid.' },
    ],
    sources: ['Callister & Rethwisch, ch. 4 (Imperfections in Solids)', 'Hull & Bacon, Introduction to Dislocations, ch. 1'],
  },
  {
    nodeId: 'microstructure-grains',
    overview: [
      '**Microstructure** is the structure seen under a microscope: the size, shape and arrangement of grains and phases. Two parts with the same composition can behave very differently if their microstructures differ.',
      'Microstructure is set by processing (solidification, deformation and heat treatment) and is the main lever engineers use to tune properties.',
    ],
    keyIdeas: [
      'A **grain** is a single crystal inside a polycrystal. Its boundaries show up after polishing and **etching**.',
      '**Smaller grains** give higher strength and often better toughness, because the boundaries block slip (the **Hall–Petch** relation).',
      'At high temperature, grains **grow** to reduce the total boundary area. Fine grains are good at low temperature, but **coarse grains resist creep** better.',
      'A **phase** is a region with uniform structure and composition. A microstructure can contain one or several phases, each with its own amount, size and shape.',
      'Grain size is measured by line intercepts or as an **ASTM grain size number**; a higher number means finer grains.',
      '**Texture** (preferred grain orientation) from rolling or drawing makes properties depend on direction.',
    ],
    equations: ['hall-petch'],
    terms: [
      { term: 'Microstructure', definition: 'The arrangement of grains and phases, typically seen under an optical or electron microscope.' },
      { term: 'Phase', definition: 'A part of a material with uniform physical and chemical character.' },
      { term: 'Etching', definition: 'Chemically attacking a polished surface so that grain boundaries and phases become visible.' },
      { term: 'Grain growth', definition: 'The increase in average grain size at high temperature, driven by lowering boundary energy.' },
      { term: 'ASTM grain size number', definition: 'A standard number for grain size; larger numbers mean more, smaller grains.' },
      { term: 'Texture', definition: 'A non-random distribution of grain orientations.' },
    ],
    sources: ['Callister & Rethwisch, ch. 4 (Microscopic examination) and ch. 7 (grain size reduction)', 'Porter & Easterling, ch. 3'],
  },
]
