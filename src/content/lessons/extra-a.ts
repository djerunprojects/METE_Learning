import type { LessonCard } from '../types'

// Extra lesson cards (bringing every lesson to five): Foundations, Structure, Thermodynamics, Kinetics,
// Mechanical Properties and Characterization.
// Sources: Callister & Rethwisch; Askeland; Porter & Easterling; Dieter; Cullity; Williams & Carter.

export const extraCardsA: Record<string, LessonCard[]> = {
  'classes-of-materials': [
    {
      title: 'Advanced and emerging materials',
      body: [
        'Beyond the four families, engineers often talk about groups defined by **function** rather than bonding:',
        '- **Semiconductors** (silicon, gallium arsenide) whose conductivity is controlled by tiny additions of dopants.',
        '- **Biomaterials** that work in contact with the body, from titanium implants to resorbable polymers.',
        '- **Smart materials** that respond to a stimulus: shape-memory alloys, piezoelectrics, magnetostrictive alloys.',
        '- **Nanomaterials** such as carbon nanotubes and graphene, whose properties depend on their tiny size.',
        'They are still built from the same atoms and bonds; the families are a map, not a set of walls.',
      ],
    },
  ],
  'atomic-bonding': [
    {
      title: 'Mixed bonding',
      body: [
        'Real materials rarely have one pure bond type. Bonding is a **spectrum** set by the difference in **electronegativity** between the atoms:',
        '- A large difference (Na and Cl) gives mostly **ionic** bonding.',
        '- A small difference between nonmetals (Si and C) gives mostly **covalent** bonding.',
        '- Many ceramics, such as SiO₂ and Al₂O₃, are **partly ionic and partly covalent**.',
        'Intermetallic compounds mix metallic and covalent character, which makes them strong at high temperature but often brittle.',
      ],
    },
    {
      title: 'Secondary bonds matter more than they seem',
      body: [
        'Weak bonds have big effects:',
        '- **Hydrogen bonds** give water its unusually high boiling point and hold nylon chains together, raising its melting point and stiffness.',
        '- **Van der Waals** forces let geckos stick to walls and let graphite layers slide, making it a dry lubricant.',
        '- Polymers with polar groups (nylon, PVC) absorb more water and have higher glass transitions than nonpolar polyethylene.',
        'When a material softens at low temperature, look first for weak bonds between molecules.',
      ],
    },
  ],
  'crystal-structures': [
    {
      title: 'Directions, planes and amorphous solids',
      body: [
        '**Miller indices** name directions [uvw] and planes (hkl) in a crystal. Slip, cleavage and diffraction all happen on particular planes, so these labels are used everywhere.',
        'Not every solid is crystalline. **Amorphous** solids such as window glass and many polymers have only **short-range order**. Fast cooling or complicated molecules prevent atoms from arranging into a lattice.',
        'Even metals can be amorphous: **metallic glasses** are made by cooling some alloys extremely quickly. They are strong and elastic but have no dislocations to make them ductile.',
      ],
      diagram: 'unit_cells',
    },
  ],
  'defects-dislocations': [
    {
      title: 'Surface and volume defects',
      body: [
        'Defects are classified by their dimension:',
        '- **Point** (0D): vacancies, interstitials, substitutional atoms.',
        '- **Line** (1D): dislocations.',
        '- **Planar** (2D): grain boundaries, twin boundaries, stacking faults and free surfaces.',
        '- **Volume** (3D): pores, cracks and inclusions.',
        'Planar defects block dislocations and speed diffusion. Volume defects such as pores and inclusions start fatigue cracks and fracture, so **clean steels** and dense castings last longer.',
      ],
    },
  ],
  'microstructure-grains': [
    {
      title: 'Measuring grain size',
      body: [
        'Grain size is measured on polished and etched sections:',
        '- The **line intercept** method counts how many grain boundaries cross test lines of known length.',
        '- The **ASTM grain size number** rises as grains get smaller: a higher number means finer grains.',
        '- **Electron backscatter diffraction** in the SEM maps the orientation of every grain, showing texture and boundary types too.',
        'Because strength follows the **Hall–Petch** relation, a grain size measurement is often the first check on a heat-treated part.',
      ],
    },
  ],
  'gibbs-energy': [
    {
      title: 'Metastable is normal',
      body: [
        'Many useful materials are **metastable**: not at the lowest Gibbs energy, but kept there because the change is too slow.',
        '- **Diamond** is less stable than graphite at room conditions, yet it lasts essentially forever.',
        '- **Martensite** in quenched steel and **glass** are frozen, non-equilibrium structures.',
        '- Age-hardened aluminum relies on fine, metastable precipitates.',
        'Thermodynamics says which way a change wants to go; **kinetics** says whether it happens in a second or in a billion years.',
      ],
    },
  ],
  'phase-diagrams': [
    {
      title: 'Solidification across the diagram',
      body: [
        'Follow an alloy as it cools through an isomorphous system such as Cu–Ni:',
        '- Above the **liquidus**, it is all liquid.',
        '- Between liquidus and **solidus**, solid and liquid coexist; the solid that forms first is richer in the higher-melting element.',
        '- Below the solidus, it is all solid.',
        'In real, fast cooling, diffusion in the solid cannot keep up, so grains end up with **cored** (non-uniform) compositions. A homogenizing anneal evens them out.',
      ],
    },
    {
      title: 'Intermediate phases and three-phase reactions',
      body: [
        'Besides the eutectic (liquid → two solids), phase diagrams show other **invariant reactions** at fixed temperature and composition:',
        '- **Eutectoid**: one solid → two solids (austenite → ferrite + cementite).',
        '- **Peritectic**: liquid + solid → a new solid.',
        'Many diagrams also contain **intermediate phases** or intermetallic compounds, such as Fe₃C or the phases in Cu–Zn brasses. They are often hard and brittle.',
      ],
    },
  ],
  'fe-c-diagram': [
    {
      title: 'Cast irons',
      body: [
        'Alloys with more than about **2.1 wt% carbon** are **cast irons**. They melt at lower temperatures than steel and cast easily.',
        '- **Gray iron**: carbon as graphite flakes; good damping and machinability, but weak in tension.',
        '- **Ductile (nodular) iron**: magnesium makes the graphite form spheres, giving real ductility.',
        '- **White iron**: carbon as cementite; very hard and wear resistant but brittle.',
        'The shape of the graphite, more than the amount, controls a cast iron\'s toughness.',
      ],
    },
    {
      title: 'Alloying elements move the lines',
      body: [
        'Real steels contain more than iron and carbon, and alloying elements shift the diagram:',
        '- **Austenite stabilizers** (nickel, manganese) widen the austenite field; enough nickel keeps stainless steels austenitic at room temperature.',
        '- **Ferrite stabilizers** (chromium, molybdenum, silicon) shrink it.',
        '- Most alloying elements move the eutectoid point to **lower carbon content**.',
        'So the simple Fe–Fe₃C diagram is a guide; alloy steels need their own diagrams or calculations.',
      ],
    },
  ],
  diffusion: [
    {
      title: 'Fast paths and real applications',
      body: [
        'Atoms diffuse faster along **grain boundaries**, dislocations and surfaces than through the lattice, because the structure there is more open. At lower temperatures these **short-circuit paths** dominate.',
        'Diffusion is put to work in:',
        '- **Carburizing** and **nitriding**, which harden steel surfaces.',
        '- **Doping** silicon chips.',
        '- **Sintering** powders and **diffusion bonding**.',
        'It also causes problems: creep, oxidation and the growth of brittle phases at joints all depend on it.',
      ],
    },
  ],
  'nucleation-growth': [
    {
      title: 'Using nucleation on purpose',
      body: [
        'Engineers control nucleation to control structure:',
        '- **Grain refiners** (titanium boride in aluminum) give many heterogeneous nuclei, producing fine grains in castings.',
        '- **Inoculants** in cast iron control graphite shape.',
        '- **Nucleating agents** in polypropylene give smaller crystals and clearer parts.',
        '- Glass-ceramics are made by first nucleating many tiny crystals at a low temperature, then growing them at a higher one.',
      ],
    },
  ],
  'ttt-cct': [
    {
      title: 'Tempering martensite',
      body: [
        'Fresh **martensite** is very hard but brittle. **Tempering** reheats it below the eutectoid temperature so carbon can leave the strained lattice and form fine carbides.',
        '- Higher tempering temperature or longer time → **lower hardness**, **higher toughness**.',
        '- Some steels lose toughness when tempered in certain ranges (**temper embrittlement**), so these ranges are avoided.',
        'Quench-and-temper lets one steel cover a wide range of strength and toughness.',
      ],
    },
    {
      title: 'Special heat treatments',
      body: [
        'TTT and CCT diagrams make it possible to design special treatments:',
        '- **Austempering**: hold above the martensite start temperature to form **bainite**; less distortion and good toughness.',
        '- **Martempering**: quench to just above martensite start, let the temperature even out, then cool, reducing cracking.',
        '- **Spheroidizing**: long holds just below the eutectoid temperature turn carbides into spheres, making steel soft and machinable.',
      ],
    },
  ],
  'stress-strain': [
    {
      title: 'True stress and true strain',
      body: [
        '**Engineering stress** divides load by the original area. Once a specimen necks, its real area shrinks, so engineering stress falls even though the material keeps getting stronger.',
        '**True stress** uses the actual area and keeps rising until fracture. **True strain** adds up the small increments of stretching.',
        'True values are needed for forming simulations and to describe strain hardening with the relation σ = Kεⁿ.',
      ],
    },
    {
      title: 'Elastic properties of different materials',
      body: [
        'Young\'s modulus covers a huge range:',
        '- Rubber: about 0.01 GPa.',
        '- Polymers: about 1–4 GPa.',
        '- Aluminum: about 70 GPa; steel: about 200 GPa.',
        '- Diamond: over 1000 GPa.',
        'Modulus depends mainly on bond stiffness, so alloying and heat treatment barely change it. To make a part stiffer, change its **shape** (a deeper section) or its **material class**.',
      ],
    },
  ],
  'plasticity-hardness': [
    {
      title: 'Annealing undoes cold work',
      body: [
        'Cold work raises strength and lowers ductility. Heating the metal lets it recover:',
        '- **Recovery**: dislocations rearrange, relieving internal stresses.',
        '- **Recrystallization**: new strain-free grains replace the deformed ones; strength drops and ductility returns.',
        '- **Grain growth**: grains coarsen if held too long.',
        'Sheet metal is often made with alternating rolling and annealing steps so it can be thinned a lot without cracking.',
      ],
    },
    {
      title: 'Hardness as a quick estimate',
      body: [
        'Hardness tests are fast, cheap and nearly nondestructive, so they are used everywhere for quality control.',
        '- For steels, **tensile strength is roughly proportional to hardness**, so a hardness value gives a strength estimate.',
        '- **Microhardness** tests (Vickers, Knoop) measure individual phases, coatings and weld zones.',
        '- Hardness profiles across a carburized or welded part show case depth and softened zones.',
      ],
    },
  ],
  'fracture-toughness': [
    {
      title: 'Designing with fracture toughness',
      body: [
        'Fracture mechanics links three things: **stress**, **crack size** and **fracture toughness** K_Ic. Knowing two lets you find the third:',
        '- The **critical crack size** that will cause failure at a given stress.',
        '- The **maximum stress** allowed with a crack of known size.',
        '- The **toughness** a material needs for the job.',
        'This is the basis of **damage-tolerant design**: assume cracks exist and make sure they are found before they reach the critical size.',
      ],
      formula: 'stress-intensity',
    },
    {
      title: 'What makes a material tough',
      body: [
        'Toughness comes from ways of absorbing energy at a crack tip:',
        '- **Plastic deformation** in metals blunts the crack.',
        '- **Crack deflection** and **bridging** by grains or fibers in ceramics and composites.',
        '- **Transformation toughening** in zirconia.',
        'Toughness falls with **impurities**, **coarse brittle particles**, **hydrogen**, **low temperature** (for BCC metals) and **thicker sections**.',
      ],
    },
  ],
  'fatigue-creep': [
    {
      title: 'Fatigue crack growth',
      body: [
        'Most fatigue life in welded or flawed parts is spent **growing a crack**. The **Paris law** links crack growth per cycle to the range of the stress intensity factor.',
        '- Growth speeds up as the crack lengthens.',
        '- Below a **threshold**, cracks barely grow.',
        'Inspections are timed so a crack can be found while it is still shorter than the critical size, which is how aircraft are kept safe.',
      ],
      formula: 'paris-law',
    },
    {
      title: 'Designing against creep',
      body: [
        'Creep resistance comes from blocking atom and dislocation movement at high temperature:',
        '- Choose materials with a **high melting point**, since creep depends on the homologous temperature T/Tm.',
        '- Use **stable precipitates** (γ′ in superalloys) and solid-solution elements.',
        '- Use **coarse grains** or **single crystals** to reduce grain-boundary sliding.',
        '**Larson–Miller** plots combine temperature and time so short tests can estimate long lives.',
      ],
      formula: 'larson-miller',
    },
  ],
  microscopy: [
    {
      title: 'Preparing a specimen',
      body: [
        'Good images need good preparation:',
        '- **Sectioning** without heating or deforming the material.',
        '- **Mounting** in resin, then **grinding** and **polishing** with finer and finer abrasives.',
        '- **Etching** with a chemical that attacks grain boundaries or phases differently, revealing the microstructure.',
        'For the TEM, samples must be thinned to about 100 nm, often with ion milling or a focused ion beam.',
      ],
    },
    {
      title: 'Choosing the right microscope',
      body: [
        '- **Optical**: fast and cheap; grain size, phases and inclusions at up to about 1000×.',
        '- **SEM**: great depth of field; fracture surfaces, fine microstructures and, with EDS, local chemistry.',
        '- **TEM**: atomic-scale detail; dislocations, precipitates and crystal structure from diffraction.',
        'Start with the simplest tool that answers the question, then zoom in.',
      ],
    },
  ],
  xrd: [
    {
      title: 'Measuring residual stress and crystallite size',
      body: [
        'Small shifts and broadening of diffraction peaks carry extra information:',
        '- **Residual stress** strains the lattice, so peak positions move. Tilting the sample measures this stress, for example after shot peening.',
        '- **Small crystallites** and **microstrain** broaden peaks; the **Scherrer** equation estimates crystallite size in nanomaterials.',
        '- Peak intensity ratios reveal **texture** (preferred orientation) in rolled sheet.',
      ],
    },
    {
      title: 'Quantitative phase analysis',
      body: [
        'The relative intensities of peaks from different phases tell how much of each is present. **Rietveld refinement** fits the whole pattern to calculated ones.',
        'Common uses:',
        '- Measuring **retained austenite** in hardened steels.',
        '- Checking cement and mineral composition.',
        '- Identifying corrosion products and unknown powders against databases of reference patterns.',
      ],
    },
  ],
  'mechanical-testing': [
    {
      title: 'Standards and specimens',
      body: [
        'Results are only comparable if tests follow **standards** (such as ASTM). Standards set:',
        '- Specimen shape and size.',
        '- Test speed, temperature and number of tests.',
        '- How to calculate and report results.',
        'Specimen orientation matters too: a rolled plate can be tougher along the rolling direction than across it.',
      ],
    },
    {
      title: 'Scatter and statistics',
      body: [
        'Some properties scatter more than others:',
        '- Tensile strength of a steel varies little between specimens.',
        '- **Fatigue life** can vary by a factor of ten at the same stress.',
        '- **Ceramic strength** scatters widely because it depends on the largest flaw; **Weibull statistics** describe it.',
        'Designers use lower-bound values, not averages, for safety-critical parts.',
      ],
    },
  ],
}
