import type { SkillLesson } from '../types'

// Lessons for the skills added in version 1.7.
// Sources: Callister & Rethwisch (ch. 1, 4–5, 7, 10, 18–19); Ashby, Materials Selection in Mechanical Design;
// Porter & Easterling, Phase Transformations in Metals and Alloys; Gaskell & Laughlin, Thermodynamics of Materials;
// Humphreys & Hatherly, Recrystallization and Related Annealing Phenomena; Goldstein et al., SEM and X-Ray Microanalysis;
// Menczel & Prime, Thermal Analysis of Polymers; ASM Handbook Vol. 17 (Nondestructive Evaluation) and Vol. 18 (Friction,
// Lubrication and Wear); Hutchings & Shipway, Tribology; Kalpakjian & Schmid, Manufacturing Engineering and Technology.

export const newSkillLessons: SkillLesson[] = [
  {
    nodeId: 'processing-structure-properties',
    cards: [
      {
        title: 'The central idea of the field',
        body: [
          'Materials engineering rests on one chain: **processing** sets **structure**, structure sets **properties**, and properties decide **performance** in service.',
          'If you want to change how a part behaves, you usually change how it is made.',
        ],
      },
      {
        title: 'Structure at many scales',
        body: [
          'Structure means more than the atoms:',
          '- **Atomic**: bonding and which atoms are present.',
          '- **Crystal**: how atoms are arranged (FCC, BCC, glass).',
          '- **Microstructure**: grains, phases, precipitates and pores, seen under a microscope.',
          '- **Macrostructure**: the part’s shape, welds, coatings and visible defects.',
        ],
      },
      {
        title: 'One steel, many properties',
        body: [
          'The same plain carbon steel can be soft and bendable or hard and wear-resistant.',
          'Slow cooling gives **ferrite and pearlite** (soft, ductile). Quenching gives **martensite** (very hard, brittle). Tempering then trades hardness for toughness.',
          'The composition did not change: only the **processing**, and therefore the **microstructure**.',
        ],
      },
      {
        title: 'Processing changes structure in many ways',
        body: [
          '- **Cold working** adds dislocations and makes metal stronger.',
          '- **Annealing** removes them and restores ductility.',
          '- **Faster cooling** of a casting gives finer grains.',
          '- **Sintering** turns a porous powder into a dense ceramic.',
          '- **Drawing** a polymer fiber lines up its chains along the fiber.',
        ],
      },
      {
        title: 'Thinking like a materials engineer',
        body: [
          'When a part fails or a new one is designed, ask three questions in order: **What property is needed?** What **structure** gives it? What **processing** produces that structure?',
          'Cost, availability and sustainability then decide between the options that work.',
        ],
      },
    ],
    keyPoints: [
      'Processing → structure → properties → performance.',
      'Structure ranges from atoms to grains to the whole part.',
      'Same composition, different processing, very different properties (steel is the classic example).',
      'Design questions go from needed property back to structure and process.',
    ],
  },
  {
    nodeId: 'materials-data-units',
    cards: [
      {
        title: 'Reading a data sheet',
        body: [
          'Material data sheets list properties such as **density**, **Young’s modulus**, **yield strength**, **tensile strength**, **elongation**, **hardness** and **thermal conductivity**.',
          'Each value comes with **units** and a **test condition** (temperature, direction, heat treatment). A value without its condition can be misleading.',
        ],
      },
      {
        title: 'Units you will meet',
        body: [
          '- **Stress and strength**: megapascals (MPa) or ksi in older American data. 1 MPa = 1 N/mm².',
          '- **Stiffness (modulus)**: gigapascals (GPa). Steel is about 200 GPa.',
          '- **Density**: g/cm³ (or kg/m³, a thousand times larger numbers).',
          '- **Fracture toughness**: MPa·√m.',
          '- **Temperature**: °C or kelvin; many rules use absolute temperature in kelvin.',
        ],
      },
      {
        title: 'Typical values and orders of magnitude',
        body: [
          'Knowing rough values helps you spot mistakes. Steel is about **8 g/cm³** and **200 GPa**; aluminum **2.7 g/cm³** and **70 GPa**; polymers about **1 g/cm³** and a few GPa.',
          'Properties span huge ranges: electrical conductivity varies by more than **20 orders of magnitude** across materials, which is why property charts use log scales.',
        ],
      },
      {
        title: 'Scatter and design values',
        body: [
          'Real properties **scatter** from batch to batch. Data sheets often give **typical** values, but design uses **minimum** (or statistically based) values.',
          'Brittle materials scatter most, which is why ceramics are described statistically (Weibull analysis).',
        ],
      },
      {
        title: 'Direction and condition matter',
        body: [
          'Rolled plate, wood and fiber composites have different properties **along and across** the rolling or fiber direction.',
          'Temper codes (such as T6 for aluminum) and heat-treatment states change strength dramatically, so always check which condition a number refers to.',
        ],
      },
    ],
    keyPoints: [
      'Every value needs units and a test condition.',
      'Know rough typical values to catch errors.',
      'Design with minimum values, not typical ones.',
      'Direction and temper or heat treatment change properties a lot.',
    ],
  },
  {
    nodeId: 'solid-solutions-mixing',
    cards: [
      {
        title: 'When do atoms mix?',
        body: [
          'A **solid solution** keeps the host crystal structure while foreign atoms sit on lattice sites (**substitutional**) or in the gaps between them (**interstitial**).',
          'Whether two metals mix freely depends on how similar their atoms are.',
        ],
      },
      {
        title: 'The Hume-Rothery rules',
        body: [
          'Extensive substitutional solubility needs:',
          '- **Atomic radii** within about 15% of each other.',
          '- The **same crystal structure**.',
          '- Similar **electronegativity** (otherwise compounds form).',
          '- Similar **valence**.',
          'Copper and nickel meet all four, so they mix completely (the Cu–Ni isomorphous system).',
        ],
      },
      {
        title: 'Energy and entropy of mixing',
        body: [
          'Mixing always raises **entropy**, which lowers the Gibbs energy, more so at high temperature.',
          'The **enthalpy of mixing** can help or hurt: if unlike atoms attract, mixing is favored; if like atoms prefer each other, mixing costs energy.',
        ],
        formula: 'gibbs-free-energy',
      },
      {
        title: 'Miscibility gaps and ordering',
        body: [
          'If like atoms prefer each other, a solution can split into two solutions of different composition at low temperature: a **miscibility gap**.',
          'If unlike atoms prefer each other strongly, they can arrange themselves in a regular pattern: an **ordered** solution or intermetallic compound, such as Ni₃Al in superalloys.',
        ],
      },
      {
        title: 'Why it matters',
        body: [
          'Solid solutions are the basis of **solid-solution strengthening**, of alloys such as brass and Cu–Ni, and of the sloping **solvus** lines that make precipitation hardening possible.',
          'Solute atoms also scatter electrons, so alloys conduct worse than pure metals.',
        ],
      },
    ],
    keyPoints: [
      'Solutes sit on lattice sites (substitutional) or in gaps (interstitial).',
      'Hume-Rothery: similar size, structure, electronegativity and valence favor mixing.',
      'Entropy always favors mixing; enthalpy can favor or oppose it.',
      'Unmixing gives miscibility gaps; strong attraction gives ordering.',
    ],
  },
  {
    nodeId: 'ellingham-diagrams',
    cards: [
      {
        title: 'A map of oxide stability',
        body: [
          'An **Ellingham diagram** plots the standard Gibbs energy of forming each oxide (per mole of oxygen) against temperature.',
          'The **lower** a line sits, the **more stable** the oxide and the harder it is to reduce back to metal.',
        ],
        diagram: 'ellingham',
      },
      {
        title: 'Why most lines slope upward',
        body: [
          'Forming an oxide uses up oxygen gas, so entropy falls (ΔS < 0). In G = H − T·S, a negative ΔS makes ΔG less negative as T rises.',
          'So most oxides become **less stable at high temperature**, which is why heating helps reduction.',
        ],
        formula: 'gibbs-free-energy',
      },
      {
        title: 'Which metal reduces which oxide',
        body: [
          'A metal whose line lies **below** another oxide’s line can take the oxygen from that oxide.',
          'This is why aluminum reduces iron oxide in the **thermite** reaction, and why magnesium reduces titanium chloride in the Kroll process.',
        ],
        diagram: 'ellingham',
        highlight: 'stable',
      },
      {
        title: 'Carbon is special',
        body: [
          'The line for **2C + O₂ → 2CO** slopes **downward**, because the reaction makes more gas than it uses.',
          'Above the temperature where it crosses a metal oxide line, carbon can reduce that oxide. This is how a blast furnace reduces iron ore.',
        ],
        diagram: 'ellingham',
        highlight: 'crossing',
      },
      {
        title: 'Limits of the diagram',
        body: [
          'The diagram uses **standard** conditions: pure metal, pure oxide, 1 atm gas. Real processes depend on gas ratios (CO/CO₂, H₂/H₂O) and activities.',
          'It also says nothing about **speed**: a reaction can be possible yet very slow.',
        ],
      },
    ],
    keyPoints: [
      'Lower line = more stable oxide.',
      'Most oxide lines slope up: oxides are less stable when hot.',
      'A metal reduces any oxide whose line lies above its own.',
      'The C → CO line slopes down, so carbon reduces many oxides at high temperature.',
    ],
  },
  {
    nodeId: 'recovery-recrystallization',
    cards: [
      {
        title: 'Cold work stores energy',
        body: [
          'Cold working raises the **dislocation density** enormously. The metal becomes stronger but less ductile, and it stores energy in the distorted lattice.',
          'Heating gives the atoms enough mobility to release that energy in three stages.',
        ],
      },
      {
        title: 'Stage 1: recovery',
        body: [
          'At modest temperatures, dislocations **rearrange and partly annihilate**, forming low-energy networks (subgrains).',
          'Internal stresses fall and electrical conductivity recovers, but strength changes only a little. Stress-relief anneals use this stage.',
        ],
      },
      {
        title: 'Stage 2: recrystallization',
        body: [
          'New, **strain-free grains** nucleate and grow, consuming the deformed structure.',
          'Strength drops back and ductility returns. The **recrystallization temperature** is roughly 0.3–0.5 of the absolute melting point and is lower when the metal has more cold work.',
        ],
      },
      {
        title: 'Stage 3: grain growth',
        body: [
          'After recrystallization, longer or hotter anneals let **larger grains grow** at the expense of smaller ones, driven by the reduction of grain boundary area.',
          'Coarser grains mean lower strength (Hall–Petch), so anneals are controlled to avoid overgrown grains.',
        ],
        formula: 'hall-petch',
      },
      {
        title: 'Using it in practice',
        body: [
          '- **Process annealing** between cold-rolling passes restores ductility.',
          '- **Hot working** above the recrystallization temperature avoids strain hardening entirely.',
          '- **Particles** (such as microalloy carbides) pin boundaries and keep grains fine.',
        ],
      },
    ],
    keyPoints: [
      'Recovery: dislocations rearrange; stresses relax; strength barely changes.',
      'Recrystallization: new grains form; strength drops; ductility returns.',
      'Grain growth: grains coarsen; strength falls further.',
      'More cold work lowers the recrystallization temperature.',
    ],
  },
  {
    nodeId: 'martensitic-transformations',
    cards: [
      {
        title: 'A transformation without diffusion',
        body: [
          'In a **martensitic transformation**, the crystal structure changes by a coordinated **shear** of many atoms at once. No atom moves more than a fraction of an atomic spacing.',
          'Because no diffusion is needed, it happens almost at the speed of sound and the new phase keeps the parent’s composition.',
        ],
      },
      {
        title: 'Martensite in steel',
        body: [
          'Quenched austenite (FCC) turns into **body-centered tetragonal martensite**, with carbon trapped where it does not fit.',
          'The trapped carbon distorts the lattice, making martensite **very hard** and brittle; more carbon gives harder martensite.',
        ],
        diagram: 'ttt_eutectoid',
        highlight: 'martensite',
      },
      {
        title: 'Ms and Mf',
        body: [
          'Martensite starts forming at the **Ms** temperature and finishes near **Mf**. The amount depends on **how far below Ms** the steel is cooled, not how long it is held.',
          'If Mf is below room temperature (as in high-carbon steels), some **retained austenite** remains.',
        ],
      },
      {
        title: 'Shape-memory alloys',
        body: [
          'In **Nitinol** (Ni–Ti), martensite forms in twinned variants that can be reshaped easily. Heating turns it back to austenite and the part returns to its original shape: the **shape-memory effect**.',
          'Under stress, austenite can transform to martensite and back on unloading, giving **superelasticity** used in stents and orthodontic wires.',
        ],
      },
      {
        title: 'Martensite beyond steel',
        body: [
          'Zirconia shows a martensitic tetragonal-to-monoclinic change with a volume increase. Controlled, it **toughens** ceramics by closing cracks.',
          'Titanium alloys, copper alloys and some polymers also show martensitic changes.',
        ],
      },
    ],
    keyPoints: [
      'Martensitic transformations are diffusionless shear changes.',
      'Steel martensite is hard because of trapped carbon.',
      'The amount depends on temperature below Ms, not on time.',
      'Reversible martensite gives shape memory and superelasticity in Nitinol.',
    ],
  },
  {
    nodeId: 'spectroscopy',
    cards: [
      {
        title: 'Which elements, and where?',
        body: [
          'Spectroscopy identifies elements from the **energies** of X-rays, electrons or light they emit when excited.',
          'Each element has its own characteristic energies, like a fingerprint.',
        ],
      },
      {
        title: 'EDS in the electron microscope',
        body: [
          'The SEM beam knocks out inner-shell electrons; outer electrons drop in and emit **characteristic X-rays**. **EDS** detectors sort these by energy.',
          'EDS gives element maps and point analyses down to about a micrometer, but it is weak for light elements and only semi-quantitative without care. **WDS** separates X-rays by wavelength for better accuracy.',
        ],
      },
      {
        title: 'XRF for bulk composition',
        body: [
          '**XRF** excites a sample with X-rays and reads the fluorescent X-rays. It is fast and nondestructive and is widely used for **alloy sorting**, scrap recycling and cement or mining labs.',
          'Handheld XRF guns can check an alloy grade in seconds.',
        ],
      },
      {
        title: 'XPS for the surface',
        body: [
          '**XPS** measures electrons emitted by X-rays from only the top few **nanometers**.',
          'It also reveals **chemical state**: for example, it can tell metallic chromium from chromium oxide in the passive film on stainless steel.',
        ],
      },
      {
        title: 'Choosing a technique',
        body: [
          '- Bulk alloy check: **XRF** or **OES** (spark emission).',
          '- Small features, inclusions, phases: **EDS** in the SEM.',
          '- Thin surface films, contamination, oxidation states: **XPS**.',
          '- Light elements like carbon in steel: combustion analysis or OES rather than EDS.',
        ],
      },
    ],
    keyPoints: [
      'Characteristic energies identify elements.',
      'EDS: element maps at micrometer scale in the SEM.',
      'XRF: fast, nondestructive bulk composition and alloy sorting.',
      'XPS: top few nanometers and chemical state.',
    ],
  },
  {
    nodeId: 'thermal-analysis',
    cards: [
      {
        title: 'Heat a sample, watch it change',
        body: [
          'Thermal analysis measures a property while temperature changes in a controlled way.',
          'It reveals melting, crystallization, glass transitions, reactions and decomposition.',
        ],
      },
      {
        title: 'DSC: heat flow',
        body: [
          '**DSC** measures the heat flowing into a sample compared with a reference.',
          'A **step** shows the glass transition; an **endothermic peak** shows melting; an **exothermic peak** shows crystallization or curing. Peak areas give the heat involved, so crystallinity or degree of cure can be estimated.',
        ],
      },
      {
        title: 'TGA: mass change',
        body: [
          '**TGA** weighs the sample as it heats. Steps show **moisture loss**, **decomposition** or oxidation.',
          'The residue at the end tells you the **filler or glass fiber content** of a plastic or composite.',
        ],
      },
      {
        title: 'DMA: stiffness and damping',
        body: [
          '**DMA** applies a small oscillating load and measures the **storage modulus** (stiffness) and **loss factor** (damping) against temperature.',
          'The loss peak marks the glass transition very sensitively, so DMA is the standard way to find a composite’s highest service temperature.',
        ],
      },
      {
        title: 'Dilatometry and more',
        body: [
          '**Dilatometry** (or **TMA**) measures length change, giving thermal expansion and the temperatures of phase changes in steels.',
          'Combining methods gives a full picture: DSC for transitions, TGA for composition and stability, DMA for mechanical behavior.',
        ],
      },
    ],
    keyPoints: [
      'DSC: heat flow; steps are Tg, peaks are melting or crystallization.',
      'TGA: mass change; decomposition and filler content.',
      'DMA: stiffness and damping; the most sensitive Tg.',
      'Dilatometry: length change; expansion and phase changes.',
    ],
  },
  {
    nodeId: 'nondestructive-testing',
    cards: [
      {
        title: 'Finding flaws without breaking parts',
        body: [
          '**NDT** inspects parts for cracks, voids and thinning while keeping them usable.',
          'It is used in manufacturing quality control and in service, for example on aircraft, pipelines and pressure vessels.',
        ],
      },
      {
        title: 'Surface methods',
        body: [
          '- **Visual inspection**: the simplest and most used method.',
          '- **Dye penetrant**: colored or fluorescent liquid seeps into surface cracks and shows them. Works on any non-porous material.',
          '- **Magnetic particle**: on steel, iron particles gather where cracks disturb the magnetic field.',
          '- **Eddy current**: induced currents change near cracks; fast for aircraft skins and tubes.',
        ],
      },
      {
        title: 'Volume methods',
        body: [
          '- **Ultrasonic testing**: sound pulses reflect from internal flaws; also measures wall thickness.',
          '- **Radiography (X-ray)**: shows internal porosity and inclusions on film or a detector.',
          '- **Computed tomography**: builds 3D images of internal defects, increasingly used for additive manufacturing.',
        ],
      },
      {
        title: 'Detection limits matter',
        body: [
          'Every method has a **smallest detectable flaw** and a **probability of detection**.',
          'Damage-tolerant design assumes a crack just below that size is present and sets **inspection intervals** so it is found before it becomes critical.',
        ],
        formula: 'stress-intensity',
      },
      {
        title: 'Choosing a method',
        body: [
          'Consider the material (magnetic? conductive?), where the flaw is likely (surface or inside), its orientation, access to the part and cost.',
          'Cracks parallel to the ultrasonic beam or X-ray direction can be missed, so inspections are planned with the expected flaw direction in mind.',
        ],
      },
    ],
    keyPoints: [
      'Surface flaws: visual, penetrant, magnetic particle, eddy current.',
      'Internal flaws: ultrasound, radiography, computed tomography.',
      'Each method has a detection limit that sets inspection intervals.',
      'Choose by material, flaw location and orientation, and access.',
    ],
  },
  {
    nodeId: 'wear-tribology',
    cards: [
      {
        title: 'Tribology: surfaces in contact',
        body: [
          '**Tribology** is the study of friction, wear and lubrication.',
          'Real surfaces touch only at the tips of tiny bumps (**asperities**), so the real contact area is far smaller than it looks.',
        ],
      },
      {
        title: 'Main wear mechanisms',
        body: [
          '- **Adhesive wear**: asperities weld together and tear, transferring material.',
          '- **Abrasive wear**: hard particles or bumps cut grooves in a softer surface.',
          '- **Surface fatigue**: repeated rolling contact cracks the surface and pits it, as in gears and bearings.',
          '- **Corrosive (tribochemical) wear**: rubbing removes protective films and corrosion follows.',
        ],
      },
      {
        title: 'Archard’s wear law',
        body: [
          'The worn volume grows with the **load** and the **sliding distance**, and falls with the **hardness** of the softer surface.',
          'A dimensionless **wear coefficient** captures how severe the mechanism is; it can range over many orders of magnitude.',
        ],
      },
      {
        title: 'Lubrication regimes',
        body: [
          '- **Boundary**: surfaces touch; thin additive films protect them.',
          '- **Mixed**: partial contact and partial fluid film.',
          '- **Hydrodynamic**: a full fluid film separates the surfaces; friction is low and wear nearly zero.',
          'Speed, viscosity and load decide which regime applies.',
        ],
      },
      {
        title: 'Fighting wear',
        body: [
          'Harder surfaces (carburizing, nitriding, hard coatings such as TiN or diamond-like carbon), good lubrication, clean oil free of abrasive particles and smooth surface finishes all reduce wear.',
          'Materials are chosen as **pairs**: the right combination matters more than either material alone.',
        ],
      },
    ],
    keyPoints: [
      'Real contact happens at asperity tips.',
      'Wear mechanisms: adhesive, abrasive, surface fatigue, corrosive.',
      'Archard: wear rises with load and distance, falls with hardness.',
      'Full-film lubrication separates surfaces; hard coatings protect them.',
    ],
  },
  {
    nodeId: 'process-selection',
    cards: [
      {
        title: 'Material and process go together',
        body: [
          'A material is only useful if it can be **shaped** into the part. Choosing a process is as important as choosing the material, and each limits the other.',
          'Process selection follows the same steps as material selection: translate the requirements, screen, rank, then research the best options.',
        ],
      },
      {
        title: 'What the part demands',
        body: [
          'Key attributes to screen on:',
          '- **Material class** the process can handle.',
          '- **Shape**: flat, hollow, 3D solid, thin-walled.',
          '- **Size and mass**.',
          '- **Tolerance and surface finish**.',
          '- **Production volume**.',
        ],
      },
      {
        title: 'Volume drives cost',
        body: [
          'Tooling-heavy processes such as **die casting** and **injection molding** have high fixed costs but very low cost per part, so they win at large volumes.',
          'Low-tooling processes such as **machining**, **sand casting** and **additive manufacturing** suit prototypes and small runs.',
        ],
      },
      {
        title: 'Typical matches',
        body: [
          '- Thin-walled aluminum housing, 100,000 per year: **die casting**.',
          '- Plastic bottle cap, millions: **injection molding**.',
          '- One-off titanium bracket with internal channels: **additive manufacturing**.',
          '- Large steel shaft: **forging** and machining.',
          '- Car body panel: **sheet stamping**.',
        ],
      },
      {
        title: 'Process also shapes properties',
        body: [
          'The process changes the structure: forgings have good grain flow, castings can have porosity, additive parts can be anisotropic, and welds have heat-affected zones.',
          'So the chosen process must deliver not only the shape but also the required properties.',
        ],
      },
    ],
    keyPoints: [
      'Screen processes by material, shape, size, tolerance and volume.',
      'High-tooling processes win at high volume; low-tooling ones at low volume.',
      'Process and material choices limit each other.',
      'The process also sets the microstructure and so the properties.',
    ],
  },
]
