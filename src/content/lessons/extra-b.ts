import type { LessonCard } from '../types'

// Extra lesson cards (bringing every lesson to five): Physical Metallurgy, Extractive Metallurgy, Processing, Ceramics.
// Sources: Callister & Rethwisch; Askeland; Porter & Easterling; Krauss, Steels; Gupta & Mukherjee, Extractive
// Metallurgy; Kalpakjian & Schmid; Kou, Welding Metallurgy; German, Powder Metallurgy; Barsoum, Fundamentals of Ceramics.

export const extraCardsB: Record<string, LessonCard[]> = {
  'strengthening-mechanisms': [
    {
      title: 'Grain-size and work hardening',
      body: [
        '**Grain-size strengthening**: grain boundaries stop dislocations, so smaller grains give a higher yield strength (Hall–Petch). It is the only mechanism that raises strength **and** toughness together.',
        '**Strain (work) hardening**: dislocations multiply and tangle during cold work, blocking each other. Strength rises but ductility falls.',
      ],
      formula: 'hall-petch',
    },
    {
      title: 'Combining mechanisms',
      body: [
        'Real high-strength alloys stack several mechanisms:',
        '- **Microalloyed (HSLA) steels**: fine grains plus tiny niobium or vanadium carbides.',
        '- **Aluminum 7xxx alloys**: precipitates plus solid solution plus some cold work.',
        '- **Nickel superalloys**: solid solution plus a large fraction of γ′ precipitates.',
        'Every mechanism has a cost: ductility, toughness, weldability or high-temperature stability. Alloy design is the art of balancing them.',
      ],
    },
  ],
  'heat-treatment-steels': [
    {
      title: 'Surface hardening',
      body: [
        'Many parts need a **hard, wear-resistant surface** and a **tough core**:',
        '- **Carburizing**: diffuse carbon into low-carbon steel at about 900 °C, then quench (gears, bearings).',
        '- **Nitriding**: diffuse nitrogen at about 500 °C to form hard nitrides; no quench, so little distortion.',
        '- **Induction** and **flame hardening**: heat only the surface quickly and quench it.',
        'Hard surfaces also create **compressive residual stress**, which improves fatigue life.',
      ],
    },
    {
      title: 'Distortion and quench cracking',
      body: [
        'Quenching is violent: the surface cools first, and martensite forms with a volume increase. The resulting stresses can **distort** or **crack** parts.',
        'Risk increases with:',
        '- Higher carbon content and harsher quenchants (water vs oil).',
        '- Sharp corners and sudden changes in section thickness.',
        'Remedies: choose a steel with enough hardenability for an oil or gas quench, use generous radii, and temper promptly.',
      ],
    },
  ],
  'nonferrous-alloys': [
    {
      title: 'Nickel, magnesium and zinc',
      body: [
        '- **Nickel alloys**: excellent corrosion and high-temperature resistance (Inconel, Hastelloy, Monel); expensive.',
        '- **Magnesium alloys**: the lightest structural metals (about 1.8 g/cm³), used in housings and car parts; they corrode easily and need protection.',
        '- **Zinc alloys**: low melting point and excellent for **die casting** small precise parts; zinc also coats steel (galvanizing).',
      ],
    },
    {
      title: 'Refractory and precious metals',
      body: [
        '**Refractory metals** (tungsten, molybdenum, tantalum, niobium) melt above about 2400 °C. They are used in lamp filaments, furnace parts and rocket nozzles, but oxidize badly in hot air.',
        '**Precious metals** (gold, silver, platinum, palladium) resist corrosion and are used in electronics, catalysts and medical devices.',
        'Choosing a non-ferrous alloy usually starts with one standout need: low density, conductivity, corrosion resistance or heat resistance.',
      ],
    },
  ],
  'precipitation-hardening': [
    {
      title: 'Coherent precipitates and dislocations',
      body: [
        'How a precipitate blocks dislocations depends on its size:',
        '- Small, **coherent** precipitates (their lattice matches the matrix) are **cut** by dislocations; strength rises as they grow.',
        '- Larger, **incoherent** ones are **bypassed** by dislocations looping around them; strength falls as they coarsen.',
        'Peak strength comes at the changeover, which is why aging time and temperature must be controlled closely.',
      ],
      diagram: 'aging_curve',
    },
    {
      title: 'Which alloys age harden',
      body: [
        'An alloy can be precipitation hardened if its **solubility drops with temperature**, so a supersaturated solution can be made by quenching.',
        'Examples:',
        '- **Aluminum** 2xxx (Cu), 6xxx (Mg + Si) and 7xxx (Zn + Mg).',
        '- **Maraging steels** and **precipitation-hardening stainless steels** such as 17-4PH.',
        '- **Nickel superalloys** (γ′) and **copper–beryllium**.',
        'Welding or overheating can over-age these alloys and soften them locally.',
      ],
      diagram: 'al_cu',
    },
  ],
  'mineral-processing': [
    {
      title: 'Liberation and recovery',
      body: [
        'Grinding aims to **liberate** valuable mineral grains from waste rock. Too coarse leaves them locked; too fine wastes energy and makes particles hard to separate.',
        'Two numbers judge a plant:',
        '- **Grade**: the metal content of the concentrate.',
        '- **Recovery**: the fraction of the metal in the ore that reaches the concentrate.',
        'There is a trade-off: pushing for a higher grade usually lowers recovery.',
      ],
    },
    {
      title: 'Tailings and water',
      body: [
        'Most of the ore ends up as **tailings**, fine waste stored in large dams. Tailings dam failures have caused major disasters, so safe storage and dry stacking are active areas of work.',
        'Mineral processing uses a lot of water and energy; recycling process water and using finer, more efficient grinding are key to reducing its footprint.',
      ],
    },
  ],
  pyrometallurgy: [
    {
      title: 'Roasting and matte smelting',
      body: [
        'Sulfide ores (copper, nickel, zinc) are often **roasted** in air, converting sulfides to oxides and releasing SO₂, which is captured to make sulfuric acid.',
        'Copper is smelted to a **matte** (molten Cu–Fe sulfide), then **converted** by blowing air through it: iron oxidizes into the slag and sulfur leaves as SO₂, leaving **blister copper**.',
      ],
    },
    {
      title: 'Slags',
      body: [
        '**Slag** is the molten oxide layer that floats on metal. A good slag:',
        '- Collects impurities such as silica, phosphorus and sulfur.',
        '- Has the right **melting point** and **fluidity**.',
        '- Protects the metal from the air.',
        'Its **basicity** (ratio of basic oxides like CaO to acidic ones like SiO₂) controls which impurities it removes. Many slags are reused in cement and road building.',
      ],
    },
  ],
  'hydro-electrometallurgy': [
    {
      title: 'Solvent extraction',
      body: [
        'Leach solutions are often dilute and impure. **Solvent extraction** uses an organic liquid that selectively picks up one metal (for example copper) from the water solution, then releases it into a clean, concentrated solution.',
        'Combined with electrowinning, this **leach–solvent extraction–electrowinning** route produces a large share of the world\'s copper from low-grade ores.',
      ],
    },
    {
      title: 'Energy and environment',
      body: [
        'Electrometallurgy uses a lot of electricity: making aluminum takes roughly 13–15 kWh per kilogram. Smelters are often built where electricity is cheap, such as near hydropower.',
        '- Recycling aluminum needs only about **5%** of that energy.',
        '- Hydrometallurgy avoids high temperatures and SO₂ but must manage leaching chemicals and residues.',
        'Cleaner electricity directly lowers the carbon footprint of these metals.',
      ],
    },
  ],
  'iron-steelmaking': [
    {
      title: 'Secondary steelmaking',
      body: [
        'After the converter or electric furnace, steel is refined in a **ladle**:',
        '- **Deoxidation** with aluminum or silicon.',
        '- **Desulfurization** with lime-rich slags.',
        '- **Vacuum degassing** to remove hydrogen and nitrogen.',
        '- Precise **alloy additions** and temperature control.',
        'This **ladle metallurgy** step is what makes modern clean, high-quality steels possible.',
      ],
    },
    {
      title: 'Low-carbon steelmaking',
      body: [
        'Steelmaking emits roughly 7% of global CO₂, mostly from using coke to reduce iron ore. New routes aim to cut this:',
        '- **Electric arc furnaces** melting scrap with clean electricity.',
        '- **Direct reduction** of iron ore with **hydrogen** instead of carbon, producing water instead of CO₂.',
        '- Carbon capture at existing plants.',
        'Scrap quality limits recycling: copper and tin from scrap cannot be removed easily and harm steel properties.',
      ],
    },
  ],
  'solidification-casting': [
    {
      title: 'Shrinkage and feeding',
      body: [
        'Most metals shrink when they solidify. Without extra liquid to fill the gap, **shrinkage cavities** form in the last regions to freeze.',
        '- **Risers** (feeders) are reservoirs of liquid that freeze last and feed the casting.',
        '- **Chills** speed cooling in thick sections, controlling the order of solidification.',
        'The goal is **directional solidification** toward the risers, guided by Chvorinov\'s rule.',
      ],
      formula: 'chvorinov',
      diagram: 'casting_section',
    },
    {
      title: 'Continuous casting and simulation',
      body: [
        'Most steel and aluminum is now **continuously cast** into slabs, billets or strip, which is faster and wastes less metal than ingot casting.',
        'Foundries use **solidification simulation** to predict filling, temperatures, shrinkage and stresses before making a mold, cutting trial and error.',
      ],
    },
  ],
  forming: [
    {
      title: 'Formability limits',
      body: [
        'Sheet metal fails by **necking** and tearing. A **forming limit diagram** shows the combinations of strains a sheet can take before it necks.',
        'Formability improves with:',
        '- A high **strain-hardening exponent** n, which spreads strain out.',
        '- A high **plastic strain ratio** r, which resists thinning (good for deep drawing).',
        '- Good lubrication and generous die radii.',
      ],
    },
    {
      title: 'Texture and anisotropy',
      body: [
        'Rolling lines up grains in preferred orientations, called **texture**. Properties then differ with direction.',
        '- In deep drawing, uneven anisotropy causes **earing**: wavy rims on drawn cups.',
        '- Controlled texture can help, as in electrical steels where it lowers magnetic losses.',
        'Annealing and controlled rolling are used to set the texture that the next process needs.',
      ],
    },
  ],
  'welding-joining': [
    {
      title: 'Weld defects and inspection',
      body: [
        'Common weld defects include:',
        '- **Porosity** from trapped gas.',
        '- **Lack of fusion** and **incomplete penetration**.',
        '- **Slag inclusions** and **undercut** at the weld toe.',
        '- **Cracks** (hot cracks during solidification, cold cracks from hydrogen).',
        'Welds are inspected visually and with ultrasonics or radiography against code limits.',
      ],
      diagram: 'weld_section',
    },
    {
      title: 'Residual stress and post-weld treatment',
      body: [
        'Uneven heating and cooling leave **residual stresses** near yield strength around welds, and cause **distortion**.',
        '- **Post-weld heat treatment** relaxes the stresses and tempers hard zones.',
        '- **Peening** the weld toe adds compressive stress, improving fatigue life.',
        '- Careful **weld sequence** and fixturing reduce distortion.',
      ],
    },
  ],
  'powder-metallurgy': [
    {
      title: 'Making powders',
      body: [
        'Powder shape and size control how it packs and sinters:',
        '- **Gas atomization**: molten metal broken up by gas jets gives **spherical** powders that flow well (used for AM and HIP).',
        '- **Water atomization**: cheaper, gives **irregular** powders that press well (used for pressed parts).',
        '- **Chemical** and **electrolytic** methods give very fine or pure powders.',
      ],
    },
    {
      title: 'Metal injection molding and hardmetals',
      body: [
        '**Metal injection molding** mixes fine powder with a polymer binder, injection molds small complex parts, removes the binder and sinters them. It is used for watch, phone and medical parts.',
        '**Cemented carbides** (WC grains in a cobalt binder) are made by **liquid-phase sintering**; they are only possible through powder metallurgy and are used for cutting tools.',
      ],
    },
  ],
  'additive-manufacturing': [
    {
      title: 'Designing for additive manufacturing',
      body: [
        'AM rewards different designs than machining or casting:',
        '- **Lattices** and **topology-optimized** shapes save weight.',
        '- **Internal channels** for cooling become possible.',
        '- Several parts can be **consolidated** into one.',
        'Limits remain: overhangs need **supports**, surfaces are rough, and parts can distort from residual stress.',
      ],
    },
    {
      title: 'Qualifying AM parts',
      body: [
        'AM properties depend on many process settings, so parts must be **qualified** carefully:',
        '- Monitoring the melt pool and layers during building.',
        '- **CT scanning** for internal pores.',
        '- Test bars built alongside parts.',
        'Fatigue is the biggest concern: rough surfaces and lack-of-fusion pores start cracks, which is why critical parts are HIPed and machined.',
      ],
    },
  ],
  'ceramic-structures': [
    {
      title: 'Silicates and carbon',
      body: [
        '**Silicates** are built from SiO₄ tetrahedra. Linking them in chains, sheets or 3D networks gives the minerals in rocks, clays, cements and glass.',
        'Carbon has several forms: **diamond** (3D covalent network, very hard), **graphite** (sheets held by weak bonds, soft and conductive), and **graphene**, **nanotubes** and **fullerenes**.',
      ],
    },
    {
      title: 'Defects in ceramics',
      body: [
        'Point defects in ionic crystals must keep the crystal **electrically neutral**:',
        '- A **Schottky defect** is a pair of missing cation and anion.',
        '- A **Frenkel defect** is an ion moved from its site to an interstitial position.',
        'Adding ions of a different charge creates vacancies. In **yttria-stabilized zirconia**, oxygen vacancies let oxygen ions move, which is how fuel cells and oxygen sensors work.',
      ],
    },
  ],
  sintering: [
    {
      title: 'Grain growth vs densification',
      body: [
        'During sintering, pores shrink but grains also grow. If grains grow too fast, pores get trapped inside them and can no longer be removed.',
        '- **Dopants** such as MgO in alumina slow grain growth, letting the part reach full density (used for translucent lamp tubes).',
        '- **Fast heating** and lower temperatures favor densification over grain growth.',
      ],
    },
    {
      title: 'Pressure-assisted sintering',
      body: [
        'Applying pressure helps difficult materials densify:',
        '- **Hot pressing**: uniaxial pressure in a die.',
        '- **Hot isostatic pressing**: gas pressure from all sides.',
        '- **Spark plasma sintering**: electric current heats the powder very fast while it is pressed.',
        'These methods give finer grains and near-full density, but they cost more and limit shapes.',
      ],
    },
  ],
  'glass-ceramics': [
    {
      title: 'Viscosity and working points',
      body: [
        'Glass has no melting point; it gets steadily stiffer as it cools. Glassmakers use viscosity points:',
        '- **Working point**: soft enough to shape.',
        '- **Softening point**: sags under its own weight.',
        '- **Annealing point**: stresses relax in minutes.',
        '- **Strain point**: below this, it behaves as a rigid solid.',
        'Annealing near the annealing point removes stresses that would otherwise make glass shatter.',
      ],
    },
    {
      title: 'Special glasses',
      body: [
        '- **Soda-lime glass**: cheap, for windows and bottles.',
        '- **Borosilicate**: low thermal expansion, resists thermal shock (lab glass, cookware).',
        '- **Fused silica**: pure SiO₂, very low expansion and transparent to UV.',
        '- **Aluminosilicate**: ion-exchanged for tough phone cover glass.',
        '- **Optical fiber** glass with ultra-low impurities carries light over long distances.',
      ],
    },
  ],
  refractories: [
    {
      title: 'Types of refractories',
      body: [
        'Refractories are chosen to be chemically compatible with what they touch:',
        '- **Acidic** (silica) refractories resist acidic slags.',
        '- **Basic** (magnesia, dolomite) refractories resist basic steelmaking slags.',
        '- **Neutral** ones (alumina, chromite, carbon) are used where conditions vary.',
        'Magnesia–carbon bricks line steel converters because carbon resists slag wetting and thermal shock.',
      ],
    },
    {
      title: 'Monolithics and insulation',
      body: [
        'Besides bricks, many linings use **monolithic** refractories (castables, ramming mixes) installed like concrete. They are faster to install and have no joints.',
        '**Insulating** refractories and ceramic fibers have high porosity to keep heat in. A furnace wall usually combines a dense **hot face** with insulating backing layers.',
      ],
    },
  ],
}
