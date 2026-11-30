import type { CaseStudy } from '../types'
import { casesA } from './cases-a'
import { casesB } from './cases-b'
import { casesC } from './cases-c'

/** All case studies, in display order. */
export const caseStudies: CaseStudy[] = [...casesA, ...casesB, ...casesC]
