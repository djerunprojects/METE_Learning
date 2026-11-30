import type { Question } from '../types'
import { forNode } from './build'

// Pick-the-region questions for the second set of diagrams (Ellingham, Pourbaix, CCT, creep curve,
// Goodman, Ashby strength–density, Al–Cu). Sources: Gaskell, Introduction to the Thermodynamics of Materials;
// Jones, Principles and Prevention of Corrosion; Callister & Rethwisch, ch. 8–11; Dieter, Mechanical Metallurgy;
// Ashby, Materials Selection in Mechanical Design; Porter & Easterling, ch. 5.

const pyro = forNode('pyrometallurgy')
const echem = forNode('electrochemistry')
const prot = forNode('protection-coatings')
const ttt = forNode('ttt-cct')
const heat = forNode('heat-treatment-steels')
const fc = forNode('fatigue-creep')
const sup = forNode('superalloys')
const mtest = forNode('mechanical-testing')
const rca = forNode('root-cause-analysis')
const ash = forNode('ashby-charts')
const trade = forNode('selection-tradeoffs')
const ppt = forNode('precipitation-hardening')
const pd = forNode('phase-diagrams')

export const diagramPlus: Question[] = [
  // Ellingham
  pyro.pr('dg-ell-01', 'Which region holds the oxides that are easiest to reduce back to metal?', 'ellingham', 'noble',
    'Lines near the top (least negative ΔG°) belong to the least stable oxides, such as Cu₂O, which are easily reduced.'),
  pyro.pr('dg-ell-02', 'Which region holds oxides that carbon cannot reduce at practical furnace temperatures?', 'ellingham', 'stable',
    'Oxides at the bottom (most negative ΔG°), such as Al₂O₃ and CaO, lie below the C → CO line until extreme temperatures, so they need electrolysis or metallothermic reduction.'),
  pyro.pr('dg-ell-03', 'Where does carbon start to be able to reduce FeO?', 'ellingham', 'crossing',
    'Above the temperature where the falling C → CO line crosses below the Fe → FeO line, forming CO is more favorable than forming FeO, so carbon reduces the oxide.'),
  pyro.pr('dg-ell-04', 'Iron oxide is reduced in a blast furnace with carbon and CO. In which region does its line lie?', 'ellingham', 'middle',
    'FeO lies in the middle band: stable enough to need a reducing agent, but reducible by carbon or CO at blast furnace temperatures.'),

  // Pourbaix
  echem.pr('dg-pou-01', 'In which region is iron immune to corrosion?', 'pourbaix_fe', 'immunity',
    'At very negative potentials, metallic iron is the stable species, so it cannot corrode. Cathodic protection pushes steel into this region.'),
  echem.pr('dg-pou-02', 'Iron in neutral or mildly acidic water corrodes by forming soluble ions. Which region is this?', 'pourbaix_fe', 'corrosion_fe2',
    'In the Fe²⁺ field, iron dissolves as soluble ferrous ions, so it corrodes actively.'),
  echem.pr('dg-pou-03', 'At high pH and moderate potentials, iron forms a protective oxide. Which region is this?', 'pourbaix_fe', 'passivation',
    'Solid oxides are stable here, and they can form a passive film. This is why steel in alkaline concrete stays protected.'),
  prot.pr('dg-pou-04', 'Cathodic protection lowers a steel structure\'s potential. Into which region does it aim to move the steel?', 'pourbaix_fe', 'immunity',
    'Making the steel more negative moves it down into the immunity field, where iron metal is stable and does not dissolve.'),

  // CCT
  ttt.pr('dg-cct-01', 'A steel is cooled slowly, like the "slow" curve. Which region does that curve pass through below 727 °C?', 'cct_eutectoid', 'pearlite',
    'Slow cooling crosses the pearlite start and finish curves, so austenite transforms to pearlite.'),
  ttt.pr('dg-cct-02', 'Fast cooling misses the pearlite nose. Which region does the austenite finally reach?', 'cct_eutectoid', 'martensite',
    'Cooling faster than the critical rate avoids pearlite, so the austenite stays untransformed until it passes Mₛ and forms martensite.'),
  ttt.pr('dg-cct-03', 'Where is austenite stable and not about to transform?', 'cct_eutectoid', 'stable_austenite',
    'Above the eutectoid temperature (727 °C), austenite is the equilibrium phase.'),
  heat.pr('dg-cct-04', 'During a quench, before reaching Mₛ, in which region is the steel?', 'cct_eutectoid', 'austenite',
    'Between 727 °C and Mₛ, quickly cooled austenite is still untransformed; it is metastable until martensite starts to form.'),

  // Creep curve
  fc.pr('dg-crp-01', 'Which stage of creep is used to design for long life?', 'creep_curve', 'secondary',
    'The secondary (steady-state) stage has the minimum, constant creep rate and lasts longest, so design rules use this rate.'),
  fc.pr('dg-crp-02', 'In which stage does the creep rate speed up because of necking and internal voids?', 'creep_curve', 'tertiary',
    'In tertiary creep, voids and cracks grow and the section necks, so the rate accelerates until rupture.'),
  fc.pr('dg-crp-03', 'In which stage does the creep rate fall as the material work hardens?', 'creep_curve', 'primary',
    'In primary creep, strain hardening outpaces recovery, so the rate decreases with time.'),
  sup.pr('dg-crp-04', 'Superalloy turbine blades are designed so that this point is never reached during their service life. Which is it?', 'creep_curve', 'rupture',
    'Blades are retired on a safe fraction of their predicted creep-rupture life, often estimated with the Larson–Miller parameter.'),

  // Goodman
  fc.pr('dg-gdm-01', 'A part\'s mean and alternating stresses plot here. Which region predicts that it will survive indefinitely?', 'goodman', 'safe',
    'Points below the Goodman line combine mean and alternating stress safely, so infinite life is predicted.'),
  mtest.pr('dg-gdm-02', 'Which point does a standard fully reversed fatigue test (zero mean stress) measure?', 'goodman', 'fatigue_limit',
    'Fully reversed tests have zero mean stress, so they give the fatigue limit on the vertical axis.'),
  mtest.pr('dg-gdm-03', 'Which point is set by a simple tensile test?', 'goodman', 'uts',
    'With no alternating stress, failure happens at the tensile strength, where the Goodman line meets the mean-stress axis.'),
  rca.pr('dg-gdm-04', 'A bolt was tightened so hard that its mean stress became very high. Its cyclic load did not change. Where is it now likely to plot?', 'goodman', 'failure',
    'Raising the mean stress moves the point to the right; with the same alternating stress it can cross the Goodman line into the failure region.'),

  // Ashby strength–density
  ash.pr('dg-asd-01', 'Which family offers the highest strength for its low density, making it ideal for light, strong parts?', 'ashby_strength_density', 'composites',
    'Composites such as CFRP lie furthest above lines of constant σ/ρ, so they give the most strength per unit weight among structural materials.'),
  ash.pr('dg-asd-02', 'Which family has the lowest strength and density, used for cushioning and insulation?', 'ashby_strength_density', 'foams',
    'Foams are mostly gas, so both density and strength are very low.'),
  ash.pr('dg-asd-03', 'Which family has very high strength in compression but is brittle in tension?', 'ashby_strength_density', 'ceramics',
    'Technical ceramics have very high compressive strengths; their tensile strength is far lower because flaws control it.'),
  trade.pr('dg-asd-04', 'Which family spans the widest range of strength and is the usual first choice for tough structural parts?', 'ashby_strength_density', 'metals',
    'Metals cover a huge range of strengths through alloying and processing, and they are tough, which makes them the default structural choice.'),

  // Al–Cu
  ppt.pr('dg-alc-01', 'An Al–4 wt% Cu alloy is solution treated at about 520 °C. In which region is it held?', 'al_cu', 'alpha',
    'At about 520 °C the 4% Cu alloy lies in the single-phase α field, so all the copper dissolves.'),
  ppt.pr('dg-alc-02', 'After quenching, the alloy is aged at about 190 °C. In which equilibrium field does that temperature lie?', 'al_cu', 'alpha_theta',
    'At aging temperatures the alloy is inside the α + θ field, so the supersaturated solution decomposes into fine precipitates.'),
  ppt.pr('dg-alc-03', 'Cooling slowly from the α field, the 4% Cu alloy crosses the solvus. Which region is it in then?', 'al_cu', 'alpha_theta',
    'Crossing the solvus means copper solubility falls, so the alloy enters α + θ. Quenching from α traps the copper in supersaturated solution.'),
  pd.pr('dg-alc-04', 'Heating an Al–4% Cu alloy too far, above the solidus, puts it in which region?', 'al_cu', 'alpha_l',
    'Above the solidus the alloy starts to melt (α + L). Solution treatment must stay below this temperature to avoid melting at grain boundaries.'),
]
