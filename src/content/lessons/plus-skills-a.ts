import type { SkillLesson } from '../types'

// Lessons for Steels & Cast Irons, Surface Hardening, Non-ferrous Extraction, Corrosion Kinetics & Polarization
// and Mechanical Behavior of Ceramics (added in version 2.2).
// Sources: Callister & Rethwisch (ch. 11, 12, 16, 17); Krauss, Steels: Processing, Structure, and Performance;
// ASM Handbook Vol. 4 (heat treating); Gilchrist, Extraction Metallurgy; Habashi, Handbook of Extractive Metallurgy;
// Jones, Principles and Prevention of Corrosion; Fontana, Corrosion Engineering; Wachtman, Mechanical Properties of Ceramics.

export const plusSkillLessonsA: SkillLesson[] = [
  {
    nodeId: 'steels-cast-irons',
    cards: [
      {
        title: 'One element, many alloys',
        body: [
          'Iron–carbon alloys are the most used engineering metals. The carbon content splits them into two families:',
          '- **Steels**: up to about 2 wt% C (most below 1%). They are hot worked, rolled and forged.',
          '- **Cast irons**: about 2–4 wt% C plus 1–3% Si. They melt lower and flow well, so they are cast to shape.',
          'Steels are grouped further by carbon level and alloying, named with codes such as **AISI** 1020 (plain carbon, 0.20% C) or 4140 (Cr–Mo, 0.40% C).',
        ],
      },
      {
        title: 'Carbon and alloy steels',
        body: [
          '- **Low-carbon** (below 0.25% C): ferrite and pearlite, soft, ductile and weldable. Car bodies, beams, wire.',
          '- **Medium-carbon** (0.25–0.6% C): quenched and tempered for strength. Shafts, gears, rails.',
          '- **High-carbon** (0.6–1.4% C): hardest and most wear resistant, least tough. Springs, knives, tools.',
          '**Alloy steels** add Cr, Mo, Ni or Mn, mainly to raise **hardenability** so thick parts harden through. **HSLA** steels add tiny amounts of Nb, V or Ti for fine grains and strength without losing weldability.',
        ],
      },
      {
        title: 'Tool and stainless steels',
        body: [
          '**Tool steels** have high carbon and strong carbide formers (W, Mo, V, Cr). Hard carbides resist wear, and **high-speed steels** keep their hardness when red hot.',
          '**Stainless steels** contain at least about **11–12% Cr**, which forms a thin, self-healing Cr₂O₃ **passive film**:',
          '- **Ferritic** (BCC, Cr only): cheap, magnetic.',
          '- **Austenitic** (FCC, Cr + Ni, e.g. 304, 316): ductile, non-magnetic, the most corrosion resistant; cannot be hardened by quenching.',
          '- **Martensitic** (more C): can be quenched hard, for knives and turbine blades.',
          '- **Duplex**: half ferrite, half austenite, strong and resistant to chloride stress corrosion cracking.',
        ],
      },
      {
        title: 'Cast irons: where the carbon goes',
        formula: 'cast-iron-ce',
        body: [
          'In cast iron the extra carbon ends up either as **graphite** or as hard **cementite** (Fe₃C). Silicon and slow cooling favor graphite; fast cooling and little Si give cementite.',
          '- **Grey iron**: graphite **flakes**. Cheap, damps vibration, machines well, but the flake tips act as cracks, so it is brittle in tension.',
          '- **White iron**: carbon as cementite. Very hard and wear resistant, but brittle; fracture surfaces look white.',
          '- **Ductile (nodular) iron**: Mg or Ce added before casting makes graphite grow as **spheres**, so it is strong and ductile.',
          '- **Malleable iron**: white iron annealed so cementite breaks down into graphite clusters.',
        ],
      },
      {
        title: 'Choosing an iron-based alloy',
        body: [
          'The matrix around the graphite can be ferrite, pearlite or, after heat treatment, bainite: **austempered ductile iron** (**ADI**) rivals forged steel in strength.',
          '**Compacted graphite iron** (**CGI**), with worm-like graphite, sits between grey and ductile iron and is used for diesel engine blocks.',
          'A designer weighs strength, toughness, wear, corrosion, castability, weldability and cost: an engine block may be grey or compacted iron, a crankshaft forged steel or ductile iron, a kitchen sink austenitic stainless.',
        ],
      },
    ],
    keyPoints: [
      'Steels have up to about 2% C; cast irons about 2–4% C with silicon.',
      'More carbon raises hardness and strength but lowers ductility and weldability.',
      'Alloying mainly raises hardenability; stainless needs at least about 11% Cr for a passive film.',
      'Grey iron has graphite flakes (brittle), ductile iron has spheres (tough), white iron has cementite (hard).',
      'Silicon and slow cooling favor graphite; fast cooling gives white iron.',
    ],
  },
  {
    nodeId: 'surface-hardening',
    cards: [
      {
        title: 'Hard outside, tough inside',
        diagram: 'case_profile',
        body: [
          'Gears, cams and bearings need a **hard, wear-resistant surface** but a **tough core** that will not snap under impact.',
          'A single steel cannot do both, so we harden only a thin **case**, from a few hundredths of a millimeter to a few millimeters deep.',
          'The **effective case depth** is usually taken as the depth where hardness falls to 50 **HRC**.',
          'A bonus: the hardened case is usually left in **compressive residual stress**, which delays fatigue cracks starting at the surface.',
        ],
      },
      {
        title: 'Carburizing',
        formula: 'carburizing-erf',
        body: [
          'A low-carbon steel (about 0.1–0.25% C) is held in **austenite** at about 900–950 °C in a carbon-rich gas. Carbon diffuses in and raises the surface to about 0.8–1% C.',
          'The part is then **quenched**: the high-carbon surface becomes hard martensite, the low-carbon core stays tough.',
          'Case depth grows with the **square root of time** and rises steeply with temperature, because the diffusion coefficient follows an Arrhenius law.',
          '**Carbonitriding** adds nitrogen as well, at a slightly lower temperature, for thinner cases.',
        ],
      },
      {
        title: 'Nitriding',
        body: [
          'In **nitriding**, nitrogen diffuses into the steel at about 500–570 °C, **below** the austenite range, so there is no quench and very little distortion.',
          'Nitrogen forms fine, hard **nitrides** with Al, Cr, Mo and V, so special nitriding steels contain these elements.',
          'Cases are thin (typically 0.1–0.6 mm) and need long times, but they are very hard and keep their hardness when warm.',
          'A thin **compound (white) layer** of iron nitrides can form on top; it resists wear and corrosion but can be brittle.',
        ],
      },
      {
        title: 'Hardening without changing composition',
        body: [
          '**Induction** and **flame hardening** use a medium-carbon steel (about 0.4–0.5% C) that already has enough carbon to form hard martensite.',
          'Only the surface is heated into austenite, quickly, by an induction coil or a flame; then it is **quenched**. The core never transforms.',
          'Induction heating is fast, clean and easy to automate. Higher frequency concentrates the current near the surface (the **skin effect**), giving a thinner case.',
          '**Laser** and **electron-beam hardening** do the same with a focused beam on small areas.',
        ],
      },
      {
        title: 'Choosing a method',
        body: [
          '- **Carburizing**: deep, hard cases on low-carbon steel; needs a quench, so some distortion. Gears and shafts.',
          '- **Nitriding**: thinner, very hard, almost no distortion; long cycle. Crankshafts, dies, precision parts.',
          '- **Induction**: fast, local, for medium-carbon steels. Axles, crankshaft journals.',
          'After carburizing or induction hardening, parts are usually given a low-temperature **temper** to relieve brittleness.',
          'Surface **decarburization** during heating does the opposite of carburizing and leaves a soft skin, so furnace atmospheres are controlled.',
        ],
      },
    ],
    keyPoints: [
      'Surface hardening gives a hard, wear-resistant case on a tough core, plus compressive surface stress.',
      'Carburizing diffuses carbon into low-carbon steel in austenite, then quenches it.',
      'Case depth grows with the square root of time and strongly with temperature.',
      'Nitriding works below the austenite range: no quench, little distortion, thin hard case.',
      'Induction and flame hardening heat only the surface of a medium-carbon steel, then quench.',
    ],
  },
  {
    nodeId: 'nonferrous-extraction',
    cards: [
      {
        title: 'Each metal, its own route',
        body: [
          'How a metal is extracted depends on how stable its compounds are, what its ore looks like and how much energy is cheap enough.',
          '- **Aluminum**: oxide too stable for carbon, so molten-salt **electrolysis**.',
          '- **Copper**: sulfide ores, smelted and **converted** with oxygen, then electrorefined; or leached.',
          '- **Zinc**: mostly roasted, leached and **electrowon**.',
          '- **Titanium**: chlorinated, then reduced by magnesium (**Kroll process**).',
        ],
      },
      {
        title: 'Aluminum: Bayer and Hall–Héroult',
        formula: 'faraday',
        body: [
          'The **Bayer process** dissolves alumina from bauxite in hot caustic soda, leaves the iron-rich **red mud** behind, and precipitates pure Al(OH)₃, which is calcined to Al₂O₃.',
          'In the **Hall–Héroult cell**, alumina dissolves in molten **cryolite** (Na₃AlF₆) at about 960 °C, far below alumina’s own melting point of 2050 °C.',
          'A current of several hundred kiloamperes reduces Al³⁺ to liquid aluminum at the carbon-lined cathode; oxygen burns the **carbon anodes** to CO₂.',
          'Smelting uses about 13–15 kWh per kilogram, which is why **recycling** aluminum saves about 95% of the energy.',
        ],
      },
      {
        title: 'Copper from sulfide ores',
        body: [
          'A flotation concentrate of chalcopyrite (CuFeS₂) is **smelted**: iron is partly oxidized into a silica **slag**, leaving a molten Cu–Fe sulfide called **matte**.',
          'In the **converter**, air or oxygen is blown through the matte. First the remaining iron oxidizes into slag, then the sulfur burns off as SO₂, leaving **blister copper** (about 98–99% Cu).',
          'The SO₂ is captured and made into **sulfuric acid**.',
          'Fire refining and casting into anodes are followed by **electrorefining**: copper dissolves from the anode and plates out at 99.99% purity; precious metals fall to the **anode slime**.',
        ],
      },
      {
        title: 'Zinc and the hydrometallurgical route',
        body: [
          'Zinc sulfide concentrate is **roasted** to ZnO, **leached** in sulfuric acid, purified (cementation with zinc dust removes Cu, Cd and Co) and **electrowon** onto aluminum cathodes.',
          'Copper oxide ores and low-grade sulfides are often **heap leached**, concentrated by **solvent extraction** and electrowon: no smelter needed.',
          'Hydrometallurgy suits low-grade ores and avoids SO₂, but handles large volumes of solution and residue.',
        ],
      },
      {
        title: 'Reactive metals: titanium and magnesium',
        body: [
          'Titanium oxide cannot be reduced by carbon without forming carbides, and titanium takes up oxygen and nitrogen, which embrittle it.',
          'The **Kroll process** chlorinates TiO₂ with chlorine and coke to **TiCl₄**, purifies it by distillation, then reduces it with molten **magnesium** in an argon-filled vessel, giving porous **titanium sponge**.',
          'The batch process and repeated vacuum melting make titanium several times more expensive than steel or aluminum.',
          '**Magnesium** is made by electrolysis of molten MgCl₂ or by silicothermic reduction of calcined dolomite (the **Pidgeon process**).',
        ],
      },
    ],
    keyPoints: [
      'Very stable oxides (Al, Ti, Mg) need electrolysis or a stronger reductant than carbon.',
      'Aluminum: Bayer process to alumina, then Hall–Héroult electrolysis in molten cryolite.',
      'Copper: smelting to matte, converting to blister copper, then electrorefining.',
      'Zinc and low-grade copper: roasting or leaching, then electrowinning.',
      'Titanium: chlorination to TiCl₄ and magnesium reduction (Kroll process).',
    ],
  },
  {
    nodeId: 'corrosion-kinetics',
    cards: [
      {
        title: 'Thermodynamics says if, kinetics says how fast',
        body: [
          'A Pourbaix diagram tells us whether a metal **can** corrode. Engineers also need to know **how fast**: a few micrometers a year is fine, a few millimeters is not.',
          'Corrosion is electrochemical, so its rate is a **current**: by Faraday’s law, each ampere dissolves a fixed mass of metal per second.',
          'The rate is set by how easily the anodic (metal dissolving) and cathodic (hydrogen or oxygen reduction) reactions proceed.',
        ],
      },
      {
        title: 'Polarization',
        formula: 'tafel',
        body: [
          'When a current flows, an electrode’s potential moves away from its equilibrium value. That shift is the **overpotential**, and the effect is **polarization**.',
          '- **Activation polarization**: the charge-transfer step is slow. Potential changes with the **log** of current (the **Tafel** equation).',
          '- **Concentration polarization**: reactants (often dissolved oxygen) cannot reach the surface fast enough, so current hits a **limiting current density**.',
          '- **Resistance (ohmic) polarization**: voltage lost across a resistive solution or film.',
          'A large **exchange current density** i₀ means the reaction runs easily; platinum has a far higher i₀ for hydrogen than zinc or lead.',
        ],
      },
      {
        title: 'Evans diagrams and the corrosion potential',
        diagram: 'evans_diagram',
        body: [
          'An **Evans diagram** plots potential against log current for the anodic and cathodic reactions.',
          'A freely corroding metal has no net current, so anodic and cathodic currents must be equal. They meet at one point: the **corrosion potential** E_corr and the **corrosion current density** i_corr.',
          'Anything that speeds up the cathodic reaction (more acid, more oxygen, a catalytic surface) raises i_corr; anything that slows either reaction lowers it.',
        ],
      },
      {
        title: 'Passivity',
        diagram: 'passivation_curve',
        body: [
          'Metals such as stainless steel, titanium, aluminum and nickel form a nanometer-thin oxide film above a certain potential.',
          'On the anodic curve, current first rises (**active**), reaches a peak called the **critical current density**, then drops by orders of magnitude (**passive**).',
          'At very high potentials the film breaks down or oxygen evolves: the **transpassive** region.',
          'Adding an oxidizer or connecting to a more noble metal can push a passivating metal into the passive range: this is the basis of **anodic protection**.',
        ],
      },
      {
        title: 'Measuring corrosion rates',
        body: [
          'A **potentiostat** controls the potential of a specimen against a reference electrode (such as the **SCE**) and measures the current.',
          '- **Tafel extrapolation**: extend the straight Tafel lines back to E_corr to read i_corr.',
          '- **Linear polarization resistance** (**LPR**): a few millivolts around E_corr; the slope is inversely proportional to i_corr. Fast and used in plant monitoring.',
          '- **EIS** and weight-loss coupons are used as well.',
          '**Pitting** is detected on a scan as a sudden rise in current at the **pitting potential**; chloride lowers it.',
        ],
      },
    ],
    keyPoints: [
      'Corrosion rate is a current density, converted to mass loss by Faraday’s law.',
      'Polarization types: activation (Tafel), concentration (limiting current) and ohmic.',
      'At E_corr the anodic and cathodic currents are equal; their crossing gives i_corr.',
      'Passive metals show active, passive and transpassive regions on an anodic scan.',
      'Tafel extrapolation and linear polarization resistance measure i_corr.',
    ],
  },
  {
    nodeId: 'ceramic-mechanical',
    cards: [
      {
        title: 'Strong but brittle',
        body: [
          'Ceramics are stiff and hard, and in **compression** they are very strong. In **tension** they fail suddenly, at much lower stress, with almost no plastic strain.',
          'Their ionic and covalent bonds make dislocation motion very difficult, so a crack tip cannot blunt by yielding the way it does in a metal.',
          'Strength is therefore set by the **largest flaw**: pores, inclusions, machining scratches or large grains.',
        ],
      },
      {
        title: 'Flaws and scatter',
        body: [
          'By fracture mechanics, fracture stress falls as flaw size grows: σ_f ∝ K_Ic / √a.',
          'Every specimen contains a different largest flaw, so nominally identical specimens break at widely different stresses.',
          'Bigger parts are more likely to contain a large flaw, so they are **weaker on average**: the **size effect**.',
          'Strength must be treated **statistically**, not as one number.',
        ],
      },
      {
        title: 'Weibull statistics',
        formula: 'weibull',
        diagram: 'weibull_curves',
        body: [
          'The **Weibull distribution** gives the probability that a specimen survives a stress.',
          'The **Weibull modulus** m measures scatter. Chalk or brick may have m ≈ 5; engineering ceramics m ≈ 10–20; steels around 100.',
          'A **high m** means a narrow strength range and a predictable part. A low m means a designer must use a much lower stress to keep failures rare.',
          'Better processing (fewer, smaller flaws) raises both mean strength and m.',
        ],
      },
      {
        title: 'Testing ceramics',
        body: [
          'Tensile tests are hard because ceramics crack in the grips, so strength is measured in **bending**: three- or four-point flexure.',
          'The result is the **flexural strength** or **modulus of rupture** (**MOR**).',
          'Four-point bending stresses a larger volume uniformly, so it usually gives **lower** strengths than three-point bending: more chance of a bad flaw.',
          'Hardness is measured with Vickers or Knoop diamond indenters; cracks from the indent corners can estimate toughness.',
        ],
      },
      {
        title: 'Making ceramics tougher',
        body: [
          '- **Transformation toughening**: in partially stabilized zirconia, stress at a crack tip turns tetragonal grains monoclinic; their expansion squeezes the crack shut.',
          '- **Crack deflection and bridging**: elongated grains (as in silicon nitride) or fibers make cracks twist and leave bridges behind them.',
          '- **Fiber reinforcement** in ceramic matrix composites gives graceful, non-catastrophic failure.',
          'Ceramics also suffer **thermal shock** (fast temperature change causes cracking) and **slow crack growth** in moist air, which lowers long-term strength.',
        ],
      },
    ],
    keyPoints: [
      'Ceramics are strong in compression but fail from flaws in tension.',
      'Strength scatters and falls with part size: it is treated statistically.',
      'The Weibull modulus m measures scatter: higher m means more reliable parts.',
      'Strength is measured in three- or four-point bending (modulus of rupture).',
      'Transformation toughening, crack bridging and fibers raise toughness.',
    ],
  },
]
