import type { CaseStudy } from '../types'
import { casesA } from './cases-a'
import { casesB } from './cases-b'

/** All case studies, in display order. */
export const caseStudies: CaseStudy[] = [...casesA, ...casesB]
