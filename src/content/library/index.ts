import type { LibraryChapter } from '../types'
import { foundationsChapters, structureChapters } from './structure'
import { kineticsChapters, thermodynamicsChapters } from './thermo-kinetics'
import { characterizationChapters, propertiesChapters } from './properties-characterization'

/** Every Library chapter. Add new chapter files here. */
export const chapterList: LibraryChapter[] = [
  ...foundationsChapters,
  ...structureChapters,
  ...thermodynamicsChapters,
  ...kineticsChapters,
  ...propertiesChapters,
  ...characterizationChapters,
]

/** Library chapters by skill node id. */
export const chapters: Record<string, LibraryChapter> = Object.fromEntries(chapterList.map((c) => [c.nodeId, c]))
