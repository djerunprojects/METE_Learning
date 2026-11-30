import type { LessonCard } from '../types'

// Extra lesson cards (bringing every lesson to five): Polymers, Composites, Corrosion, Functional Materials.
// Sources: Callister & Rethwisch; Young & Lovell, Introduction to Polymers; Hull & Clyne, An Introduction to Composite
// Materials; Fontana, Corrosion Engineering; Jones, Principles and Prevention of Corrosion; Kasap, Principles of
// Electronic Materials and Devices.

export const extraCardsC: Record<string, LessonCard[]> = {
  'polymer-structure': [
    {
      title: 'Thermoplastics, thermosets and elastomers',
      body: [
        '- **Thermoplastics** (polyethylene, nylon, PET) have chains that are not chemically linked; they soften when heated and can be remelted and recycled.',
        '- **Thermosets** (epoxy, phenolics) form a **3D crosslinked network** when cured; they do not melt and are stiffer and more heat resistant.',
        '- **Elastomers** (rubber) are **lightly crosslinked** above their glass transition, so they stretch a lot and spring back.',
      ],
    },
    {
      title: 'Copolymers and blends',
      body: [
        'Mixing monomers or polymers tunes properties:',
        '- **Random copolymers** mix two monomers along one chain.',
        '- **Block copolymers** join long runs of each; some form rubbery and hard domains, giving **thermoplastic elastomers**.',
        '- **Blends** mix different polymers, such as ABS (rubber particles in a glassy matrix) for toughness.',
        'Small changes in chemistry can turn a brittle plastic into a tough one.',
      ],
    },
  ],
  'polymer-thermal': [
    {
      title: 'Heat deflection and service temperature',
      body: [
        'A part softens long before it melts. Engineers use the **heat deflection temperature**: the temperature at which a loaded bar bends by a set amount.',
        '- Amorphous plastics are usable only below their **glass transition**.',
        '- Semicrystalline plastics keep some stiffness up to their **melting point**, especially when reinforced with glass fibers.',
        'High-performance polymers such as PEEK and polyimides work above 200 °C.',
      ],
    },
    {
      title: 'Measuring thermal transitions',
      body: [
        '- **Differential scanning calorimetry** finds the glass transition (a step), crystallization (an exothermic peak) and melting (an endothermic peak).',
        '- **Dynamic mechanical analysis** tracks stiffness and damping, showing the glass transition sensitively.',
        '- **Thermogravimetric analysis** shows when the polymer decomposes.',
        'These tests check material grade, processing history and degradation.',
      ],
    },
  ],
  viscoelasticity: [
    {
      title: 'Creep and stress relaxation in practice',
      body: [
        'Viscoelasticity shows up in everyday design problems:',
        '- **Creep**: plastic shelves sag over months under constant load.',
        '- **Stress relaxation**: plastic snap fits and seals lose grip over time at constant strain.',
        'Designers use **creep modulus** data at the expected time and temperature, not the short-term modulus from a tensile test.',
      ],
    },
    {
      title: 'Damping',
      body: [
        'Viscoelastic materials turn part of each vibration cycle into heat. This **damping** is greatest near the glass transition.',
        'Uses include engine mounts, vibration-isolating pads and sound-deadening layers.',
        'The same effect causes **heat buildup** in tires and rubber parts that flex quickly, which can degrade them.',
      ],
    },
  ],
  'polymer-processing': [
    {
      title: 'Processing thermosets and composites',
      body: [
        'Thermosets are shaped before they cure:',
        '- **Compression molding** presses a charge in a heated mold.',
        '- **Reaction injection molding** mixes two reactive liquids that cure in the mold.',
        '- **Resin transfer molding** pushes resin through dry fibers in a closed mold.',
        'Cure time, not cooling time, sets the cycle length, and the parts cannot be remelted.',
      ],
    },
    {
      title: 'Molding defects',
      body: [
        'Common injection molding defects and their causes:',
        '- **Sink marks** and **voids** in thick sections that shrink as they cool.',
        '- **Warpage** from uneven cooling or fiber orientation.',
        '- **Weld lines** where flow fronts meet, which are weaker.',
        '- **Short shots** when the melt freezes before filling.',
        'Uniform walls, good gate placement and proper temperatures prevent most of them.',
      ],
    },
  ],
  'matrix-reinforcement': [
    {
      title: 'Particle-reinforced composites',
      body: [
        'Not all composites use long fibers:',
        '- **Concrete**: gravel and sand in a cement matrix.',
        '- **Cemented carbides**: hard WC particles in cobalt.',
        '- **Carbon black in rubber** for tires, raising stiffness and wear resistance.',
        '- **Dispersion-strengthened** metals with fine oxide particles that resist creep.',
        'Particles usually raise stiffness and wear resistance more than strength.',
      ],
    },
    {
      title: 'Natural composites',
      body: [
        'Nature uses composites everywhere:',
        '- **Wood**: cellulose fibers in a lignin matrix, stronger along the grain.',
        '- **Bone**: hydroxyapatite crystals in collagen, combining stiffness and toughness.',
        '- **Nacre** (mother of pearl): ceramic platelets with thin organic layers, about a thousand times tougher than the mineral alone.',
        'These structures inspire new **bio-inspired** materials.',
      ],
    },
  ],
  'rule-of-mixtures': [
    {
      title: 'Limits of the simple rules',
      body: [
        'The rule of mixtures gives **upper and lower bounds**. Real values fall between them:',
        '- Along the fibers, stiffness is close to the upper bound.',
        '- Across the fibers, the simple lower bound usually **underestimates** stiffness; improved models such as the Halpin–Tsai equations fit better.',
        'Strength is harder to predict than stiffness, because it depends on flaws, the interface and how damage spreads.',
      ],
      formula: 'iso-stress',
    },
    {
      title: 'Specific properties',
      body: [
        'Composites shine when properties are divided by density:',
        '- **Specific stiffness** E/ρ and **specific strength** σ/ρ of carbon fiber composites far exceed those of steel and aluminum along the fibers.',
        '- That is why they are used where weight matters most: aircraft, race cars, bikes and satellites.',
        'Across the fibers, the advantage shrinks, so layups must match the loads.',
      ],
    },
  ],
  'fiber-composites': [
    {
      title: 'Fiber forms',
      body: [
        'Fibers come in several forms:',
        '- **Unidirectional tape** for maximum stiffness in one direction.',
        '- **Woven fabrics** for easier handling and damage tolerance.',
        '- **Chopped fibers** and **mats** for low cost and complex shapes.',
        '- **Prepreg**: fibers already impregnated with resin, ready for layup and autoclave curing.',
      ],
    },
    {
      title: 'Joining and repairing composites',
      body: [
        'Composites are joined by **adhesive bonding** or **mechanical fasteners**:',
        '- Bonding spreads load well but needs careful surface preparation and is hard to inspect.',
        '- Drilled holes for bolts cut fibers and concentrate stress.',
        'Damaged areas are repaired by **scarfing** (grinding a gentle taper) and bonding in new plies.',
      ],
    },
  ],
  'mmc-cmc': [
    {
      title: 'Where MMCs are used',
      body: [
        'Metal matrix composites add stiffness, wear resistance or low thermal expansion to light metals:',
        '- **Aluminum–SiC** brake discs and electronic packaging.',
        '- **Titanium–SiC fiber** parts for high-temperature aerospace use.',
        '- **Aluminum–boron** tubes used in the Space Shuttle frame.',
        'They are expensive to make and hard to machine, which limits them to demanding uses.',
      ],
    },
    {
      title: 'CMCs in jet engines',
      body: [
        '**SiC/SiC ceramic matrix composites** now fly in jet engine shrouds and combustor parts. They weigh about a third as much as superalloys and work at higher temperatures with less cooling air.',
        'Challenges include **oxidation** of the fiber coatings, needing **environmental barrier coatings**, and high cost.',
      ],
    },
  ],
  electrochemistry: [
    {
      title: 'Pourbaix diagrams',
      body: [
        'A **Pourbaix diagram** maps the stable form of a metal against **potential** and **pH**:',
        '- **Immunity**: the metal itself is stable.',
        '- **Corrosion**: soluble ions are stable.',
        '- **Passivation**: a solid oxide or hydroxide film is stable.',
        'It shows conditions to aim for, but not how fast corrosion happens.',
      ],
      diagram: 'pourbaix_fe',
    },
    {
      title: 'Measuring corrosion',
      body: [
        'Corrosion rate can be found by:',
        '- **Weight loss** of coupons over time.',
        '- **Electrochemical** tests: polarization curves and linear polarization resistance give fast rate estimates.',
        '- **Electrical resistance probes** and **ultrasonic thickness** gauges in plants.',
        'Rates are often given in millimeters per year; Faraday\'s law links current to metal loss.',
      ],
      formula: 'faraday',
    },
  ],
  'forms-of-corrosion': [
    {
      title: 'Selective leaching and erosion corrosion',
      body: [
        '- **Selective leaching** removes one element from an alloy: **dezincification** of brass leaves weak, porous copper.',
        '- **Erosion corrosion** happens when fast flow strips protective films, leaving smooth, wavy grooves in pipes and pump parts.',
        '- **Cavitation** damage occurs when vapor bubbles collapse on propellers and pump impellers.',
      ],
    },
    {
      title: 'Microbiologically influenced corrosion',
      body: [
        'Bacteria can drive corrosion. **Sulfate-reducing bacteria** in oxygen-free water produce sulfides that attack steel, often under deposits and in pipelines.',
        'Control methods include biocides, cleaning (pigging) pipelines, and avoiding stagnant water.',
        'It shows that corrosion depends on the whole environment, including living organisms.',
      ],
    },
  ],
  'high-temp-oxidation': [
    {
      title: 'Hot corrosion',
      body: [
        'In gas turbines and boilers, molten salts such as **sodium sulfate** from fuel and sea air can dissolve protective oxide scales. This **hot corrosion** is much faster than normal oxidation.',
        'Remedies include cleaner fuels, chromium-rich alloys and protective coatings such as aluminides.',
      ],
    },
    {
      title: 'Oxidation-resistant coatings',
      body: [
        'When an alloy cannot be both strong and oxidation resistant, a **coating** does the second job:',
        '- **Aluminide** coatings form protective alumina on superalloy blades.',
        '- **MCrAlY** overlay coatings (M = Ni, Co) and bond coats under thermal barrier coatings.',
        '- **Silicide** coatings on refractory metals.',
        'Coatings slowly use up their aluminum or chromium, which sets their life.',
      ],
    },
  ],
  'protection-coatings': [
    {
      title: 'Metallic coatings',
      body: [
        'Metal coatings protect in two ways:',
        '- **Sacrificial** coatings, like zinc on steel, corrode instead of the steel and still protect at scratches.',
        '- **Barrier** coatings, like tin or nickel on steel, protect only while unbroken; at a scratch, they can speed corrosion of the steel.',
        'Galvanizing, electroplating and thermal spraying are the main ways to apply them.',
      ],
    },
    {
      title: 'Corrosion monitoring and management',
      body: [
        'Big structures such as pipelines, bridges and ships use a **corrosion management** plan:',
        '- Inspection and thickness monitoring.',
        '- Checking cathodic protection potentials.',
        '- Recoating and repair schedules.',
        'Corrosion costs a few percent of the economic output of industrial countries; much of it is avoidable with good design and maintenance.',
      ],
    },
  ],
  'electrical-properties': [
    {
      title: 'Insulators and dielectrics',
      body: [
        'Insulators have large band gaps, so very few electrons can conduct. In an electric field, their charges shift slightly: they **polarize**.',
        '- The **dielectric constant** measures how much a material can store charge in a capacitor.',
        '- **Dielectric strength** is the field at which the insulator breaks down.',
        'Ceramics such as barium titanate have very high dielectric constants and are used in small capacitors.',
      ],
    },
    {
      title: 'Piezoelectric and ferroelectric materials',
      body: [
        '**Piezoelectric** materials produce a voltage when squeezed and change shape when a voltage is applied. Quartz keeps time in watches; **PZT** ceramics drive ultrasound probes, sensors and actuators.',
        '**Ferroelectrics** have a spontaneous polarization that an electric field can switch, useful in memory and capacitors.',
      ],
    },
  ],
  semiconductors: [
    {
      title: 'Making chips',
      body: [
        'Integrated circuits are built on ultra-pure **single-crystal silicon wafers** grown by the Czochralski method.',
        'Key steps repeat many times:',
        '- **Oxidation** to grow SiO₂.',
        '- **Photolithography** to pattern features.',
        '- **Doping** by ion implantation and diffusion.',
        '- **Deposition** and **etching** of thin films.',
        'Today\'s smallest features are only a few nanometers wide.',
      ],
    },
    {
      title: 'Compound and wide-band-gap semiconductors',
      body: [
        '- **Gallium arsenide** and **indium phosphide**: fast electronics and lasers.',
        '- **Gallium nitride**: blue and white LEDs, fast chargers.',
        '- **Silicon carbide**: high-power electronics in electric vehicles and grids.',
        'Wider band gaps allow higher voltages and temperatures; direct band gaps make efficient light emitters.',
      ],
    },
  ],
  'magnetic-materials': [
    {
      title: 'Magnetic domains',
      body: [
        'A ferromagnet is divided into **domains**, each magnetized in one direction. In an unmagnetized piece, they point in different directions and cancel out.',
        'Applying a field makes favorable domains grow by moving **domain walls**.',
        '- In **soft magnets**, walls move easily (few defects).',
        '- In **hard magnets**, walls are pinned or grains are so small they hold a single domain.',
      ],
    },
    {
      title: 'Rare-earth magnets and the Curie temperature',
      body: [
        '**Neodymium–iron–boron** magnets are the strongest permanent magnets, used in electric motors, wind turbines and headphones. **Samarium–cobalt** magnets work at higher temperatures.',
        'Above the **Curie temperature**, thermal agitation destroys ferromagnetism. Nd–Fe–B magnets lose strength at fairly low temperatures, so dysprosium is added for motors that run hot.',
      ],
    },
  ],
  'optical-thermal': [
    {
      title: 'Color, transparency and light emission',
      body: [
        '- Materials are **transparent** when photons pass through without being absorbed or scattered.',
        '- Pores and grain boundaries **scatter** light, making most ceramics opaque; fully dense ceramics can be clear.',
        '- **Color** comes from selective absorption, often by transition-metal ions (chromium makes ruby red).',
        '- **Luminescence** and **LEDs** emit light when electrons drop across a band gap.',
      ],
    },
    {
      title: 'Heat capacity and thermal shock',
      body: [
        '**Heat capacity** is the energy needed to warm a material. **Thermal diffusivity** combines conductivity and heat capacity to tell how fast temperature changes spread.',
        '**Thermal shock** resistance is highest for materials with high strength and conductivity, and low expansion and modulus. That is why fused silica and borosilicate glass survive sudden temperature changes better than soda-lime glass.',
      ],
      formula: 'thermal-stress',
    },
  ],
}
