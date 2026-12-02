import { branches, nodes } from '../tree'
import type { ExtraTopic, LibraryChapter } from '../types'
import { foundationsChapters, structureChapters } from './structure'
import { kineticsChapters, thermodynamicsChapters } from './thermo-kinetics'
import { characterizationChapters, propertiesChapters } from './properties-characterization'
import { extractiveChapters, physmetChapters } from './physmet-extractive'
import { ceramicsChapters, processingChapters } from './processing-ceramics'
import { compositesChapters, polymersChapters } from './polymers-composites'
import { corrosionChapters, functionalChapters } from './corrosion-functional'
import { aeroChapters, bioChapters } from './bio-aero'
import { energyChapters, failureChapters, selectionChapters } from './energy-failure-selection'
import { computational, nanomaterials, tribology } from './extra'
import { newSkillChapters } from './new-skills'
import { bioPlusChapters } from './bio-plus'
import { plusSkillChaptersA } from './plus-skills-a'
import { plusSkillChaptersB } from './plus-skills-b'

/** Every Library chapter. Add new chapter files here. */
export const chapterList: LibraryChapter[] = [
  ...foundationsChapters,
  ...structureChapters,
  ...thermodynamicsChapters,
  ...kineticsChapters,
  ...propertiesChapters,
  ...characterizationChapters,
  ...physmetChapters,
  ...extractiveChapters,
  ...processingChapters,
  ...ceramicsChapters,
  ...polymersChapters,
  ...compositesChapters,
  ...corrosionChapters,
  ...functionalChapters,
  ...bioChapters,
  ...aeroChapters,
  ...energyChapters,
  ...failureChapters,
  ...selectionChapters,
  ...newSkillChapters,
  ...bioPlusChapters,
  ...plusSkillChaptersA,
  ...plusSkillChaptersB,
]

/** Library topics that are not branches of the skill tree. Add new topics here. */
export const extraTopics: ExtraTopic[] = [nanomaterials, tribology, computational]

/** A chapter as the Library shows it, whether or not it belongs to a skill. */
export interface LibraryEntry {
  /** Chapter id: the skill node id, or the standalone chapter id. */
  id: string
  title: string
  summary: string
  topicId: string
  /** The skill this chapter belongs to, if any. */
  nodeId?: string
  body: Omit<LibraryChapter, 'nodeId'>
}

export interface LibraryTopic {
  id: string
  name: string
  description: string
  group: string
  entries: LibraryEntry[]
}

const GROUP_NAMES = { root: 'Foundations', core: 'Core', discipline: 'Disciplines', application: 'Applications' } as const
export const EXTRA_GROUP = 'Beyond the tree'

const byNode = new Map(chapterList.map((c) => [c.nodeId, c]))

/** Every Library topic in display order: tree branches first, then extra topics. */
export const libraryTopics: LibraryTopic[] = [
  ...branches.map((b) => ({
    id: b.id,
    name: b.name,
    description: b.description,
    group: GROUP_NAMES[b.layer],
    entries: nodes
      .filter((n) => n.branch === b.id && byNode.has(n.id))
      .map((n) => ({ id: n.id, title: n.title, summary: n.summary, topicId: b.id, nodeId: n.id, body: byNode.get(n.id)! })),
  })),
  ...extraTopics.map((t) => ({
    id: t.id,
    name: t.name,
    description: t.description,
    group: EXTRA_GROUP,
    entries: t.chapters.map(({ id, title, summary, ...body }) => ({ id, title, summary, topicId: t.id, body })),
  })),
]

/** Every chapter in display order, and by id. */
export const libraryEntries: LibraryEntry[] = libraryTopics.flatMap((t) => t.entries)
export const entryById = new Map(libraryEntries.map((e) => [e.id, e]))
export const topicById = new Map(libraryTopics.map((t) => [t.id, t]))
