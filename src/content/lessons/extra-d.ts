import type { LessonCard } from '../types'

// Extra lesson cards (bringing every lesson to five): Biomaterials, Aerospace, Energy, Failure Analysis, Selection.
// Sources: Ratner et al., Biomaterials Science; Park & Lakes, Biomaterials; Reed, The Superalloys; Campbell, Manufacturing
// Technology for Aerospace Structural Materials; Huggins, Advanced Batteries; Was, Fundamentals of Radiation Materials
// Science; ASM Handbook Vol. 11 (Failure Analysis); Ashby, Materials Selection in Mechanical Design; Ashby, Materials and
// the Environment.

export const extraCardsD: Record<string, LessonCard[]> = {
  biocompatibility: [
    {
      title: 'Testing biocompatibility',
      body: [
        'New medical materials pass a series of tests, chosen by how long and where they contact the body:',
        '- **Cytotoxicity**: do cells in a dish survive contact with the material or its extracts?',
        '- **Sensitization** and **irritation**.',
        '- **Implantation** studies in animals.',
        '- **Hemocompatibility** for blood-contacting devices.',
        'International standards guide which tests are needed.',
      ],
    },
    {
      title: 'Infection and biofilms',
      body: [
        'Bacteria can stick to implants and form **biofilms**, protective slimy layers that resist antibiotics and the immune system. Implant infections often need surgery to fix.',
        'Defenses include sterile surgery, smooth or **antibacterial surfaces** (silver, antibiotic-loaded coatings), and designs with fewer crevices.',
      ],
    },
  ],
  'metallic-implants': [
    {
      title: 'Fatigue of implants',
      body: [
        'Implants are loaded millions of times: a hip sees a few million steps per year. **Fatigue** therefore drives design.',
        '- Notches, scratches and porous coatings lower fatigue strength.',
        '- Shot peening and polishing improve it.',
        '- Body fluids add **corrosion fatigue**.',
        'Broken stems and plates are usually fatigue failures, often starting at stress raisers.',
      ],
    },
    {
      title: 'Shape-memory nitinol',
      body: [
        '**Nitinol** (nickel–titanium) can recover large strains by a reversible **martensitic transformation**:',
        '- **Superelasticity**: stretches up to about 8% and springs back at body temperature.',
        '- **Shape memory**: deforms when cold and returns to its set shape when warmed.',
        'Self-expanding **stents**, guidewires and orthodontic wires rely on these properties.',
      ],
    },
  ],
  bioceramics: [
    {
      title: 'Ceramic coatings on metal implants',
      body: [
        'Metals are tough but do not bond to bone; hydroxyapatite bonds to bone but is weak. Combining them gives the best of both:',
        '- **Plasma-sprayed hydroxyapatite** coatings on titanium stems help bone grow onto the surface.',
        '- Coatings must stick well and not crack or dissolve too quickly.',
      ],
    },
    {
      title: 'Dental ceramics',
      body: [
        'Dentistry uses ceramics for their **appearance**, **wear resistance** and **chemical stability**:',
        '- **Porcelain** and **glass-ceramics** (lithium disilicate) for natural-looking crowns.',
        '- **Zirconia** for strong crowns and bridges.',
        'Computer-aided milling lets crowns be made in one dental visit.',
      ],
    },
  ],
  'biodegradable-materials': [
    {
      title: 'Controlling degradation rate',
      body: [
        'The material should lose strength only as the body takes over the load. Degradation rate depends on:',
        '- **Chemistry**: PGA degrades faster than PLA.',
        '- **Crystallinity**: amorphous regions degrade first.',
        '- **Molecular weight** and part **size**.',
        '- The local **environment** (pH, blood flow).',
        'Copolymers such as PLGA let designers tune the rate between weeks and years.',
      ],
    },
    {
      title: 'Drug delivery',
      body: [
        'Biodegradable polymers can **release drugs** steadily as they break down:',
        '- Microspheres injected under the skin release hormones for months.',
        '- **Drug-eluting stents** release drugs that prevent arteries from narrowing again.',
        'The release profile depends on diffusion through the polymer and on the polymer degrading.',
      ],
    },
  ],
  'tissue-scaffolds': [
    {
      title: 'Cells and signals',
      body: [
        'A scaffold is only one part of tissue engineering. The classic triad is:',
        '- **Scaffold**: structure and support.',
        '- **Cells**: often the patient\'s own stem cells.',
        '- **Signals**: growth factors and mechanical loading that guide the cells.',
        'Scaffold stiffness itself acts as a signal: stem cells on stiff surfaces tend toward bone, on soft ones toward softer tissues.',
      ],
    },
    {
      title: 'Hydrogels and bioprinting',
      body: [
        '**Hydrogels** are water-swollen polymer networks with soft, tissue-like properties. Cells can be mixed into them.',
        '**Bioprinting** deposits cell-laden hydrogels layer by layer to build tissue structures. The challenges are supplying blood vessels and reaching the strength of real tissues.',
      ],
    },
  ],
  'lightweight-alloys': [
    {
      title: 'Aluminum–lithium alloys',
      body: [
        'Each 1% of lithium lowers aluminum\'s density by about 3% and raises its stiffness by about 6%.',
        'Modern **Al–Li alloys** (2050, 2195) are used in fuselages, wings and rocket fuel tanks. Earlier versions had poor toughness and anisotropy; better processing has improved them.',
      ],
    },
    {
      title: 'Damage tolerance in airframes',
      body: [
        'Airframe alloys are chosen for more than strength:',
        '- **Fatigue crack growth resistance** and **fracture toughness**, so cracks are found before they are critical.',
        '- **Corrosion** and **stress corrosion** resistance.',
        'That is why the fuselage (tension, fatigue) uses tougher 2xxx alloys, while the upper wing (compression) uses stronger 7xxx alloys.',
      ],
    },
  ],
  superalloys: [
    {
      title: 'Processing superalloys',
      body: [
        'Superalloys are made by special routes:',
        '- **Vacuum melting** and remelting to keep them very clean.',
        '- **Investment casting** with directional solidification for blades.',
        '- **Powder metallurgy** for turbine disks, giving uniform fine grains.',
        'Disks need fatigue strength and toughness; blades need creep strength, so they use different alloys and processes.',
      ],
    },
    {
      title: 'Cooling and coatings',
      body: [
        'Turbine gas can be hotter than the melting point of the blades themselves. Blades survive because of:',
        '- **Internal cooling channels** and **film cooling** holes that blanket the surface with cooler air.',
        '- **Thermal barrier coatings** that insulate the metal.',
        '- **Oxidation-resistant bond coats**.',
        'Material, cooling and coating are designed together as one system.',
      ],
    },
  ],
  'thermal-barrier-coatings': [
    {
      title: 'Applying TBCs',
      body: [
        'Two main methods deposit the ceramic topcoat:',
        '- **Air plasma spraying**: cheaper; gives a layered structure with cracks and pores that lower conductivity. Used on combustors and vanes.',
        '- **Electron-beam physical vapor deposition**: gives **columnar** grains that flex with the metal, giving longer life on blades.',
      ],
    },
    {
      title: 'Beyond YSZ',
      body: [
        'Yttria-stabilized zirconia becomes unstable above about 1200 °C and is attacked by molten sand and volcanic ash (**CMAS**).',
        'Research targets new topcoats, such as **gadolinium zirconate** and other rare-earth oxides, that resist sintering and react with CMAS to block its penetration.',
      ],
    },
  ],
  'aerospace-composites': [
    {
      title: 'Manufacturing aircraft composites',
      body: [
        'Large aircraft parts are made by:',
        '- **Automated fiber placement** and **tape laying** robots that lay prepreg plies precisely.',
        '- **Autoclave curing** under heat and pressure for low porosity.',
        '- **Out-of-autoclave** methods such as resin infusion to cut cost.',
        'Every part is inspected, usually with ultrasonic scans, for porosity and delaminations.',
      ],
    },
    {
      title: 'Certification by building blocks',
      body: [
        'Composite structures are certified with a **building-block approach**:',
        '- Thousands of small coupon tests.',
        '- Elements and details such as joints.',
        '- Subcomponents and finally full-scale tests.',
        'Allowables include effects of **moisture**, **temperature** and **impact damage**, because these lower composite strength.',
      ],
    },
  ],
  'thermal-protection': [
    {
      title: 'Hot structures',
      body: [
        'Instead of insulating a cold structure, some vehicles use **hot structures** that carry load while very hot:',
        '- **Carbon–carbon** and **ceramic matrix composites** on leading edges and control surfaces.',
        '- **Refractory metals** with oxidation-resistant coatings.',
        'Hypersonic vehicles need materials that survive long exposure above 1600 °C, a major research area.',
      ],
    },
    {
      title: 'Ultra-high-temperature ceramics',
      body: [
        '**Ultra-high-temperature ceramics** such as hafnium and zirconium diborides melt above 3000 °C. They are candidates for sharp leading edges of hypersonic vehicles.',
        'Their weaknesses are **brittleness**, **thermal shock** and **oxidation**; adding silicon carbide improves oxidation resistance.',
      ],
    },
  ],
  'battery-materials': [
    {
      title: 'Cathode families',
      body: [
        '- **Lithium cobalt oxide**: high energy, used in phones; cobalt is costly.',
        '- **NMC** (nickel–manganese–cobalt) oxides: high energy for electric cars; more nickel means more energy but less stability.',
        '- **Lithium iron phosphate**: lower energy but safe, long-lived and cobalt-free.',
        'Cathode choice sets most of a cell\'s energy, cost and safety.',
      ],
    },
    {
      title: 'Safety and recycling',
      body: [
        'If a cell overheats, reactions can feed on themselves: **thermal runaway**. Separators that shut down, stable cathodes and battery management systems reduce the risk.',
        'Recycling recovers lithium, nickel, cobalt and copper by **pyrometallurgy** or **hydrometallurgy**, reducing the need for new mining.',
      ],
    },
  ],
  'fuel-cells-hydrogen': [
    {
      title: 'Electrolysers: making hydrogen',
      body: [
        'Fuel cells run in reverse are **electrolysers**, splitting water into hydrogen and oxygen with electricity.',
        '- **Alkaline** electrolysers use nickel electrodes and are mature and cheap.',
        '- **Proton exchange membrane** electrolysers respond fast but need platinum and iridium.',
        '- **Solid oxide** electrolysers run hot and are the most efficient.',
        'Using renewable electricity gives **green hydrogen**.',
      ],
    },
    {
      title: 'Hydrogen embrittlement',
      body: [
        'Hydrogen atoms dissolve in metals and can sharply reduce **ductility** and **toughness**, especially in high-strength steels.',
        'Pipelines, tanks and valves for hydrogen need materials tested in hydrogen: lower-strength steels, austenitic stainless steels, aluminum alloys, or composite tanks with polymer liners.',
      ],
    },
  ],
  photovoltaics: [
    {
      title: 'Thin films and perovskites',
      body: [
        '**Thin-film** cells use materials that absorb light strongly, so layers can be very thin:',
        '- **Cadmium telluride** and **CIGS** (copper indium gallium selenide) in commercial modules.',
        '- **Perovskites**: cheap to make and highly efficient in the lab, but they degrade with moisture and heat.',
        '**Tandem cells** stack a perovskite on silicon to capture more of the spectrum.',
      ],
    },
    {
      title: 'Module reliability',
      body: [
        'Panels must last 25–30 years outdoors. Common problems:',
        '- **Encapsulant** yellowing and moisture ingress.',
        '- **Cracked cells** from hail or handling.',
        '- Corrosion of contacts and **potential-induced degradation**.',
        'Glass, polymer backsheets and frames are tested with heat, humidity and thermal cycling.',
      ],
    },
  ],
  'nuclear-materials': [
    {
      title: 'Reactor pressure vessel embrittlement',
      body: [
        'Neutron radiation creates tiny clusters (copper-rich precipitates and defect clusters) in pressure vessel steels. These raise the **ductile-to-brittle transition temperature**.',
        '- **Surveillance specimens** inside the vessel are tested regularly.',
        '- Low copper and nickel content reduce the effect.',
        'Embrittlement often limits how long a reactor can operate.',
      ],
    },
    {
      title: 'Fusion and advanced reactors',
      body: [
        'Fusion reactors expose materials to very energetic neutrons and intense heat:',
        '- **Tungsten** faces the plasma because of its high melting point.',
        '- **Reduced-activation** ferritic–martensitic steels keep radioactivity short-lived.',
        '- **Oxide-dispersion-strengthened** steels trap helium and resist swelling.',
        'Advanced fission reactors need materials that resist molten salts, liquid metals or very high temperatures.',
      ],
    },
  ],
  fractography: [
    {
      title: 'Fracture surfaces of non-metals',
      body: [
        '- **Glass and ceramics**: a smooth **mirror** around the origin, then **mist** and **hackle**; the mirror size tells the stress at fracture.',
        '- **Polymers**: crazing, stretched fibrils and fatigue bands.',
        '- **Composites**: fiber pull-out, delamination and matrix cracks.',
        'Each material class leaves its own signs, so fractographers learn several "languages".',
      ],
    },
    {
      title: 'Tools for fractography',
      body: [
        'Investigation moves from big to small:',
        '- **Naked eye** and a **stereo microscope** for overall features and the origin.',
        '- **SEM** for dimples, striations and cleavage.',
        '- **EDS** for deposits and corrosion products.',
        '- **Metallographic sections** through the origin.',
        'Fracture surfaces must be protected: touching, cleaning badly or fitting halves together destroys evidence.',
      ],
    },
  ],
  'root-cause-analysis': [
    {
      title: 'Tools for finding root causes',
      body: [
        'Structured methods keep investigations objective:',
        '- **Five whys**: keep asking why until a fixable cause appears.',
        '- **Fishbone (Ishikawa) diagrams**: sort possible causes into categories such as materials, methods, machines and people.',
        '- **Fault trees**: map combinations of events that lead to failure.',
        'They help teams avoid stopping at the first, obvious answer.',
      ],
    },
    {
      title: 'Testing hypotheses',
      body: [
        'A good investigation tests each possible cause:',
        '- Compare failed parts with **unfailed** ones from the same batch.',
        '- Check **material certificates**, hardness and chemistry against specification.',
        '- Use **stress analysis** to see if loads were higher than expected.',
        '- Sometimes **reproduce** the failure in the lab.',
        'Evidence that rules a cause out is as valuable as evidence that supports one.',
      ],
    },
  ],
  'failure-case-studies': [
    {
      title: 'Corrosion and environment failures',
      body: [
        'Many failures combine stress and environment:',
        '- **Aloha Airlines 243 (1988)**: corrosion and fatigue at fuselage lap joints led to a section of roof tearing off.',
        '- **Silver Bridge (1967)**: stress corrosion and fatigue cracking of an eyebar caused a bridge collapse.',
        'Inspection programs for aging aircraft and bridges changed after these events.',
      ],
    },
    {
      title: 'Lessons that keep repeating',
      body: [
        'Across many failures, the same lessons return:',
        '- Small details (holes, welds, corners) matter as much as overall design.',
        '- Materials behave differently in **cold**, **corrosive** or **cyclic** service than in a simple test.',
        '- **Redundancy** and **inspection** catch problems before disaster.',
        '- Warnings from earlier incidents must be acted on.',
      ],
    },
  ],
  'ashby-charts': [
    {
      title: 'Other useful charts',
      body: [
        'Ashby charts exist for many property pairs:',
        '- **Strength–toughness**: for damage-tolerant design.',
        '- **Modulus–strength**: for springs and hinges.',
        '- **Conductivity–diffusivity**: for heat management.',
        '- **Cost-based** charts: for cheap structures.',
        'Each chart reveals which material families excel at a particular combination.',
      ],
      diagram: 'ashby_strength_density',
    },
    {
      title: 'Shape and the index',
      body: [
        'Material indices assume a given shape. Changing the **cross-section** (I-beams, tubes, sandwich panels) adds efficiency on top of the material choice.',
        'A well-chosen material in a poor shape can lose to a weaker material shaped well, so designers consider both together.',
      ],
      diagram: 'ashby_modulus_density',
    },
  ],
  'selection-tradeoffs': [
    {
      title: 'Ranking with weights',
      body: [
        'When many properties matter, designers use a **weighted property method**:',
        '- Each property is scaled (for example 0–1).',
        '- It is multiplied by a weight for its importance.',
        '- The scores are added and materials are ranked.',
        'The results depend on the weights, so it is worth checking whether the winner changes when the weights change.',
      ],
    },
    {
      title: 'Substitution and risk',
      body: [
        'Changing a material in an existing product brings risks:',
        '- New **failure modes** (galvanic corrosion, creep of plastics).',
        '- Changes to **manufacturing** and joining.',
        '- **Supply** reliability and certification costs.',
        'Successful substitutions, such as aluminum replacing steel in car bodies, change the design and processes too, not just the material.',
      ],
    },
  ],
  'sustainability-recycling': [
    {
      title: 'Design for recycling',
      body: [
        'Products can be designed to make recycling easier:',
        '- Use **fewer types** of materials, and mark plastic types.',
        '- Avoid permanent joins between incompatible materials.',
        '- Make parts easy to **disassemble**.',
        'Mixed scrap is often **downcycled** into lower-value uses because impurities build up.',
      ],
    },
    {
      title: 'Use phase vs production',
      body: [
        'Which life phase matters most depends on the product:',
        '- For **cars and aircraft**, fuel used in service often dominates, so **lightweighting** pays back extra production energy.',
        '- For **buildings** and **packaging**, material production can dominate.',
        'A full **life cycle assessment** finds where changes will help most.',
      ],
    },
  ],
}
