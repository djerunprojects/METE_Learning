// Library · links between chapters and encyclopedia materials. Defined once here and shown both ways:
// chapters list "Related materials", and each material lists the chapters that link to it.
// Keys are chapter ids (skill node ids or standalone chapter ids); values are material ids.

export const chapterMaterials: Record<string, string[]> = {
  // Foundations and structure
  'classes-of-materials': ['steel-1020', 'alumina', 'hdpe', 'cfrp-ud', 'wood-douglas-fir'],
  'atomic-bonding': ['diamond-cvd', 'cu-c11000', 'alumina', 'ldpe', 'graphite-isostatic'],
  'crystal-structures': ['al-1100', 'steel-1020', 'ti-grade2', 'mg-az31', 'silicon'],
  'defects-dislocations': ['cu-c11000', 'cu-brass', 'silicon', 'zircaloy-4'],
  'microstructure-grains': ['steel-1020', 'hea-cantor', 'ni-cmsx4', 'al-6061'],

  // Thermodynamics and kinetics
  'gibbs-energy': ['diamond-cvd', 'graphite-isostatic', 'steel-4140'],
  'phase-diagrams': ['solder-sac305', 'al-a356', 'cu-brass', 'cast-iron-gray'],
  'fe-c-diagram': ['steel-1020', 'steel-1080', 'cast-iron-white', 'cast-iron-gray', 'cast-iron-ductile'],
  'diffusion': ['steel-1020', 'steel-52100', 'silicon', 'ni-cmsx4'],
  'nucleation-growth': ['al-a356', 'glass-ceramic-zero', 'steel-1080'],
  'ttt-cct': ['steel-1080', 'steel-4140', 'steel-4340', 'cast-iron-adi'],

  // Mechanical properties and characterization
  'stress-strain': ['steel-1020', 'al-6061', 'natural-rubber', 'diamond-cvd'],
  'plasticity-hardness': ['cu-c11000', 'steel-1020', 'al-5052', 'steel-440c'],
  'fracture-toughness': ['steel-a36', 'alumina', 'zirconia', 'glass-soda-lime', 'steel-maraging-300'],
  'fatigue-creep': ['steel-4340', 'al-2024', 'ni-cmsx4', 'ni-718', 'steel-grade-91'],
  'microscopy': ['steel-1020', 'cast-iron-ductile', 'steel-304'],
  'xrd': ['silicon', 'alumina', 'zirconia', 'glass-fused-silica'],
  'mechanical-testing': ['steel-a36', 'al-6061', 'steel-4140'],
  'metallography': ['steel-1020', 'steel-1080', 'cast-iron-gray', 'cu-brass', 'al-a356'],
  'tem': ['al-2024', 'ni-cmsx4', 'silicon', 'steel-maraging-300', 'steel-304'],

  // Physical metallurgy
  'strengthening-mechanisms': ['cu-brass', 'al-5083', 'al-7075', 'steel-dp600', 'hea-cantor'],
  'heat-treatment-steels': ['steel-1040', 'steel-4140', 'steel-4340', 'steel-52100', 'steel-22mnb5', 'cast-iron-adi'],
  'nonferrous-alloys': ['al-6061', 'cu-brass', 'ti-6al-4v', 'mg-az91', 'ni-625', 'zn-zamak3'],
  'precipitation-hardening': ['al-2024', 'al-7075', 'al-6061', 'steel-17-4ph', 'cu-beryllium', 'steel-maraging-300'],
  'steels-cast-irons': ['steel-1020', 'steel-4140', 'steel-d2', 'steel-304', 'steel-2205', 'cast-iron-gray', 'cast-iron-ductile', 'cast-iron-white'],
  'surface-hardening': ['steel-1020', 'steel-4140', 'steel-52100', 'steel-h13'],

  // Extractive metallurgy
  'mineral-processing': ['cu-c11000', 'gold'],
  'pyrometallurgy': ['steel-1020', 'cu-c11000', 'ni-200', 'ti-grade2'],
  'hydro-electrometallurgy': ['cu-c11000', 'al-1100', 'gold', 'silver'],
  'iron-steelmaking': ['steel-a36', 'steel-1020', 'cast-iron-gray', 'steel-weathering'],
  'nonferrous-extraction': ['al-1100', 'cu-c11000', 'ti-grade2', 'mg-az31', 'zn-zamak3'],

  // Processing
  'solidification-casting': ['al-a356', 'al-a380', 'cast-iron-gray', 'mg-az91', 'zn-zamak3', 'ni-cmsx4'],
  'forming': ['steel-1020', 'al-6063', 'al-3003', 'cu-brass', 'steel-dp600'],
  'welding-joining': ['steel-a36', 'al-5083', 'steel-304', 'solder-sac305', 'al-2219'],
  'powder-metallurgy': ['tungsten', 'wc-co', 'molybdenum', 'ndfeb', 'beryllium'],
  'additive-manufacturing': ['ti-6al-4v', 'ni-718', 'steel-17-4ph', 'al-a356', 'nylon-12'],

  // Ceramics
  'ceramic-structures': ['alumina', 'zirconia', 'magnesia', 'barium-titanate', 'silicon-carbide'],
  'sintering': ['alumina', 'silicon-nitride', 'zirconia', 'wc-co', 'aluminum-nitride'],
  'glass-ceramics': ['glass-soda-lime', 'glass-borosilicate', 'glass-fused-silica', 'glass-aluminosilicate', 'glass-ceramic-zero'],
  'refractories': ['magnesia', 'fireclay-brick', 'mullite', 'graphite-isostatic', 'cordierite'],
  'ceramic-mechanical': ['alumina', 'zirconia', 'silicon-nitride', 'silicon-carbide', 'glass-soda-lime', 'glass-fused-silica'],

  // Polymers
  'polymer-structure': ['hdpe', 'ldpe', 'pp', 'uhmwpe', 'polystyrene'],
  'polymer-thermal': ['pmma', 'polycarbonate', 'pet', 'nylon-66', 'epoxy', 'pvc'],
  'viscoelasticity': ['natural-rubber', 'silicone-rubber', 'tpu', 'hdpe'],
  'polymer-processing': ['abs', 'pp', 'pet', 'pom', 'phenolic'],
  'polymerization': ['hdpe', 'pp', 'pet', 'nylon-66', 'pmma', 'epoxy', 'polycarbonate'],

  // Composites
  'matrix-reinforcement': ['gfrp-ud', 'cfrp-ud', 'wc-co', 'concrete', 'fiber-e-glass', 'fiber-carbon'],
  'rule-of-mixtures': ['cfrp-ud', 'gfrp-ud', 'aramid-ud', 'cfrp-quasi'],
  'fiber-composites': ['cfrp-ud', 'cfrp-woven', 'gfrp-ud', 'smc', 'carbon-peek', 'flax-epoxy'],
  'mmc-cmc': ['al-sic-mmc', 'ti-sic-mmc', 'sic-sic', 'oxide-oxide', 'carbon-carbon', 'c-sic'],

  // Corrosion
  'electrochemistry': ['zn-zamak3', 'cu-c11000', 'platinum', 'steel-1020'],
  'forms-of-corrosion': ['steel-304', 'steel-316', 'steel-2205', 'cu-brass', 'al-7075'],
  'high-temp-oxidation': ['ni-625', 'co-haynes-188', 'steel-304', 'ti-al-gamma', 'molybdenum'],
  'protection-coatings': ['steel-weathering', 'zn-zamak3', 'steel-430', 'ti-grade2', 'cu-c70600'],
  'corrosion-kinetics': ['steel-1020', 'steel-304', 'steel-316', 'ti-grade2', 'platinum', 'cu-c11000'],

  // Functional
  'electrical-properties': ['cu-c11000', 'al-1350', 'silver', 'barium-titanate', 'pzt'],
  'semiconductors': ['silicon', 'gallium-arsenide', 'aluminum-nitride'],
  'magnetic-materials': ['steel-electrical', 'permalloy', 'ndfeb', 'ferrite-mnzn'],
  'dielectrics-ferroelectrics': ['barium-titanate', 'pzt', 'alumina', 'pvdf', 'glass-fused-silica'],
  'optical-thermal': ['glass-fused-silica', 'sapphire', 'spinel', 'invar-36', 'diamond-cvd', 'aluminum-nitride'],

  // Biomaterials
  'biocompatibility': ['ti-grade2', 'peek', 'silicone-rubber', 'peg-hydrogel'],
  'metallic-implants': ['ti-6al-4v-eli', 'co-cocrmo', 'steel-316', 'nitinol', 'tantalum-porous'],
  'joint-replacement': ['xl-uhmwpe', 'uhmwpe', 'zta', 'co-cocrmo', 'ti-6al-4v-eli', 'pmma-bone-cement'],
  'cardiovascular-devices': ['nitinol', 'co-l605', 'co-mp35n', 'pt-ir', 'pyrolytic-carbon', 'ptfe', 'pet'],
  'dental-materials': ['dental-amalgam', 'lithium-disilicate', 'zirconia', 'cp-ti-grade4', 'hydroxyapatite'],
  'biomedical-polymers': ['peek', 'carbon-peek', 'silicone-rubber', 'tpu', 'peg-hydrogel', 'pmma-bone-cement'],
  'bioceramics': ['hydroxyapatite', 'tcp', 'bioglass-45s5', 'alumina', 'zirconia'],
  'biodegradable-materials': ['pla', 'plga', 'pcl', 'mg-we43'],
  'tissue-scaffolds': ['pcl', 'plga', 'peg-hydrogel', 'tcp', 'bone-trabecular'],

  // Aerospace
  'lightweight-alloys': ['al-2024', 'al-7050', 'al-2195', 'ti-6al-4v', 'ti-5553', 'mg-we43'],
  'superalloys': ['ni-718', 'ni-waspaloy', 'ni-cmsx4', 'co-haynes-188', 'ti-al-gamma'],
  'thermal-barrier-coatings': ['zirconia', 'ni-cmsx4', 'sic-sic'],
  'aerospace-composites': ['cfrp-quasi', 'cfrp-ud', 'carbon-peek', 'glare', 'honeycomb-sandwich'],
  'thermal-protection': ['carbon-carbon', 'zirconium-diboride', 'phenolic', 'glass-fused-silica'],

  // Energy
  'battery-materials': ['graphite-isostatic', 'pvdf', 'cu-c11000', 'al-1100'],
  'fuel-cells-hydrogen': ['platinum', 'zirconia', 'steel-4340', 'cfrp-ud'],
  'photovoltaics': ['silicon', 'gallium-arsenide', 'silver', 'glass-soda-lime'],
  'nuclear-materials': ['zircaloy-4', 'steel-316', 'graphite-isostatic', 'boron-carbide', 'sic-sic'],

  // Failure analysis
  'fractography': ['steel-4340', 'al-2024', 'steel-a36'],
  'root-cause-analysis': ['steel-4140', 'steel-304', 'al-7075'],
  'failure-case-studies': ['steel-a36', 'al-2024', 'neoprene', 'steel-1020'],

  // Materials selection
  'ashby-charts': ['cfrp-ud', 'wood-douglas-fir', 'al-6061', 'steel-1020', 'eps-foam', 'balsa'],
  'selection-tradeoffs': ['al-6061', 'ti-6al-4v', 'cfrp-quasi', 'steel-dp600', 'mg-az91'],
  'sustainability-recycling': ['al-6063', 'steel-1020', 'pet', 'concrete', 'cement-paste', 'bamboo'],

  // Beyond the tree
  'nano-size-effects': ['gold', 'titania', 'silicon'],
  'carbon-nanomaterials': ['graphite-isostatic', 'diamond-cvd', 'fiber-carbon'],
  'nano-synthesis': ['titania', 'silicon', 'glass-fused-silica'],
  'nanostructured-metals': ['cu-c11000', 'hea-cantor', 'steel-1020'],
  'friction': ['ptfe', 'pom', 'uhmwpe', 'graphite-isostatic'],
  'wear-mechanisms': ['steel-d2', 'cast-iron-white', 'co-stellite-6', 'wc-co', 'uhmwpe'],
  'lubrication-surface-engineering': ['steel-52100', 'ptfe', 'cu-c95400', 'cbn'],
  'calphad': ['ni-cmsx4', 'steel-2205', 'al-7075', 'hea-cantor'],
  'atomistic-simulation': ['silicon', 'hea-cantor', 'cu-c11000'],
  'microstructure-modeling': ['al-a356', 'ni-cmsx4', 'ti-6al-4v'],
  'materials-informatics': ['hea-cantor', 'steel-dp600', 'ni-cmsx4'],

  // Skills added in version 1.7
  'processing-structure-properties': ['steel-1080', 'steel-4140', 'al-6061', 'cu-c11000'],
  'materials-data-units': ['steel-1020', 'al-6061', 'hdpe', 'alumina', 'cfrp-ud'],
  'solid-solutions-mixing': ['cu-brass', 'cu-c11000', 'al-3003', 'ni-cmsx4'],
  'ellingham-diagrams': ['alumina', 'cu-c11000', 'ti-grade2', 'mg-az31'],
  'ternary-phase-diagrams': ['steel-304', 'solder-sac305', 'ni-718', 'hea-cantor', 'fireclay-brick'],
  'recovery-recrystallization': ['cu-c11000', 'al-1100', 'al-3003', 'steel-1020'],
  'martensitic-transformations': ['steel-1080', 'steel-4140', 'nitinol', 'zirconia', 'steel-52100'],
  'spectroscopy': ['steel-304', 'cu-brass', 'al-6061', 'silicon'],
  'thermal-analysis': ['epoxy', 'peek', 'nylon-66', 'polycarbonate', 'hdpe'],
  'nondestructive-testing': ['steel-a36', 'al-2024', 'cfrp-ud', 'ti-6al-4v'],
  'wear-tribology': ['steel-52100', 'wc-co', 'uhmwpe', 'ptfe', 'steel-d2'],
  'process-selection': ['zn-zamak3', 'al-a356', 'abs', 'ti-6al-4v', 'steel-4140'],
}
