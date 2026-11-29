import type { LibraryChapter } from '../types'
import { foundationsChapters, structureChapters } from './structure'
import { kineticsChapters, thermodynamicsChapters } from './thermo-kinetics'
import { characterizationChapters, propertiesChapters } from './properties-characterization'
import { extractiveChapters, physmetChapters } from './physmet-extractive'
import { ceramicsChapters, processingChapters } from './processing-ceramics'
import { compositesChapters, polymersChapters } from './polymers-composites'
import { corrosionChapters, functionalChapters } from './corrosion-functional'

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
]

/** Library chapters by skill node id. */
export const chapters: Record<string, LibraryChapter> = Object.fromEntries(chapterList.map((c) => [c.nodeId, c]))
