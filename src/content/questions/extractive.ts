import type { Question } from '../types'

// Disciplines · Extractive Metallurgy.
// Sources: Gilchrist, Extraction Metallurgy; Wills & Finch, Wills' Mineral Processing Technology;
// Gaskell, Introduction to the Thermodynamics of Materials (Ellingham diagrams); Callister & Rethwisch (ch. 11).

const mineral: Question[] = [
  {
    id: 'mp-001',
    nodeId: 'mineral-processing',
    type: 'multiple_choice',
    prompt: 'What is the main goal of mineral processing (beneficiation)?',
    options: [
      'Separate valuable minerals from waste rock',
      'Turn the ore directly into pure metal in one step',
      'Mix the ore with fluxes so it melts at a lower temperature',
      'Dissolve all the rock so only the metal ions remain',
    ],
    answer: 0,
    explanation:
      'Ores often contain only a few percent of valuable mineral. Concentrating it first means far less material has to be smelted or leached.',
  },
  {
    id: 'mp-002',
    nodeId: 'mineral-processing',
    type: 'multiple_choice',
    prompt: 'What does comminution mean?',
    options: [
      'Crushing and grinding ore to free the mineral grains',
      'Mixing ground ore with water to make a slurry',
      'Heating ore in air to drive off sulfur and water',
      'Dissolving the valuable minerals in acid or cyanide solution',
    ],
    answer: 0,
    explanation:
      'Valuable minerals are locked inside rock. Breaking the ore down until the grains are freed ("liberated") is required before they can be separated.',
  },
  {
    id: 'mp-003',
    nodeId: 'mineral-processing',
    type: 'true_false',
    prompt: 'Grinding is usually the most energy-intensive step in a mineral processing plant.',
    answer: true,
    explanation:
      'Breaking rock into fine particles takes a lot of energy, and very little of it goes into creating new surface. Comminution can use around half of a mine site’s electricity.',
  },
  {
    id: 'mp-004',
    nodeId: 'mineral-processing',
    type: 'multiple_choice',
    prompt: 'Froth flotation separates minerals based on differences in:',
    options: [
      'Surface chemistry: whether a particle repels water',
      'Magnetic properties of the different minerals',
      'Density, so heavy minerals sink and light ones float',
      'Particle size, so only the finest grains reach the froth',
    ],
    answer: 0,
    explanation:
      'Air bubbles carry water-repellent (hydrophobic) particles up into a froth that is skimmed off, while wetted particles stay in the slurry.',
  },
  {
    id: 'mp-005',
    nodeId: 'mineral-processing',
    type: 'multiple_choice',
    prompt: 'In froth flotation, what do collectors do?',
    options: [
      'Adsorb on the target mineral and make it water-repellent',
      'Make every particle sink so the water stays clear',
      'Dissolve the gangue minerals so only the ore remains',
      'Collect the froth mechanically from the top of the flotation cell',
    ],
    answer: 0,
    explanation:
      'Collectors (e.g. xanthates for sulfide minerals) coat the valuable mineral selectively. Frothers stabilize the bubbles, and depressants keep unwanted minerals wetted.',
  },
  {
    id: 'mp-006',
    nodeId: 'mineral-processing',
    type: 'matching',
    prompt: 'Match each separation method to the property it uses.',
    pairs: [
      { left: 'Froth flotation', right: 'Surface wettability' },
      { left: 'Magnetic separation', right: 'Magnetic susceptibility' },
      { left: 'Gravity separation (jigs, spirals)', right: 'Density' },
      { left: 'Electrostatic separation', right: 'Electrical conductivity' },
    ],
    explanation:
      'Every separation method exploits a property that differs between the valuable mineral and the gangue.',
  },
  {
    id: 'mp-007',
    nodeId: 'mineral-processing',
    type: 'trend',
    prompt: 'An ore is ground in a mill before separation.',
    change: 'the ore is ground finer',
    target: 'the degree of liberation of the valuable mineral',
    answer: 'increases',
    explanation:
      'Smaller particles are more likely to be either pure mineral or pure gangue, rather than locked together. That improves separation, up to the point where very fine particles become hard to recover.',
  },
  {
    id: 'mp-008',
    nodeId: 'mineral-processing',
    type: 'trend',
    prompt: 'The same ore is ground in a mill.',
    change: 'the target particle size is made finer',
    target: 'the energy consumed per tonne of ore',
    answer: 'increases',
    explanation:
      'Grinding energy rises steeply as particle size falls. Plants grind only as fine as needed for adequate liberation.',
  },
  {
    id: 'mp-009',
    nodeId: 'mineral-processing',
    type: 'multiple_choice',
    prompt: 'What is gangue?',
    options: [
      'The worthless minerals in an ore',
      'The valuable mineral',
      'The final refined metal',
      'The slag that floats on top of molten metal',
    ],
    answer: 0,
    explanation:
      'Gangue is the rock and minerals that surround the valuable mineral, often silicates such as quartz. It ends up in the tailings.',
  },
  {
    id: 'mp-010',
    nodeId: 'mineral-processing',
    type: 'cause_effect',
    prompt: 'Select every correct statement.',
    scenario: 'A magnetite iron ore is crushed, ground and concentrated before pelletizing.',
    options: [
      'Magnetic separation works well because magnetite is strongly magnetic',
      'Concentrating reduces the mass that must be shipped and smelted',
      'Flotation can never be used for any iron ore',
      'Concentration raises the iron grade of the furnace feed',
    ],
    answers: [0, 1, 3],
    explanation:
      'Magnetite (Fe₃O₄) is ferrimagnetic, so low-intensity magnetic separators work well. Higher-grade feed means less slag and energy per tonne of iron. Flotation is in fact also used for some iron ores, often to remove silica.',
  },
]

const pyro: Question[] = [
  {
    id: 'py-001',
    nodeId: 'pyrometallurgy',
    type: 'multiple_choice',
    prompt: 'On an Ellingham diagram, what does it mean when an oxide’s line lies lower?',
    formula: 'gibbs-free-energy',
    options: [
      'The oxide is more stable (more negative ΔG° of formation)',
      'The oxide is less stable',
      'The metal melts at a lower temperature',
      'The oxide is a gas',
    ],
    answer: 0,
    explanation:
      'The Ellingham diagram plots ΔG° for forming oxides (per mole of O₂) against temperature. Lower lines, such as those for Al₂O₃ and CaO, belong to oxides that are harder to reduce.',
  },
  {
    id: 'py-002',
    nodeId: 'pyrometallurgy',
    type: 'multiple_choice',
    prompt: 'At a given temperature, metal A can reduce the oxide of metal B when:',
    options: [
      'A’s oxide line lies below B’s on the Ellingham diagram',
      'A’s oxide line lies above B’s on the Ellingham diagram',
      'Metal A has a higher melting point than metal B',
      'Metal A is denser, so it sinks through B’s oxide',
    ],
    answer: 0,
    explanation:
      'The overall reaction’s ΔG° is the difference between the two lines. If A’s oxide is more stable, A takes the oxygen. This is how aluminum reduces Cr₂O₃ in the aluminothermic (thermite) process.',
  },
  {
    id: 'py-003',
    nodeId: 'pyrometallurgy',
    type: 'trend',
    prompt: 'Most metal oxide lines on an Ellingham diagram slope upward, because oxygen gas is consumed (ΔS° < 0).',
    formula: 'gibbs-free-energy',
    change: 'the temperature increases',
    target: 'the stability of a typical metal oxide',
    answer: 'decreases',
    explanation:
      'With ΔS° < 0, the −TΔS° term is positive and grows with T, so ΔG° becomes less negative. That is why oxides are easier to reduce at high temperature.',
  },
  {
    id: 'py-004',
    nodeId: 'pyrometallurgy',
    type: 'multiple_choice',
    prompt: 'Why can carbon reduce many metal oxides at high temperature?',
    options: [
      'The 2C → 2CO line slopes down, crossing below many oxide lines when hot',
      'Carbon behaves like a metal at high temperature and dissolves the oxide',
      'Carbon\'s oxide lines slope upward, like those of the metal oxides',
      'Carbon forms carbides with every metal, which then decompose',
    ],
    answer: 0,
    explanation:
      'Forming CO doubles the number of gas molecules (ΔS° > 0), so ΔG° becomes more negative with temperature. Above the crossover temperature, carbon can reduce the metal oxide; for iron oxide this happens in the blast furnace.',
  },
  {
    id: 'py-005',
    nodeId: 'pyrometallurgy',
    type: 'multiple_choice',
    prompt: 'What does roasting a sulfide concentrate such as ZnS do?',
    options: [
      'Converts the sulfide to an oxide in air, releasing SO₂',
      'Melts the concentrate into pure zinc metal',
      'Dissolves the zinc sulfide in hot water',
      'Adds extra sulfur so the ore melts more easily',
    ],
    answer: 0,
    explanation:
      'Oxides are easier to reduce with carbon or to leach than sulfides. The SO₂ is captured and turned into sulfuric acid.',
  },
  {
    id: 'py-006',
    nodeId: 'pyrometallurgy',
    type: 'multiple_choice',
    prompt: 'What is the role of a flux in smelting?',
    options: [
      'Combines with gangue to form a low-melting slag',
      'Reduces the metal oxide to metal',
      'Lowers the boiling point of the molten metal',
      'Provides most of the heat by burning in the furnace',
    ],
    answer: 0,
    explanation:
      'Silica-rich gangue melts at very high temperatures on its own. Adding a flux such as limestone (CaO) forms a fluid slag that separates easily from the metal.',
  },
  {
    id: 'py-007',
    nodeId: 'pyrometallurgy',
    type: 'true_false',
    prompt: 'In a smelting furnace, the molten slag floats on top of the molten metal because it is less dense.',
    answer: true,
    explanation:
      'Oxide slags have densities around 3 g/cm³, compared with about 7 g/cm³ for molten iron. The slag also protects the metal from the atmosphere and absorbs impurities.',
  },
  {
    id: 'py-008',
    nodeId: 'pyrometallurgy',
    type: 'multiple_choice',
    prompt: 'In copper smelting, what is the "matte"?',
    options: [
      'A molten mix of copper and iron sulfides',
      'The layer of pure copper at the bottom of the furnace',
      'The solid waste rock left after the copper is removed',
      'A copper oxide powder skimmed off the top of the melt',
    ],
    answer: 0,
    explanation:
      'Smelting removes much of the iron into the slag and leaves a Cu–Fe–S matte. Blowing air through it in a converter oxidizes the remaining iron and sulfur, giving blister copper (about 98–99% Cu).',
  },
  {
    id: 'py-009',
    nodeId: 'pyrometallurgy',
    type: 'multiple_choice',
    prompt: 'Why do copper smelters often produce sulfuric acid as a by-product?',
    options: [
      'SO₂ from the sulfide ore is captured and turned into acid',
      'Sulfuric acid is burned as fuel to heat the smelter',
      'The copper ore already contains sulfuric acid, which is recovered',
      'Acid is sprayed into the furnace to keep the refractories cool',
    ],
    answer: 0,
    explanation:
      'Capturing SO₂ prevents acid rain and turns a pollutant into a saleable product. Much of the acid is used again in hydrometallurgy.',
  },
  {
    id: 'py-010',
    nodeId: 'pyrometallurgy',
    type: 'trend',
    prompt: 'Iron oxide is reduced by a CO–CO₂ gas mixture.',
    change: 'the CO/CO₂ ratio of the gas increases',
    target: 'the reducing power of the gas',
    answer: 'increases',
    explanation:
      'CO removes oxygen from the oxide and becomes CO₂. A gas richer in CO (lower oxygen potential) can reduce more stable oxides, all the way down to metallic iron.',
  },
]

const hydro: Question[] = [
  {
    id: 'hy-001',
    nodeId: 'hydro-electrometallurgy',
    type: 'multiple_choice',
    prompt: 'What is leaching?',
    options: [
      'Dissolving the valuable metal into a water solution',
      'Melting the ore so the metal separates from slag',
      'Crushing the ore into a fine powder',
      'Burning off sulfur by heating the ore in air',
    ],
    answer: 0,
    explanation:
      'Examples include sulfuric acid for copper oxide ores and cyanide solutions for gold. The metal is then recovered from the solution.',
  },
  {
    id: 'hy-002',
    nodeId: 'hydro-electrometallurgy',
    type: 'true_false',
    prompt: 'Hydrometallurgy can treat low-grade ores economically, for example by heap leaching.',
    answer: true,
    explanation:
      'In heap leaching, crushed ore is piled on a lined pad and sprayed with solution for weeks or months. There is no grinding or smelting, so even ores with well under 1% metal can be worthwhile.',
  },
  {
    id: 'hy-003',
    nodeId: 'hydro-electrometallurgy',
    type: 'multiple_choice',
    prompt: 'What is solvent extraction used for in hydrometallurgy?',
    options: [
      'Moving metal ions into an organic liquid to purify and concentrate them',
      'Dissolving the crushed ore directly in an organic solvent',
      'Melting the metal under a layer of organic liquid to protect it',
      'Washing the ground ore with solvent to remove clay before leaching',
    ],
    answer: 0,
    explanation:
      'Leach solutions are dilute and impure. An organic extractant picks up mainly the target metal, and a strong acid then strips it into a concentrated, clean solution ready for electrowinning.',
  },
  {
    id: 'hy-004',
    nodeId: 'hydro-electrometallurgy',
    type: 'multiple_choice',
    prompt: 'What is electrowinning?',
    options: [
      'Plating metal from solution onto a cathode, using an inert anode',
      'Dissolving an impure anode and plating it onto a pure cathode sheet',
      'Melting metal with an electric arc and casting it',
      'Removing oxygen from an oxide by heating it with carbon',
    ],
    answer: 0,
    explanation:
      'The metal comes from the solution and the anode does not dissolve (oxygen evolves there instead). Electrorefining, in contrast, dissolves an impure metal anode.',
  },
  {
    id: 'hy-005',
    nodeId: 'hydro-electrometallurgy',
    type: 'multiple_choice',
    prompt: 'How does electrorefining of copper work?',
    options: [
      'Impure anodes dissolve, pure copper plates out, precious metals form slime',
      'Copper ore is dissolved and plated directly onto the cathode in a single combined step',
      'Copper is boiled off and condensed as pure metal on cold plates',
      'Copper is reduced with carbon in an electric furnace, then cast',
    ],
    answer: 0,
    explanation:
      'More noble impurities such as gold and silver do not dissolve and collect as slime, a valuable by-product. Less noble ones stay in solution. The cathodes reach about 99.99% Cu.',
  },
  {
    id: 'hy-006',
    nodeId: 'hydro-electrometallurgy',
    type: 'trend',
    prompt: 'Copper is electrowon for a fixed time.',
    formula: 'faraday',
    change: 'the current I increases',
    target: 'the mass of copper deposited',
    answer: 'increases',
    explanation:
      'The deposited mass is proportional to the charge passed (I × t). Doubling the current doubles the deposit, assuming the current efficiency stays the same.',
  },
  {
    id: 'hy-007',
    nodeId: 'hydro-electrometallurgy',
    type: 'trend',
    prompt: 'Compare two metals with the same molar mass, deposited with the same current and time.',
    formula: 'faraday',
    change: 'each metal ion needs more electrons to be reduced (higher n)',
    target: 'the mass deposited',
    answer: 'decreases',
    explanation:
      'More electrons per atom means fewer atoms are deposited for the same charge, since n is in the denominator.',
  },
  {
    id: 'hy-008',
    nodeId: 'hydro-electrometallurgy',
    type: 'multiple_choice',
    prompt: 'Why is aluminum made by electrolysis of alumina dissolved in molten cryolite (Hall–Héroult process) rather than by carbon reduction?',
    options: [
      'Al₂O₃ is too stable for practical carbon reduction',
      'Aluminum is too noble to be reduced by any chemical means',
      'Carbon would react with aluminum to form a gold-colored alloy',
      'Alumina is already a liquid, so it can only be separated by electricity',
    ],
    answer: 0,
    explanation:
      'The Al₂O₃ line sits near the bottom of the Ellingham diagram. Pure alumina melts above 2000 °C, but dissolved in molten cryolite it can be electrolyzed at around 960 °C.',
  },
  {
    id: 'hy-009',
    nodeId: 'hydro-electrometallurgy',
    type: 'true_false',
    prompt: 'A current efficiency below 100% means some of the current drives side reactions, such as hydrogen evolution, instead of depositing metal.',
    answer: true,
    explanation:
      'Faraday’s law gives the theoretical deposit. Side reactions waste electrical energy, so plants work hard to keep current efficiency above about 90%.',
  },
  {
    id: 'hy-010',
    nodeId: 'hydro-electrometallurgy',
    type: 'matching',
    prompt: 'Match each process to its typical use.',
    pairs: [
      { left: 'Heap leaching', right: 'Low-grade copper oxide ores' },
      { left: 'Cyanidation', right: 'Gold extraction' },
      { left: 'Hall–Héroult cell', right: 'Aluminum production' },
      { left: 'Electrorefining', right: 'High-purity copper cathodes' },
    ],
    explanation:
      'Hydrometallurgy suits low-grade and complex ores, while electrometallurgy produces reactive metals (Al) and high-purity products (Cu).',
  },
]

const ironSteel: Question[] = [
  {
    id: 'is-001',
    nodeId: 'iron-steelmaking',
    type: 'multiple_choice',
    prompt: 'In a blast furnace, what mainly reduces the iron oxide?',
    options: ['Carbon monoxide made from coke', 'Hydrogen released from moist air', 'Limestone that decomposes into lime', 'Oxygen blown in through the tuyeres'],
    answer: 0,
    explanation:
      'Hot air burns coke at the bottom to form CO, which rises and reduces the descending iron oxide (Fe₂O₃ → Fe₃O₄ → FeO → Fe). Coke also provides heat and supports the burden.',
  },
  {
    id: 'is-002',
    nodeId: 'iron-steelmaking',
    type: 'multiple_choice',
    prompt: 'What is the role of limestone charged into a blast furnace?',
    options: [
      'It is a flux: it forms slag with the gangue',
      'It is the main fuel that heats the furnace from inside',
      'It reduces the iron oxide to metallic iron',
      'It adds carbon to the iron as it melts',
    ],
    answer: 0,
    explanation:
      'Limestone breaks down to CaO, which combines with SiO₂ and Al₂O₃ to form a fluid slag. The slag also picks up sulfur from the iron.',
  },
  {
    id: 'is-003',
    nodeId: 'iron-steelmaking',
    type: 'multiple_choice',
    prompt: 'About how much carbon does pig iron from the blast furnace contain?',
    options: ['About 4 wt%', 'About 0.1 wt%', 'About 0.8 wt%', 'About 10 wt%'],
    answer: 0,
    explanation:
      'Iron absorbs carbon as it trickles through the hot coke. With about 4% C plus Si, Mn, S and P, pig iron is brittle and must be refined into steel.',
  },
  {
    id: 'is-004',
    nodeId: 'iron-steelmaking',
    type: 'multiple_choice',
    prompt: 'How does a BOF turn pig iron into steel?',
    options: [
      'Blown oxygen oxidizes excess C, Si, Mn and P',
      'Coke is added to raise the carbon content',
      'An electric current separates iron from carbon',
      'Scrap is dissolved in acid and recast as steel',
    ],
    answer: 0,
    explanation:
      'The oxidation reactions release so much heat that no external fuel is needed, and some scrap is added to control the temperature. Oxides join the slag and CO leaves as gas.',
  },
  {
    id: 'is-005',
    nodeId: 'iron-steelmaking',
    type: 'multiple_choice',
    prompt: 'What is the main raw material for EAF steelmaking?',
    options: ['Steel scrap, often with DRI', 'Iron ore and coke', 'Bauxite and cryolite', 'Pig iron from the blast furnace only'],
    answer: 0,
    explanation:
      'Electric arc furnaces recycle scrap. DRI, made by reducing iron ore pellets with gas, is added to dilute impurities from the scrap.',
  },
  {
    id: 'is-006',
    nodeId: 'iron-steelmaking',
    type: 'true_false',
    prompt: 'Making steel from scrap in an EAF emits much less CO₂ per tonne than the blast furnace–BOF route.',
    answer: true,
    explanation:
      'Scrap is already iron, so no oxide has to be reduced with carbon. The EAF route typically emits a fraction of the CO₂, especially with low-carbon electricity.',
  },
  {
    id: 'is-007',
    nodeId: 'iron-steelmaking',
    type: 'multiple_choice',
    prompt: 'Why is steel deoxidized ("killed") with aluminum or silicon before casting?',
    options: [
      'To remove dissolved oxygen that would form gas pores and oxides',
      'To add oxygen, which strengthens the steel as it solidifies',
      'To raise the carbon content to the level the grade requires',
      'To make the steel non-magnetic before it is rolled',
    ],
    answer: 0,
    explanation:
      'Al and Si form stable oxides that float into the slag. A fully killed steel solidifies quietly without gas evolution.',
  },
  {
    id: 'is-008',
    nodeId: 'iron-steelmaking',
    type: 'multiple_choice',
    prompt: 'What does continuous casting do?',
    options: [
      'Solidifies liquid steel continuously into slabs or billets',
      'Melts scrap continuously in an electric furnace',
      'Reduces iron ore continuously in a shaft furnace',
      'Rolls cast slabs continuously into thin foil',
    ],
    answer: 0,
    explanation:
      'Steel flows into a water-cooled copper mold, and a solid shell is withdrawn continuously. It replaced ingot casting because it gives higher yield, better quality and lower energy use.',
  },
  {
    id: 'is-009',
    nodeId: 'iron-steelmaking',
    type: 'multiple_choice',
    prompt: 'Why are sulfur and phosphorus kept low in most steels?',
    options: [
      'S causes hot shortness; P causes cold brittleness',
      'They make steel too soft for structural use',
      'They raise the melting point so the steel is hard to cast',
      'They make steel non-magnetic, which limits its uses',
    ],
    answer: 0,
    explanation:
      'Sulfur forms low-melting FeS at grain boundaries (controlled by adding Mn to form MnS). Phosphorus segregates and embrittles ferrite, especially at low temperature.',
  },
  {
    id: 'is-010',
    nodeId: 'iron-steelmaking',
    type: 'cause_effect',
    prompt: 'Select every correct statement.',
    scenario: 'A steelmaker needs a very clean steel with low hydrogen and few inclusions for heavy forgings.',
    options: [
      'Vacuum degassing removes dissolved hydrogen and nitrogen',
      'Hydrogen in steel can cause internal cracks (flakes) and embrittlement',
      'Adding wet scrap at the end will help',
      'Argon stirring in the ladle helps inclusions float out into the slag',
    ],
    answers: [0, 1, 3],
    explanation:
      'Secondary metallurgy in the ladle refines the steel after the furnace: vacuum removes gases, and gentle stirring lets oxide inclusions rise. Moisture is a source of hydrogen, so wet charge materials are avoided.',
  },
]

export const extractiveQuestions: Question[] = [...mineral, ...pyro, ...hydro, ...ironSteel]
