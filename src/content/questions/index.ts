import type { Question } from '../types'
import { classesOfMaterialsQuestions } from './foundations'
import { structureQuestions } from './structure'
import { thermodynamicsQuestions } from './thermodynamics'
import { kineticsQuestions } from './kinetics'
import { propertiesQuestions } from './properties'
import { characterizationQuestions } from './characterization'
import { physmetQuestions } from './physmet'
import { extractiveQuestions } from './extractive'
import { processingQuestions } from './processing'
import { ceramicsQuestions } from './ceramics'
import { polymersQuestions } from './polymers'
import { compositesQuestions } from './composites'
import { corrosionQuestions } from './corrosion'
import { functionalQuestions } from './functional'
import { bioQuestions } from './bio'
import { aeroQuestions } from './aero'
import { energyQuestions } from './energy'
import { failureQuestions } from './failure'
import { selectionQuestions } from './selection'
import { corePlusA } from './core-plus-a'
import { corePlusB } from './core-plus-b'
import { discPlusA } from './disc-plus-a'
import { discPlusB } from './disc-plus-b'
import { discPlusC } from './disc-plus-c'
import { discPlusD } from './disc-plus-d'
import { appPlusA } from './app-plus-a'
import { appPlusB } from './app-plus-b'
import { diagramPlus } from './diagram-plus'
import { newTypeQuestions } from './new-types'
import { deepStructure } from './deep-structure'
import { deepThermoKinetics } from './deep-thermo-kinetics'
import { deepMechanical } from './deep-mechanical'
import { deepMetallurgy } from './deep-metallurgy'
import { curveQuestions } from './curves'
import { microQuestions } from './micro'
import { deepProcessingCeramics } from './deep-processing-ceramics'
import { deepPolymersComposites } from './deep-polymers-composites'
import { deepCorrosionFunctional } from './deep-corrosion-functional'
import { deepBio } from './deep-bio'
import { deepAero } from './deep-aero'
import { deepEnergyFailureSelection } from './deep-energy-failure-selection'
import { newSkillsA } from './new-skills-a'
import { newSkillsB } from './new-skills-b'
import { newSkillsC } from './new-skills-c'
import { bioPlusA } from './bio-plus-a'
import { bioPlusB } from './bio-plus-b'
import { plusSkillsA } from './plus-skills-a'
import { plusSkillsB } from './plus-skills-b'
import { plusSkillsC } from './plus-skills-c'
import { plusSkillsD } from './plus-skills-d'

/** Every question in the app. Add new question files here. */
export const questions: Question[] = [
  ...classesOfMaterialsQuestions,
  ...structureQuestions,
  ...thermodynamicsQuestions,
  ...kineticsQuestions,
  ...propertiesQuestions,
  ...characterizationQuestions,
  ...physmetQuestions,
  ...extractiveQuestions,
  ...processingQuestions,
  ...ceramicsQuestions,
  ...polymersQuestions,
  ...compositesQuestions,
  ...corrosionQuestions,
  ...functionalQuestions,
  ...bioQuestions,
  ...aeroQuestions,
  ...energyQuestions,
  ...failureQuestions,
  ...selectionQuestions,
  ...corePlusA,
  ...corePlusB,
  ...discPlusA,
  ...discPlusB,
  ...discPlusC,
  ...discPlusD,
  ...appPlusA,
  ...appPlusB,
  ...diagramPlus,
  ...newTypeQuestions,
  ...deepStructure,
  ...deepThermoKinetics,
  ...deepMechanical,
  ...deepMetallurgy,
  ...curveQuestions,
  ...microQuestions,
  ...deepProcessingCeramics,
  ...deepPolymersComposites,
  ...deepCorrosionFunctional,
  ...deepBio,
  ...deepAero,
  ...deepEnergyFailureSelection,
  ...newSkillsA,
  ...newSkillsB,
  ...newSkillsC,
  ...bioPlusA,
  ...bioPlusB,
  ...plusSkillsA,
  ...plusSkillsB,
  ...plusSkillsC,
  ...plusSkillsD,
]
