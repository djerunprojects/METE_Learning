import type { SkillLesson } from '../types'
import { foundationsLessons } from './foundations'
import { structureLessons } from './structure'
import { thermodynamicsLessons } from './thermodynamics'
import { kineticsLessons } from './kinetics'
import { propertiesLessons } from './properties'
import { characterizationLessons } from './characterization'
import { physmetLessons } from './physmet'
import { extractiveLessons } from './extractive'
import { processingLessons } from './processing'
import { ceramicsLessons } from './ceramics'
import { polymersLessons } from './polymers'
import { compositesLessons } from './composites'
import { corrosionLessons } from './corrosion'
import { functionalLessons } from './functional'
import { bioLessons } from './bio'
import { aeroLessons } from './aero'
import { energyLessons } from './energy'
import { failureLessons } from './failure'
import { selectionLessons } from './selection'
import { newSkillLessons } from './new-skills'
import { bioPlusLessons } from './bio-plus'
import { plusSkillLessonsA } from './plus-skills-a'
import { plusSkillLessonsB } from './plus-skills-b'
import { extraCardsA } from './extra-a'
import { extraCardsB } from './extra-b'
import { extraCardsC } from './extra-c'
import { extraCardsD } from './extra-d'

const base: SkillLesson[] = [
  ...foundationsLessons,
  ...structureLessons,
  ...thermodynamicsLessons,
  ...kineticsLessons,
  ...propertiesLessons,
  ...characterizationLessons,
  ...physmetLessons,
  ...extractiveLessons,
  ...processingLessons,
  ...ceramicsLessons,
  ...polymersLessons,
  ...compositesLessons,
  ...corrosionLessons,
  ...functionalLessons,
  ...bioLessons,
  ...aeroLessons,
  ...energyLessons,
  ...failureLessons,
  ...selectionLessons,
  ...newSkillLessons,
  ...bioPlusLessons,
  ...plusSkillLessonsA,
  ...plusSkillLessonsB,
]

/** Extra cards that bring older lessons up to five cards, appended after each lesson's own cards. */
const extraCards = { ...extraCardsA, ...extraCardsB, ...extraCardsC, ...extraCardsD }
for (const id of Object.keys(extraCards)) if (!base.some((l) => l.nodeId === id)) throw new Error(`Extra cards for unknown lesson ${id}`)

const all: SkillLesson[] = base.map((l) => (extraCards[l.nodeId] ? { ...l, cards: [...l.cards, ...extraCards[l.nodeId]] } : l))

/** Lessons by skill node id. Add new lesson files above. */
export const lessons: Record<string, SkillLesson> = Object.fromEntries(all.map((l) => [l.nodeId, l]))
export const lessonList = all
