import type { CaseOption, CaseStudy } from '../types'

// Library · Case studies, part A. Composite scenarios written for teaching, based on typical failures
// described in ASM Handbook Vol. 11 (Failure Analysis and Prevention), Wulpi (Understanding How Components Fail),
// Kou (Welding Metallurgy), Fontana (Corrosion Engineering) and Ratner (Biomaterials Science).

export const ok = (text: string, feedback: string): CaseOption => ({ text, correct: true, feedback })
export const no = (text: string, feedback: string): CaseOption => ({ text, correct: false, feedback })

export const casesA: CaseStudy[] = [
  {
    id: 'pump-shaft',
    title: 'The cracked pump shaft',
    summary: 'A water pump shaft snapped after six months. Read the fracture surface to find out why.',
    kind: 'failure',
    intro: [
      'A cooling-water pump at a factory stopped suddenly. Its **4140 steel shaft** had broken in two, right at the end of the **keyway** that holds the impeller.',
      'The pump ran continuously at constant speed. The shaft is loaded in **rotating bending** by the impeller and belt.',
    ],
    steps: [
      {
        evidence: ['You are handed the two broken halves in a plastic bag. A colleague offers to fit them back together to see how they matched.'],
        question: 'What should you do first?',
        options: [
          ok('Photograph and document both halves without touching the fracture surfaces', 'Right. Fitting the halves together crushes the fine features that record how the crack grew. Document everything first.'),
          no('Fit the halves together to check the alignment', 'Rubbing the surfaces together destroys striations and other evidence. Never re-mate fracture surfaces.'),
          no('Clean the surfaces with a wire brush', 'A wire brush erases the very features you need to read.'),
        ],
      },
      {
        evidence: [
          'The fracture surface is mostly **flat and smooth**, with curved **beach marks** spreading from one point on the surface at the keyway corner.',
          'A small **rough, grainy crescent** sits on the opposite side.',
        ],
        diagram: 'fatigue_surface',
        question: 'What failure mechanism does this show?',
        options: [
          ok('Fatigue: a crack grew slowly over many cycles, then the rest broke suddenly', 'Beach marks around an origin plus a final rough zone are the classic signature of fatigue.'),
          no('A single overload, such as a jammed impeller', 'A single overload gives a rough surface across the whole section, with no beach marks.'),
          no('Stress corrosion cracking', 'Stress corrosion cracks are usually branched and often intergranular; they do not form beach marks from rotating bending.'),
        ],
      },
      {
        evidence: ['The final overload zone is small: only about 15% of the cross-section.'],
        question: 'What does the small final zone tell you about the stress?',
        options: [
          ok('The nominal stress was low: the crack grew far before the shaft broke', 'When stress is low, the remaining section can carry the load until the crack is very large, so the final zone is small.'),
          no('The stress was very high', 'High stress would cause fast fracture early, leaving a large final overload zone.'),
          no('Nothing: the size of the zone is random', 'The final zone size is one of the most useful clues to the stress level.'),
        ],
      },
      {
        evidence: [
          'Under the microscope the origin sits exactly at the **sharp, square corner** at the end of the keyway. The drawing calls for a **rounded (filleted)** end; the machinist used a square-end cutter.',
          'Hardness and microstructure match the 4140 specification (quenched and tempered).',
        ],
        question: 'What is the root cause?',
        options: [
          ok('A sharp keyway corner concentrated the stress, so a fatigue crack started there', 'The material was fine; the geometry was not. A sharp corner can multiply the local stress several times.'),
          no('The steel was the wrong grade', 'Tests showed the steel met its specification.'),
          no('The pump ran too fast', 'Speed changes how quickly cycles add up, but the crack started because of the corner.'),
        ],
      },
      {
        evidence: ['Management wants to stop this happening again on the other pumps.'],
        question: 'Which corrective action is best?',
        options: [
          ok('Machine keyways with the specified radius and shot peen the area', 'Removing the stress concentration and adding compressive surface stress both raise fatigue life.'),
          no('Switch to a much more expensive steel', 'A stronger steel is often more notch-sensitive in fatigue; the sharp corner would still start a crack.'),
          no('Paint the shaft', 'Paint does nothing for a mechanical stress concentration.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: fatigue from a sharp keyway corner',
      body: [
        'The shaft failed by **rotating-bending fatigue**. The crack started at a **square keyway end** that should have been rounded, grew slowly (beach marks), and the small remaining section finally broke.',
      ],
      lessons: [
        'Never re-mate or clean fracture surfaces before documenting them.',
        'Beach marks + a final rough zone = fatigue; a small final zone means low nominal stress.',
        'Most fatigue failures start at stress concentrations: corners, holes, threads and weld toes.',
        'Fixing geometry and adding compressive surface stress beats switching to a stronger alloy.',
      ],
    },
    chapters: ['fatigue-creep', 'fractography', 'root-cause-analysis'],
    sources: ['ASM Handbook, Vol. 11: Failure Analysis and Prevention (shafts)', 'Wulpi, Understanding How Components Fail'],
  },
  {
    id: 'heat-exchanger',
    title: 'The leaking heat exchanger',
    summary: 'Stainless steel tubes cooled with seawater started leaking within a year.',
    kind: 'failure',
    intro: [
      'A coastal chemical plant uses a heat exchanger with **304 stainless steel tubes**. Brackish water from the estuary flows inside the tubes. The process side runs at about **70 °C**.',
      'After eleven months, several tubes leak.',
    ],
    steps: [
      {
        evidence: ['The outside of the tubes looks almost perfect. Inside, the surface is mostly bright, but there are **small, deep holes**, some right through the wall, often under deposits.'],
        question: 'Which form of corrosion is this?',
        options: [
          ok('Pitting', 'Small, deep, localized holes in an otherwise passive surface are pitting.'),
          no('Uniform corrosion', 'Uniform corrosion would thin the whole surface evenly.'),
          no('Galvanic corrosion', 'There is no second metal in contact here.'),
        ],
      },
      {
        evidence: ['Analysis of the water shows high **chloride** content. Deposits of silt sit in low-flow areas of the tubes.'],
        question: 'Why did chlorides cause pits in stainless steel?',
        options: [
          ok('Chlorides break down the passive chromium oxide film locally, and the pit becomes acidic and keeps growing', 'Once a pit starts, the solution inside becomes acidic and chloride-rich, so it grows on its own (autocatalytic).'),
          no('Chlorides make stainless steel rust evenly', 'Chlorides attack locally, not evenly.'),
          no('Chlorides react with the nickel to form a brittle compound', 'The problem is breakdown of the chromium-rich passive film.'),
        ],
      },
      {
        evidence: ['Some tubes near the inlet, where they were bent into U-shapes, show **branching cracks** instead of pits.'],
        question: 'What is the likely cause of the branching cracks?',
        options: [
          ok('Chloride stress corrosion cracking, helped by residual stress from bending and the warm temperature', 'Austenitic stainless steels are prone to chloride SCC when tensile stress, chlorides and temperatures above about 60 °C combine.'),
          no('Fatigue from pump vibration', 'Fatigue cracks are usually single and unbranched.'),
          no('Hydrogen embrittlement', 'Annealed austenitic stainless steels are very resistant to hydrogen embrittlement.'),
        ],
      },
      {
        evidence: ['The plant can afford a better alloy, but wants to avoid exotic, very expensive options.'],
        question: 'Which tube material is the best replacement?',
        options: [
          ok('2205 duplex stainless steel', 'More chromium, molybdenum and nitrogen raise pitting resistance, and the duplex structure resists chloride SCC.'),
          no('304L stainless steel', 'Lower carbon helps welding, not pitting or chloride SCC.'),
          no('Carbon steel with a thicker wall', 'Carbon steel corrodes rapidly in brackish water.'),
        ],
      },
      {
        evidence: ['Operators mention that flow is often stopped over weekends, leaving water standing in the tubes.'],
        question: 'What operating change also helps?',
        options: [
          ok('Keep the flow going or drain and flush the tubes during shutdowns', 'Stagnant water and deposits create the low-oxygen, chloride-rich spots where pits and crevices start.'),
          no('Raise the water temperature', 'Higher temperature makes pitting and SCC worse.'),
          no('Nothing: operation does not matter', 'Stagnant conditions are a major contributor.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: chloride pitting and stress corrosion cracking of 304 stainless',
      body: ['Brackish water attacked the **304** tubes by **pitting** under deposits, and **chloride SCC** at the stressed U-bends. A higher-alloy **duplex** stainless steel and better shutdown practice solve both.'],
      lessons: [
        'Stainless steels are only as good as their passive film; chlorides break it locally.',
        'Pitting resistance rises with chromium, molybdenum and nitrogen.',
        'Chloride SCC needs tensile stress, chlorides and warmth; duplex steels resist it.',
        'Stagnant water and deposits are a frequent trigger.',
      ],
    },
    chapters: ['forms-of-corrosion', 'protection-coatings', 'electrochemistry'],
    sources: ['Fontana, Corrosion Engineering', 'Revie & Uhlig, Corrosion and Corrosion Control'],
  },
  {
    id: 'winter-weld',
    title: 'The weld that cracked in winter',
    summary: 'Welds on a steel frame cracked hours after they were made. What went wrong on site?',
    kind: 'failure',
    intro: [
      'A contractor welded thick **4140 steel** lifting lugs to a crane frame outdoors on a cold, damp January morning. The welder used **stick electrodes** taken from an open box that had been on site for weeks.',
      'The next day, an inspector found **cracks** next to several welds.',
    ],
    steps: [
      {
        evidence: ['The cracks are not in the weld metal itself but just beside it, running along the fusion line.'],
        diagram: 'weld_section',
        question: 'In which zone are the cracks?',
        options: [
          ok('The heat-affected zone (HAZ)', 'The HAZ was heated and cooled fast but never melted; in hardenable steels it can become hard and brittle.'),
          no('The fusion zone', 'The cracks are next to the weld, not in it.'),
          no('The unaffected base metal', 'The base metal far from the weld was not changed by the heat.'),
        ],
      },
      {
        evidence: ['A hardness survey shows the HAZ at **over 50 Rockwell C**, much harder than the base metal.'],
        question: 'Why is the HAZ so hard?',
        options: [
          ok('The thick, cold plate cooled the HAZ very fast, forming martensite in this hardenable steel', 'A 4140 steel has high hardenability, and a cold, thick part acts as a heat sink.'),
          no('The weld metal added carbon to the HAZ', 'Carbon diffusion during welding is tiny; the hardness comes from fast cooling.'),
          no('Hardness tests are always high near welds', 'Properly preheated welds in this steel give much lower HAZ hardness.'),
        ],
      },
      {
        evidence: ['The cracks appeared **hours after welding**, not while the weld was hot.'],
        question: 'What type of cracking is this?',
        options: [
          ok('Hydrogen-induced (cold) cracking', 'Delayed cracking at low temperature in a hard HAZ is the hallmark of hydrogen cracking.'),
          no('Solidification (hot) cracking', 'Hot cracks form in the weld metal as it freezes, not hours later in the HAZ.'),
          no('Lamellar tearing', 'Lamellar tearing runs parallel to the plate surface under through-thickness stress.'),
        ],
      },
      {
        evidence: ['Three things are needed for hydrogen cracking.'],
        question: 'Where did the hydrogen come from?',
        options: [
          ok('Moisture absorbed by the electrode coatings and on the cold, damp steel', 'Water breaks down in the arc and puts hydrogen into the weld, which diffuses into the HAZ.'),
          no('From the steel itself', 'Steel contains very little hydrogen to start with.'),
          no('From the air\'s nitrogen', 'Nitrogen is not hydrogen; the source is moisture.'),
        ],
      },
      {
        evidence: ['The contractor must re-weld the lugs safely.'],
        question: 'Which procedure prevents the problem?',
        options: [
          ok('Preheat the steel, use dry low-hydrogen electrodes from an oven, and let the hydrogen escape with a post-weld soak', 'Preheat slows cooling (softer HAZ) and helps hydrogen escape; dry electrodes cut the hydrogen supply.'),
          no('Weld faster with less heat', 'Lower heat input makes cooling even faster and the HAZ harder.'),
          no('Quench the weld with water to finish quickly', 'Quenching would make the HAZ even harder and trap the hydrogen.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: hydrogen cracking in a hard HAZ',
      body: ['All three ingredients were present: a **hard martensitic HAZ** (hardenable steel, cold thick plate, no preheat), **hydrogen** (damp electrodes and steel) and **residual stress** from welding. Removing any one prevents cracking.'],
      lessons: [
        'Hydrogen cracking needs a susceptible microstructure, hydrogen and tensile stress.',
        'Preheat slows cooling and lets hydrogen diffuse out.',
        'Keep low-hydrogen electrodes dry in a heated oven.',
        'Delayed cracks mean inspections should wait a day or more after welding critical joints.',
      ],
    },
    chapters: ['welding-joining', 'heat-treatment-steels', 'fuel-cells-hydrogen'],
    sources: ['Kou, Welding Metallurgy', 'Easterling, Introduction to the Physical Metallurgy of Welding'],
  },
  {
    id: 'hip-revision',
    title: 'The loosening hip implant',
    summary: 'A hip replacement became painful after twelve years. What does the retrieved implant show?',
    kind: 'failure',
    intro: [
      'A patient had a **total hip replacement** twelve years ago: a **Ti-6Al-4V stem**, a **CoCrMo femoral head** and a conventional **UHMWPE** cup liner.',
      'The hip is now painful, and X-rays show **bone loss** around the cup. Surgeons replace the implant, and the parts are sent to the lab.',
    ],
    steps: [
      {
        evidence: ['The UHMWPE liner is **worn thin on one side**, by about 2 mm. The metal head is still smooth.'],
        question: 'Which component wore most?',
        options: [
          ok('The UHMWPE liner', 'The much softer polymer wears against the hard, polished metal head.'),
          no('The CoCrMo head', 'The head is still smooth; the hard alloy wears very little.'),
          no('The titanium stem', 'The stem does not slide against anything in normal use.'),
        ],
      },
      {
        evidence: ['Tissue taken from around the bone loss contains millions of **sub-micrometer polyethylene particles** inside macrophages.'],
        question: 'How do these particles cause bone loss?',
        options: [
          ok('Macrophages that swallow the particles release signals that trigger bone resorption (osteolysis)', 'Wear debris drives a chronic inflammatory response that dissolves bone around the implant.'),
          no('The particles are toxic and poison the bone cells directly', 'Polyethylene is not chemically toxic; the problem is the cell response to particles.'),
          no('The particles block blood supply to the bone', 'The mechanism is inflammation, not blocked blood flow.'),
        ],
      },
      {
        evidence: ['Over time the polyethylene also turned **yellowish and brittle** near the surface.'],
        question: 'What made the polyethylene degrade?',
        options: [
          ok('Oxidation of free radicals left by gamma sterilization in air', 'Older liners were sterilized by gamma rays in air, leaving radicals that slowly oxidized and embrittled the polymer.'),
          no('It absorbed body fluids and swelled', 'UHMWPE absorbs very little water.'),
          no('It melted from friction heat', 'Joint temperatures stay far below the melting point.'),
        ],
      },
      {
        evidence: ['The surgeon asks what liner to use for the new implant.'],
        question: 'Which choice best reduces wear debris?',
        options: [
          ok('Highly crosslinked UHMWPE, stabilized with vitamin E', 'Crosslinking greatly cuts wear, and vitamin E mops up radicals to prevent oxidation.'),
          no('Softer, low-density polyethylene', 'A softer polymer would wear much faster.'),
          no('A titanium liner against the titanium stem material', 'Titanium has poor wear resistance as a bearing surface.'),
        ],
      },
      {
        evidence: ['Another option is to change the bearing couple itself.'],
        question: 'Which femoral head material would also cut polyethylene wear?',
        options: [
          ok('A ceramic head (alumina–zirconia composite)', 'Ceramic heads are harder, smoother and more wettable, so they scratch less and wear the liner less.'),
          no('A rougher metal head', 'A rougher counterface wears the polymer faster.'),
          no('A polyethylene head on a polyethylene cup', 'Polymer-on-polymer bearings wear very fast.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: wear debris osteolysis',
      body: ['Twelve years of walking wore the **conventional UHMWPE** liner, made worse by **oxidative embrittlement**. Fine wear particles caused an **inflammatory response** that dissolved bone and loosened the cup.'],
      lessons: [
        'Implant life is often limited by wear debris, not by fracture.',
        'The body reacts to particle size and number, even for "inert" materials.',
        'Crosslinking and antioxidants made modern polyethylene liners last much longer.',
        'Biomaterial choice must consider wear, corrosion and the host response together.',
      ],
    },
    chapters: ['biocompatibility', 'metallic-implants', 'wear-mechanisms'],
    sources: ['Ratner et al., Biomaterials Science (orthopedic applications)', 'Kurtz (ed.), UHMWPE Biomaterials Handbook'],
  },
  {
    id: 'bike-frame',
    title: 'Choosing a bicycle frame material',
    summary: 'Pick the material for a light, stiff racing frame on a realistic budget.',
    kind: 'selection',
    intro: [
      'A small company designs a **road racing bicycle**. The frame tubes are loaded mainly in **bending**. The frame must be **stiff** (for efficient pedaling), **light**, survive years of **fatigue** loading, and sell at a mid-to-high price.',
    ],
    steps: [
      {
        evidence: ['The designer writes down the requirements.'],
        question: 'What is the main objective for the frame tubes?',
        options: [
          ok('Minimize mass for a given bending stiffness', 'Stiffness is the constraint and mass is what we want to minimize.'),
          no('Maximize strength regardless of weight', 'Weight is central for a racing frame.'),
          no('Minimize cost only', 'Cost matters, but the main objective here is lightness at a given stiffness.'),
        ],
      },
      {
        evidence: ['For a light, stiff beam of free size, the performance index is **√E/ρ**.'],
        diagram: 'ashby_modulus_density',
        question: 'On the modulus–density chart, which family scores best on √E/ρ?',
        options: [
          ok('Composites (carbon fiber reinforced polymer)', 'CFRP lies furthest above the slope-2 guideline, so it gives the lightest stiff beam.'),
          no('Elastomers', 'Elastomers are far too flexible.'),
          no('Foams', 'Foams are light but far too flexible to make a frame tube on their own.'),
        ],
      },
      {
        evidence: ['Real tubes are thin-walled, so shape matters too. Candidate materials: **6061 aluminum**, **Ti-3Al-2.5V**, **4130-type steel**, and **carbon fiber/epoxy**.'],
        question: 'Why do metal frames use thin-walled tubes rather than solid bars?',
        options: [
          ok('Putting material far from the bending axis gives much more stiffness per kilogram', 'A tube\'s shape factor raises its bending stiffness compared with a solid bar of the same mass.'),
          no('Tubes are cheaper to weld', 'The reason is mechanical efficiency, not welding.'),
          no('Solid bars rust faster', 'Corrosion has nothing to do with it.'),
        ],
      },
      {
        evidence: ['The company makes 2000 frames per year and wants a light frame at a moderate price, with a simple production route and good fatigue life.'],
        question: 'Which material is the best fit?',
        options: [
          ok('Carbon fiber/epoxy for the premium model, or 6061 aluminum for the price-sensitive model', 'CFRP gives the lightest stiff frame and allows tuning by ply layup; aluminum is a cheap, light alternative that is easy to weld.'),
          no('Ti-3Al-2.5V for every model', 'Titanium frames are excellent but costly and hard to make, so they are niche.'),
          no('Solid tungsten tubes', 'Tungsten is extremely dense, the opposite of what we want.'),
        ],
      },
      {
        evidence: ['The team chooses carbon fiber for the premium model.'],
        question: 'Which risk must the carbon frame design handle?',
        options: [
          ok('Hidden impact damage (delamination) and stress concentrations at joints and holes', 'Composites can be damaged internally with little visible sign; joints need careful design.'),
          no('Rusting in the rain', 'Carbon/epoxy does not rust.'),
          no('Melting in summer heat', 'Epoxy is fine at summer temperatures.'),
        ],
      },
    ],
    conclusion: {
      title: 'Choice: carbon fiber/epoxy (premium) and 6061 aluminum (value)',
      body: ['For a **light, stiff beam**, the index **√E/ρ** favors **CFRP**, with aluminum a cheaper, easily welded runner-up. Shape (thin tubes) and production volume matter as much as the material itself.'],
      lessons: [
        'Translate the design into an objective, constraints and a performance index.',
        'Material property charts and guidelines rank candidates quickly.',
        'Shape factors make tubes far more efficient than solid sections.',
        'Cost, manufacturing and damage tolerance decide among the top candidates.',
      ],
    },
    chapters: ['ashby-charts', 'selection-tradeoffs', 'fiber-composites'],
    sources: ['Ashby, Materials Selection in Mechanical Design (bicycle frame case study)'],
  },
  {
    id: 'cold-tank',
    title: 'The tank that shattered in the cold',
    summary: 'A steel storage tank split open on the coldest night of the year.',
    kind: 'failure',
    intro: [
      'An old welded **carbon steel** storage tank had worked for years. On a night when the temperature dropped to **−25 °C**, it suddenly **split open** with a loud bang while only half full.',
    ],
    steps: [
      {
        evidence: ['The fracture surface is **flat and shiny**, with **chevron marks** pointing back to a small weld defect near the base. There is almost no plastic deformation.'],
        question: 'What kind of fracture is this?',
        options: [
          ok('Brittle fracture', 'Flat, shiny surfaces with chevrons and little deformation are typical of brittle fracture.'),
          no('Ductile overload', 'Ductile fracture shows necking, shear lips and dimples.'),
          no('Creep rupture', 'Creep needs high temperature; this happened in extreme cold.'),
        ],
      },
      {
        evidence: ['Charpy tests on samples of the tank steel give this curve.'],
        diagram: 'charpy_dbtt',
        question: 'Why did the steel break in a brittle way on that night?',
        options: [
          ok('At −25 °C it was below its ductile-to-brittle transition, on the lower shelf', 'BCC steels lose their toughness sharply below the transition temperature.'),
          no('Steel always becomes stronger and tougher in the cold', 'Strength rises in the cold, but toughness of BCC steels drops.'),
          no('The tank was overfilled', 'It was only half full; the low temperature was the key change.'),
        ],
      },
      {
        evidence: ['The chevrons point to a small **lack-of-fusion defect** in a weld near the base.'],
        question: 'What role did the weld defect play?',
        options: [
          ok('It acted as a crack-like flaw: at low toughness, a small flaw was enough to reach K_Ic', 'Fracture needs a flaw and low toughness; together they made fast fracture possible at modest stress.'),
          no('No role: the defect was too small to matter', 'At low toughness even small flaws become critical.'),
          no('It made the weld stronger', 'Defects weaken joints.'),
        ],
      },
      {
        evidence: ['The owner will build a replacement tank for the same climate.'],
        question: 'What should the steel specification require?',
        options: [
          ok('A fine-grained steel with guaranteed Charpy toughness at or below the lowest service temperature', 'Fine grains and controlled chemistry lower the transition temperature; testing at the design minimum guarantees toughness.'),
          no('The highest-strength steel available', 'Strength without toughness does not prevent brittle fracture.'),
          no('Any steel, as long as the welds are painted', 'Paint does not change toughness.'),
        ],
      },
      {
        evidence: ['Other tanks on the site were built by the same welders.'],
        question: 'Which test finds lack-of-fusion defects inside their welds without damaging them?',
        options: [
          ok('Ultrasonic testing', 'Sound waves reflect from planar flaws inside the wall, so buried weld defects can be found and sized.'),
          no('Visual inspection of the weld surface', 'Lack of fusion is usually buried and invisible from outside.'),
          no('A hardness test on the plate', 'Hardness does not reveal internal flaws.'),
        ],
      },
    ],
    conclusion: {
      title: 'Root cause: low-temperature brittle fracture from a weld flaw',
      body: ['The tank steel was **below its DBTT** at −25 °C. A **weld defect** served as the starting flaw, and with low toughness the crack ran unstably through the wall.'],
      lessons: [
        'BCC steels have a ductile-to-brittle transition; FCC metals do not.',
        'Fracture needs a flaw, stress and low toughness together.',
        'Specify Charpy toughness at the lowest service temperature.',
        'Fine grain size lowers the transition temperature.',
      ],
    },
    chapters: ['fracture-toughness', 'mechanical-testing', 'failure-case-studies'],
    sources: ['Callister & Rethwisch, ch. 8 (impact testing and DBTT)', 'Anderson, Fracture Mechanics'],
  },
]
