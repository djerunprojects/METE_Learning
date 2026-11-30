import type { CaseStudy } from '../types'
import { no, ok } from './cases-a'

// Library · Case studies, part B. Composite teaching scenarios based on typical cases in ASM Handbook Vol. 11,
// Reed (The Superalloys), Fontana (Corrosion Engineering), Campbell (Castings) and Ashby (Materials Selection).

export const casesB: CaseStudy[] = [
  {
    id: 'turbine-blade',
    title: 'The stretched turbine blade',
    summary: 'A turbine blade grew longer and rubbed the casing. Was it overheated?',
    kind: 'failure',
    intro: [
      'During an inspection of an industrial gas turbine, one **nickel superalloy blade** was found to have **grown in length** and rubbed against the casing. Its neighbors look normal.',
    ],
    steps: [
      {
        evidence: ['The blade is permanently longer by about 1%. It ran at constant speed under steady centrifugal load for 20 000 hours.'],
        diagram: 'creep_curve',
        question: 'Which mechanism makes a blade grow slowly under constant load at high temperature?',
        options: [
          ok('Creep', 'Slow, time-dependent plastic deformation under constant load at high temperature is creep.'),
          no('Fatigue', 'Fatigue cracks parts under cyclic loads; it does not stretch them uniformly.'),
          no('Thermal expansion', 'Thermal expansion reverses on cooling; this growth is permanent.'),
        ],
      },
      {
        evidence: ['In the SEM, the cube-shaped γ′ precipitates in this blade have joined into **long plates (rafts)**. Small **voids** appear at the carbides.'],
        question: 'What stage of creep life has the blade reached?',
        options: [
          ok('Late secondary or early tertiary creep, with damage starting to grow', 'Rafting and void formation show the blade is well into its creep life.'),
          no('Primary creep, just after installation', 'Rafting and voids take a long time to develop.'),
          no('No damage: these features are normal in new blades', 'New blades have cuboidal γ′ and no voids.'),
        ],
      },
      {
        evidence: ['The blade\'s **thermal barrier coating** has **spalled off** over part of the leading edge. Neighbor blades still have their coating.'],
        question: 'Why did this blade creep faster than its neighbors?',
        options: [
          ok('Without its insulating coating the metal ran hotter, and creep rate rises steeply with temperature', 'Creep rate grows exponentially with temperature; losing the barrier coating raised the metal temperature.'),
          no('It was made of a different alloy', 'All blades in the set are the same alloy.'),
          no('It carried a much higher load', 'All blades spin at the same speed with similar loads.'),
        ],
      },
      {
        evidence: ['The coating had failed where the **thermally grown oxide** under it was thickest.'],
        question: 'What usually makes a thermal barrier coating spall?',
        options: [
          ok('Growth of the oxide layer under the topcoat plus thermal expansion mismatch during start-stop cycles', 'The growing alumina layer and cyclic thermal stress crack the coating loose.'),
          no('The ceramic topcoat melted', 'The zirconia topcoat melts far above turbine temperatures.'),
          no('The coating was too thin to see', 'Coating spallation is driven by stresses at the interface.'),
        ],
      },
      {
        evidence: ['Operators ask how to prevent this in future.'],
        question: 'Which action is most effective?',
        options: [
          ok('Inspect coatings regularly and recoat or replace blades on a creep-life schedule', 'Life management based on temperature, time and coating condition prevents creep failures.'),
          no('Run the turbine hotter for better efficiency', 'Higher temperature would make creep much worse.'),
          no('Replace the superalloy with aluminum to save weight', 'Aluminum melts at 660 °C.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: accelerated creep after thermal barrier coating loss',
      body: ['The **TBC spalled** from oxide growth and thermal cycling. The unprotected metal ran hotter, so it **crept faster**, with rafting and voids, until the blade stretched enough to rub the casing.'],
      lessons: [
        'Creep rate rises steeply with temperature, so a few tens of degrees matter.',
        'Thermal barrier coatings are part of the blade\'s life, not an optional extra.',
        'Rafting and creep voids are microstructural signs of consumed creep life.',
        'Hot parts are managed by life prediction and inspection.',
      ],
    },
    chapters: ['superalloys', 'thermal-barrier-coatings', 'fatigue-creep'],
    sources: ['Reed, The Superalloys: Fundamentals and Applications', 'Padture, Gell & Jordan, Science (2002)'],
  },
  {
    id: 'boat-fittings',
    title: 'The corroded boat fittings',
    summary: 'Aluminum deck fittings on a sailboat crumbled around their stainless steel bolts.',
    kind: 'failure',
    intro: [
      'A sailboat owner finds white powder and deep pits in the **aluminum** deck fittings, but only **around the stainless steel bolts** that hold them down. The rest of the aluminum looks fine.',
    ],
    steps: [
      {
        evidence: ['Before blaming the bolts, list what any galvanic cell needs.'],
        question: 'Which set of conditions is required for galvanic corrosion?',
        options: [
          ok('Two different metals, electrical contact between them, and an electrolyte wetting both', 'Remove any one and the galvanic cell cannot work.'),
          no('Only a single metal and air', 'That describes atmospheric corrosion of one metal, not a galvanic couple.'),
          no('High temperature and dry air', 'Galvanic corrosion needs an electrolyte such as seawater.'),
        ],
      },
      {
        evidence: ['Seawater spray keeps the joint wet much of the time.'],
        question: 'What form of corrosion is this?',
        options: [
          ok('Galvanic corrosion', 'Two different metals in electrical contact with an electrolyte form a corrosion cell.'),
          no('Uniform corrosion', 'The attack is concentrated at the bolts, not spread evenly.'),
          no('Erosion corrosion', 'There is no high-velocity flow here.'),
        ],
      },
      {
        evidence: ['In the galvanic series in seawater, aluminum lies well on the active side of stainless steel.'],
        question: 'Which metal corrodes?',
        options: [
          ok('The aluminum, because it is more active and becomes the anode', 'The more active metal of a couple corrodes faster; the noble one is protected.'),
          no('The stainless steel bolts', 'The noble metal becomes the cathode and is protected.'),
          no('Both equally', 'Coupling speeds up the more active metal and slows the noble one.'),
        ],
      },
      {
        evidence: ['The bolts have a large wetted area of stainless steel washers, while the aluminum is only exposed in small spots where the paint is chipped.'],
        question: 'Why is the attack so severe?',
        options: [
          ok('A large cathode and a small anode concentrate the corrosion current on a small aluminum area', 'The cathode area sets the current; when the anode is small, attack is intense.'),
          no('Small anodes corrode more slowly', 'The opposite: the same current on a small area means fast local attack.'),
          no('Paint makes galvanic corrosion stronger everywhere', 'Paint on the anode alone is the problem: it shrinks the anode area at chips.'),
        ],
      },
      {
        evidence: ['The owner wants to keep aluminum fittings.'],
        question: 'Which fix works best?',
        options: [
          ok('Insulate the bolts from the aluminum with nylon washers and sleeves, and seal the joint', 'Breaking the electrical path or keeping out the electrolyte stops the galvanic cell.'),
          no('Paint only the aluminum around the bolts', 'Any scratch in the paint becomes a tiny anode next to a big cathode, so attack gets even more intense.'),
          no('Use copper bolts instead', 'Copper is even more noble relative to aluminum and would be worse.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: galvanic corrosion of aluminum coupled to stainless steel',
      body: ['In seawater, **aluminum** became the **anode** of a couple with the **stainless steel** bolts. A **large cathode** and **small anode** areas concentrated the attack.'],
      lessons: [
        'Check the galvanic series before joining dissimilar metals.',
        'Avoid a small anode next to a large cathode.',
        'Insulate dissimilar metals and keep the joint dry.',
        'If only one metal is painted, paint the cathode, not the anode.',
      ],
    },
    chapters: ['electrochemistry', 'forms-of-corrosion', 'protection-coatings'],
    sources: ['Fontana, Corrosion Engineering (galvanic corrosion)', 'Jones, Principles and Prevention of Corrosion'],
  },
  {
    id: 'porous-casting',
    title: 'The leaking aluminum casting',
    summary: 'Cast aluminum pump housings leak under pressure tests. Find the defect and the fix.',
    kind: 'failure',
    intro: [
      'A foundry sand casts **A356 aluminum** pump housings. About one in ten housings **leaks** during the pressure test, and the rejects come mostly from castings poured on humid days.',
    ],
    steps: [
      {
        evidence: ['Sectioning a leaking housing shows many **small, smooth, round pores** spread through the wall, especially near the top surfaces.'],
        diagram: 'casting_section',
        question: 'What type of porosity is this?',
        options: [
          ok('Gas porosity', 'Smooth, round pores come from gas bubbles forming as the metal freezes.'),
          no('Shrinkage porosity', 'Shrinkage pores are jagged and branching, following dendrites in the last-freezing regions.'),
          no('Cracks', 'Cracks are sharp and planar, not round.'),
        ],
      },
      {
        evidence: ['Liquid aluminum dissolves much more of one gas than solid aluminum does.'],
        question: 'Which gas causes porosity in aluminum castings?',
        options: [
          ok('Hydrogen, picked up from moisture', 'Molten aluminum reacts with water vapor, absorbing hydrogen that comes out of solution on freezing.'),
          no('Nitrogen from the air', 'Nitrogen barely dissolves in aluminum.'),
          no('Oxygen', 'Oxygen forms oxide films rather than dissolving as a gas.'),
        ],
      },
      {
        evidence: ['The humid-day pattern now makes sense.'],
        question: 'What is the best melt treatment?',
        options: [
          ok('Degas the melt with argon bubbled through a rotary degasser, and keep tools and charge dry', 'Inert gas bubbles sweep hydrogen out of the melt; dry materials stop it coming back.'),
          no('Pour the metal hotter', 'Hotter metal dissolves more hydrogen, making things worse.'),
          no('Add more silicon', 'Silicon improves fluidity but does not remove hydrogen.'),
        ],
      },
      {
        evidence: ['Some housings also show jagged voids in the thick boss at the top.'],
        question: 'What fixes those jagged voids?',
        options: [
          ok('Add or enlarge a riser so the thick section is fed with liquid while it shrinks', 'Jagged voids are shrinkage porosity; thick sections must be fed until they freeze.'),
          no('Degas the melt more', 'Degassing removes gas porosity, not shrinkage.'),
          no('Cool the whole casting faster everywhere', 'The thick section still freezes last unless it is fed or chilled.'),
        ],
      },
      {
        evidence: ['The foundry wants a quick check of melt quality before every pour.'],
        question: 'Which simple test shows how much gas a melt will release?',
        options: [
          ok('A reduced pressure test: freeze a small sample under vacuum and compare its density with one frozen in air', 'Low pressure makes dissolved hydrogen form large pores, so a low density shows a gassy melt.'),
          no('A tensile test on the finished casting', 'That is far too late to adjust the melt.'),
          no('Measuring the melt\'s color', 'Color says nothing about dissolved hydrogen.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: hydrogen gas porosity, plus some shrinkage',
      body: ['Moisture on humid days put **hydrogen** into the aluminum melt; it came out as **round gas pores** on freezing. Thick sections also showed **shrinkage**. **Degassing** and better **risering** fix both.'],
      lessons: [
        'Round, smooth pores mean gas; jagged pores mean shrinkage.',
        'Hydrogen is the gas in aluminum castings; it comes from moisture.',
        'Degas melts and keep everything dry.',
        'Feed thick sections with risers, using Chvorinov\'s rule.',
      ],
    },
    chapters: ['solidification-casting', 'nucleation-growth'],
    sources: ['Campbell, Castings', 'Callister & Rethwisch, ch. 11 (casting)'],
  },
  {
    id: 'plated-bolts',
    title: 'The bolts that snapped overnight',
    summary: 'New high-strength bolts broke the day after assembly, under steady load.',
    kind: 'failure',
    intro: [
      'A machine builder assembled a frame with new **zinc-plated, high-strength alloy steel bolts** (hardness about 45 Rockwell C). The next morning, several bolt heads had **popped off**. No load had been applied beyond the tightening torque.',
    ],
    steps: [
      {
        evidence: ['The fractures are at the first thread under the head. The surfaces are bright and grainy, and the SEM shows **intergranular** facets: smooth grain faces.'],
        question: 'What does delayed, intergranular fracture under steady stress in a high-strength steel suggest?',
        options: [
          ok('Hydrogen embrittlement', 'High-strength steel, static tension, a delay and intergranular fracture are classic hydrogen embrittlement signs.'),
          no('Fatigue', 'There was no cyclic loading, and fatigue surfaces show beach marks.'),
          no('Ductile overload from overtightening', 'Overload in a ductile steel gives dimples and necking right away, not hours later.'),
        ],
      },
      {
        evidence: ['The bolts were acid-cleaned and then **electroplated** with zinc by the supplier.'],
        question: 'Where did the hydrogen come from?',
        options: [
          ok('Acid pickling and electroplating, which release hydrogen at the steel surface', 'Hydrogen atoms produced during cleaning and plating diffuse into the steel.'),
          no('From the zinc itself', 'Zinc contains no significant hydrogen.'),
          no('From the air during storage', 'Dry air does not charge steel with hydrogen.'),
        ],
      },
      {
        evidence: ['The plating specification required a **baking** step within a few hours of plating. The supplier\'s records show it was skipped.'],
        question: 'What does the baking step do?',
        options: [
          ok('Holding at about 200 °C lets hydrogen diffuse out before it can cause cracking', 'Baking drives out diffusible hydrogen from the steel.'),
          no('It hardens the zinc', 'Baking is about removing hydrogen from the steel.'),
          no('It improves the bolt\'s color', 'Appearance is not the purpose.'),
        ],
      },
      {
        evidence: ['The builder wants to make the joint safe.'],
        question: 'Which combination of actions is best?',
        options: [
          ok('Enforce baking after plating (or use non-electrolytic coatings) and avoid unnecessarily high bolt hardness', 'Removing the hydrogen source and reducing susceptibility both cut the risk.'),
          no('Use even harder bolts', 'Harder steels are more susceptible to hydrogen embrittlement.'),
          no('Tighten the bolts less and hope', 'Lower stress helps a little, but the hydrogen problem remains.'),
        ],
      },
      {
        evidence: ['The supplier disputes the finding.'],
        question: 'How can the lab confirm hydrogen embrittlement on bolts from the same batch?',
        options: [
          ok('Load unused bolts from the batch to the same tension and hold them: if they fail with delay, and baked bolts do not, hydrogen is confirmed', 'A sustained-load test on as-received and baked bolts separates hydrogen effects from other causes.'),
          no('Check the zinc thickness', 'Coating thickness does not show whether the steel holds hydrogen.'),
          no('Measure the bolt length', 'Length says nothing about embrittlement.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: hydrogen embrittlement from plating without baking',
      body: ['**Pickling and electroplating** charged the **high-strength** bolts with hydrogen. The required **baking** was skipped, and under tightening stress the hydrogen caused **delayed intergranular cracking**.'],
      lessons: [
        'High-strength steels are the most susceptible to hydrogen embrittlement.',
        'Delayed failure under static load is a hydrogen warning sign.',
        'Bake plated high-strength parts promptly, or use coatings that do not charge hydrogen.',
        'Process records are key evidence in a root cause analysis.',
      ],
    },
    chapters: ['forms-of-corrosion', 'root-cause-analysis', 'fuel-cells-hydrogen'],
    sources: ['ASM Handbook, Vol. 11 (hydrogen damage)', 'Revie & Uhlig, Corrosion and Corrosion Control (hydrogen damage)'],
  },
  {
    id: 'plastic-gear',
    title: 'The jamming plastic gears',
    summary: 'Nylon gears in a garden-water timer seize after a wet summer.',
    kind: 'failure',
    intro: [
      'A company makes outdoor water timers with small **nylon 6,6 gears** molded to tight tolerances. After a humid, rainy summer, many units come back **jammed**. The gears look intact.',
    ],
    steps: [
      {
        evidence: ['Before redesigning, the engineers want proof that water is involved.'],
        question: 'Which simple test confirms moisture uptake?',
        options: [
          ok('Weigh returned gears, dry them in an oven, and weigh again', 'A measurable weight loss on drying shows how much water the gears absorbed.'),
          no('Look at them under a magnifying glass', 'Absorbed water is invisible.'),
          no('Bend one until it breaks', 'A bend test does not measure water content.'),
        ],
      },
      {
        evidence: ['Measured gears are about **2% larger** than the drawing. Dried in an oven, they shrink back close to size.'],
        question: 'Why did the gears grow?',
        options: [
          ok('Nylon absorbs water, which swells it and softens it', 'Polar amide groups attract water; nylon 6,6 can take up a few percent of water by weight.'),
          no('Thermal expansion in hot weather', 'Thermal expansion would reverse on cooling and would not respond to oven drying this way.'),
          no('The gears were molded oversize', 'They returned close to size after drying, so moisture was the cause.'),
        ],
      },
      {
        evidence: ['Water also lowers the glass transition temperature of nylon.'],
        question: 'What does absorbed water do to the gear\'s stiffness?',
        options: [
          ok('It lowers it, because water acts as a plasticizer', 'Water separates the chains and lowers Tg, so the gears become softer.'),
          no('It raises it', 'Plasticizers soften polymers.'),
          no('It has no effect', 'Moisture significantly changes nylon\'s properties.'),
        ],
      },
      {
        evidence: ['The designers need a gear polymer that stays dimensionally stable when wet, with low friction.'],
        question: 'Which material is the best replacement?',
        options: [
          ok('Acetal (polyoxymethylene)', 'Acetal absorbs very little water, is stiff and slides with low friction, so it is a classic gear material.'),
          no('Nylon 6, which absorbs even more water', 'Nylon 6 absorbs more water than nylon 6,6.'),
          no('Low-density polyethylene', 'It is far too soft and creeps under load.'),
        ],
      },
      {
        evidence: ['Marketing wants to keep nylon for a cheaper model.'],
        question: 'How could the design still use nylon safely?',
        options: [
          ok('Size the gears for the moisture-conditioned state and leave enough clearance for swelling', 'Designing for the swollen, softer condition keeps the mesh free in humid weather.'),
          no('Make the gears fit even more tightly', 'Tighter fits would jam sooner.'),
          no('Paint the gears to keep out all moisture', 'Paint wears off sliding gear teeth quickly.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: moisture absorption by nylon gears',
      body: ['**Nylon 6,6** absorbed water in humid conditions, **swelling** by about 2% and losing stiffness. The tight gear mesh **jammed**. A low-absorption polymer such as **acetal** solves it.'],
      lessons: [
        'Polyamides absorb water, changing their size and stiffness.',
        'Design tolerances must include the service environment.',
        'Acetal is stiff, low friction and stable in water.',
        'Testing in realistic conditions catches such problems before launch.',
      ],
    },
    chapters: ['polymer-thermal', 'polymer-structure', 'friction'],
    sources: ['Osswald, Polymer Processing Fundamentals', 'Callister & Rethwisch, ch. 15'],
  },
  {
    id: 'cryogenic-tank',
    title: 'Choosing a material for a liquefied gas tank',
    summary: 'Select a material for a tank holding liquefied natural gas at −162 °C.',
    kind: 'selection',
    intro: [
      'An energy company needs a large inner tank for **liquefied natural gas** at **−162 °C**. It must stay **tough** at that temperature, be **weldable** on site, and be affordable at very large tonnage.',
    ],
    steps: [
      {
        evidence: ['The first idea is ordinary carbon structural steel because it is cheap.'],
        diagram: 'charpy_dbtt',
        question: 'Why is plain carbon steel unsuitable?',
        options: [
          ok('As a BCC steel, it becomes brittle far above −162 °C', 'Plain carbon steel is on its lower shelf at cryogenic temperatures.'),
          no('It is too strong', 'Strength is not the problem; toughness is.'),
          no('It is not weldable', 'It is easily welded; the problem is brittleness in the cold.'),
        ],
      },
      {
        evidence: ['Candidates: **9% nickel steel**, **304 austenitic stainless steel**, **5083 aluminum**, and **Invar 36**.'],
        question: 'Why do austenitic stainless steel and aluminum stay tough at cryogenic temperatures?',
        options: [
          ok('They are FCC, so they have no ductile-to-brittle transition', 'FCC metals keep many slip systems active at low temperature and stay ductile.'),
          no('They are coated with a protective oxide', 'Oxide films protect against corrosion, not brittle fracture.'),
          no('They have very high hardness', 'Hardness has nothing to do with it.'),
        ],
      },
      {
        evidence: ['9% nickel steel is BCC but specially processed to keep its transition below −196 °C. It is about **twice as strong** as 304 at a similar cost per tonne, so thinner walls are possible.'],
        question: 'For a very large land-based tank, which material is commonly chosen?',
        options: [
          ok('9% nickel steel', 'Its high strength allows thinner walls and less tonnage, and it keeps good toughness at −162 °C.'),
          no('Invar 36 everywhere', 'Invar is excellent for thin membranes because of its low expansion, but costly for a thick self-supporting tank.'),
          no('Gray cast iron', 'Cast iron is brittle and unsuitable.'),
        ],
      },
      {
        evidence: ['Thin **membrane** tanks inside ships must contract as little as possible when cooled.'],
        question: 'Which material suits a thin membrane that must hardly shrink when cooled?',
        options: [
          ok('Invar 36, with its near-zero thermal expansion', 'Almost no contraction means low thermal stress in the membrane.'),
          no('Aluminum, which has high expansion', 'Aluminum contracts a lot on cooling.'),
          no('Polyethylene', 'Polymers become brittle and contract greatly at cryogenic temperatures.'),
        ],
      },
      {
        evidence: ['The 9% nickel steel plates must be welded on site.'],
        question: 'Which filler metal keeps the welds tough at −162 °C?',
        options: [
          ok('A nickel-base filler metal, which gives an FCC weld that stays tough', 'Nickel-base weld metal has no ductile-to-brittle transition, so the joints match the plate\'s low-temperature toughness.'),
          no('An ordinary carbon steel electrode', 'Carbon steel weld metal would be brittle at cryogenic temperature.'),
          no('Any filler, as long as it is strong', 'Toughness at the service temperature matters more than strength here.'),
        ],
      },
    ],
    conclusion: {
      title: 'Choice: 9% nickel steel for the tank (Invar for membranes)',
      body: ['Cryogenic service rules out ordinary **BCC** steel. **FCC** alloys and specially processed **9% Ni steel** stay tough; 9% Ni wins for large tanks on **strength per cost**, while **Invar** suits thin membranes because it **hardly contracts**.'],
      lessons: [
        'Toughness at the minimum service temperature comes first in cryogenic design.',
        'FCC metals have no ductile-to-brittle transition.',
        'Strength per cost decides between tough candidates for large structures.',
        'Thermal contraction matters for thin, constrained parts.',
      ],
    },
    chapters: ['fracture-toughness', 'selection-tradeoffs', 'optical-thermal'],
    sources: ['Ashby, Materials Selection in Mechanical Design', 'ASM Handbook, Vol. 1 (low-temperature properties of steels)'],
  },
]
