// Hash routes: every screen has its own address (works on GitHub Pages without server rules).
// parseHash and toHash are inverses for every valid route.

import type { LibraryView } from '../screens/LibraryScreen'

export type Route =
  | { page: 'home' }
  | { page: 'tree' }
  | { page: 'skills' }
  | { page: 'settings' }
  | { page: 'library'; view: LibraryView }
  /** Reading a skill's lesson cards; `practice`: continue into the questions afterwards. */
  | { page: 'learn'; nodeId: string; practice: boolean }
  | { page: 'practice'; nodeId: string }
  | { page: 'review' }
  /** Course paths (inside the Skill tree tab) and one course. */
  | { page: 'courses' }
  | { page: 'course'; id: string }
  /** A printable summary of a course. */
  | { page: 'sheet'; courseId: string }
  /** Exam practice: a mixed quiz from a course's skills. */
  | { page: 'exam'; courseId: string }
  /** Mock exam for a course (setup, exam, results). Leaving asks first only while the exam runs. */
  | { page: 'mock'; courseId: string }
  | { page: 'results' }
  | { page: 'notfound'; path: string }

const ID = /^[a-z0-9-]{1,80}$/
const PHASE_IDS = ['cu-ni', 'pb-sn', 'fe-c']

/** The main tab a route belongs to (for the tab bar and "Back to …" labels). */
export type TabId = 'home' | 'tree' | 'skills' | 'library' | 'tools' | 'cases' | 'settings'

const TOOL_VIEWS = new Set(['tools', 'compare', 'chart', 'phase', 'ttt', 'stress', 'cell', 'diffusion', 'composite', 'ellingham', 'jominy', 'xrd', 'fatigue', 'bone'])
const CASE_VIEWS = new Set(['cases', 'case'])

export function tabOf(r: Route): TabId | null {
  if (r.page === 'library') return TOOL_VIEWS.has(r.view.kind) ? 'tools' : CASE_VIEWS.has(r.view.kind) ? 'cases' : 'library'
  if (r.page === 'courses' || r.page === 'course' || r.page === 'sheet') return 'tree'
  if (r.page === 'home' || r.page === 'tree' || r.page === 'skills' || r.page === 'settings') return r.page
  return null
}

/** Screens with questions: leaving them asks first. */
export const isQuiz = (r: Route) => r.page === 'practice' || r.page === 'review' || r.page === 'exam'

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, '')
  const [pathPart, query = ''] = raw.split('?')
  const path = pathPart.replace(/^\/+|\/+$/g, '')
  const params = new URLSearchParams(query)
  const parts = path ? path.split('/').map((p) => decodeURIComponent(p)) : []
  const notFound: Route = { page: 'notfound', path: `/${path}` }
  const [a, b, c] = parts
  const id = (v: string | undefined) => (v && ID.test(v) ? v : null)

  if (parts.length === 0) return { page: 'home' }
  if (parts.length === 1 && (a === 'home' || a === 'tree' || a === 'skills' || a === 'settings' || a === 'review' || a === 'results'))
    return { page: a }
  if (a === 'learn' && parts.length === 2 && id(b)) return { page: 'learn', nodeId: b, practice: params.has('practice') }
  if (a === 'practice' && parts.length === 2 && id(b)) return { page: 'practice', nodeId: b }
  if (a === 'courses' && parts.length === 1) return { page: 'courses' }
  if (a === 'courses' && parts.length === 2 && id(b)) return { page: 'course', id: b }
  if (a === 'courses' && parts.length === 3 && id(b) && c === 'sheet') return { page: 'sheet', courseId: b }
  if (a === 'exam' && parts.length === 2 && id(b)) return { page: 'exam', courseId: b }
  if (a === 'mock' && parts.length === 2 && id(b)) return { page: 'mock', courseId: b }

  const lib = (view: LibraryView): Route => ({ page: 'library', view })
  if (a === 'library') {
    if (parts.length === 1) return lib({ kind: 'topics' })
    if (parts.length === 2) {
      if (b === 'materials') return lib({ kind: 'materials' })
      if (b === 'glossary') return lib({ kind: 'glossary' })
      if (b === 'gallery') return lib({ kind: 'gallery' })
      // Old addresses (before Case studies got its own tab); toHash gives the new ones.
      if (b === 'cases') return lib({ kind: 'cases' })
      if (b === 'papers') return lib({ kind: 'papers' })
    }
    if (parts.length === 3 && id(c)) {
      if (b === 'topic') return lib({ kind: 'topic', topicId: c })
      if (b === 'chapter') return lib({ kind: 'chapter', id: c })
      if (b === 'cases') return lib({ kind: 'case', id: c })
      if (b === 'material') {
        const from = id(params.get('from') ?? undefined)
        return lib(from ? { kind: 'material', id: c, from } : { kind: 'material', id: c })
      }
    }
    return notFound
  }
  if (a === 'cases') {
    if (parts.length === 1) return lib({ kind: 'cases' })
    if (parts.length === 2 && id(b)) return lib({ kind: 'case', id: b })
    return notFound
  }
  if (a === 'tools') {
    if (parts.length === 1) return lib({ kind: 'tools' })
    if (parts.length === 2 && b === 'compare') {
      const ids = (params.get('m') ?? '').split(',').filter((x) => ID.test(x)).slice(0, 3)
      return lib({ kind: 'compare', ids })
    }
    if (parts.length === 2 && b === 'chart') return lib({ kind: 'chart' })
    if (parts.length === 2 && b === 'ttt') return lib({ kind: 'ttt' })
    if (parts.length === 2 && b === 'stress-strain') return lib({ kind: 'stress' })
    if (parts.length === 2 && b === 'unit-cell') return lib({ kind: 'cell' })
    if (parts.length === 2 && b === 'diffusion') return lib({ kind: 'diffusion' })
    if (parts.length === 2 && b === 'composite') return lib({ kind: 'composite' })
    if (parts.length === 2 && b === 'ellingham') return lib({ kind: 'ellingham' })
    if (parts.length === 2 && b === 'jominy') return lib({ kind: 'jominy' })
    if (parts.length === 2 && b === 'xrd') return lib({ kind: 'xrd' })
    if (parts.length === 2 && b === 'fatigue-crack') return lib({ kind: 'fatigue' })
    if (parts.length === 2 && b === 'bone-implant') return lib({ kind: 'bone' })
    if (b === 'phase' && parts.length === 2) return lib({ kind: 'phase' })
    if (b === 'phase' && parts.length === 3 && c && PHASE_IDS.includes(c)) return lib({ kind: 'phase', diagram: c })
    return notFound
  }
  return notFound
}

export function libraryHash(v: LibraryView): string {
  switch (v.kind) {
    case 'topics':
      return '#/library'
    case 'topic':
      return `#/library/topic/${v.topicId}`
    case 'chapter':
      return `#/library/chapter/${v.id}`
    case 'materials':
      return '#/library/materials'
    case 'material':
      return `#/library/material/${v.id}${v.from ? `?from=${v.from}` : ''}`
    case 'glossary':
      return '#/library/glossary'
    case 'gallery':
      return '#/library/gallery'
    case 'cases':
      return '#/cases'
    case 'case':
      return `#/cases/${v.id}`
    case 'papers':
      return '#/library/papers'
    case 'tools':
      return '#/tools'
    case 'compare':
      return `#/tools/compare${v.ids.length ? `?m=${v.ids.join(',')}` : ''}`
    case 'chart':
      return '#/tools/chart'
    case 'phase':
      return v.diagram ? `#/tools/phase/${v.diagram}` : '#/tools/phase'
    case 'ttt':
      return '#/tools/ttt'
    case 'stress':
      return '#/tools/stress-strain'
    case 'cell':
      return '#/tools/unit-cell'
    case 'diffusion':
      return '#/tools/diffusion'
    case 'composite':
      return '#/tools/composite'
    case 'ellingham':
      return '#/tools/ellingham'
    case 'jominy':
      return '#/tools/jominy'
    case 'xrd':
      return '#/tools/xrd'
    case 'fatigue':
      return '#/tools/fatigue-crack'
    case 'bone':
      return '#/tools/bone-implant'
  }
}

export function toHash(r: Route): string {
  switch (r.page) {
    case 'library':
      return libraryHash(r.view)
    case 'learn':
      return `#/learn/${r.nodeId}${r.practice ? '?practice' : ''}`
    case 'practice':
      return `#/practice/${r.nodeId}`
    case 'course':
      return `#/courses/${r.id}`
    case 'sheet':
      return `#/courses/${r.courseId}/sheet`
    case 'exam':
      return `#/exam/${r.courseId}`
    case 'mock':
      return `#/mock/${r.courseId}`
    case 'notfound':
      return `#${r.path}`
    default:
      return `#/${r.page}`
  }
}
