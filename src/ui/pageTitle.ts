// Browser tab titles for every screen ("Diffusion practice · METE Learning"), so tabs, history and bookmarks can be
// told apart and screen readers announce the new page.

import { useEffect } from 'react'
import { branches, nodes } from '../content'
import { courseById } from '../content/courses'
import type { Route } from '../game/route'
import { TOOLS } from '../screens/toolsList'

export const APP_NAME = 'METE Learning'

export function setPageTitle(title: string | null) {
  document.title = title ? `${title.replace(/\*\*/g, '')} · ${APP_NAME}` : APP_NAME
}

const nodeTitle = (id: string) => nodes.find((n) => n.id === id)?.title
const courseLabel = (id: string) => {
  const c = courseById.get(id)
  return c ? `${c.code} ${c.name}` : undefined
}

/**
 * The title for a route. `null` = just the app name (Home). `undefined` = the page sets its own title once its
 * content has loaded (Library chapters, materials and case studies, whose names live in the lazy Library data).
 */
export function routeTitle(route: Route): string | null | undefined {
  switch (route.page) {
    case 'home':
      return null
    case 'tree':
      return 'Skill tree'
    case 'courses':
      return 'Course paths'
    case 'course':
      return courseLabel(route.id) ?? 'Page not found'
    case 'sheet':
      return courseById.has(route.courseId) ? `${courseById.get(route.courseId)!.code} cheat sheet` : 'Page not found'
    case 'exam':
      return courseById.has(route.courseId) ? `${courseById.get(route.courseId)!.code} exam practice` : 'Page not found'
    case 'mock':
      return courseById.has(route.courseId) ? `${courseById.get(route.courseId)!.code} mock exam` : 'Page not found'
    case 'skills':
      return 'My skills'
    case 'settings':
      return 'Settings'
    case 'learn':
      return nodeTitle(route.nodeId) ? `${nodeTitle(route.nodeId)} lesson` : 'Page not found'
    case 'practice':
      return nodeTitle(route.nodeId) ? `${nodeTitle(route.nodeId)} practice` : 'Page not found'
    case 'review':
      return 'Review mistakes'
    case 'results':
      return 'Results'
    case 'notfound':
      return 'Page not found'
    case 'library': {
      const v = route.view
      switch (v.kind) {
        case 'topics':
          return 'Library'
        case 'topic':
          return branches.find((b) => b.id === v.topicId)?.name ?? 'Library'
        case 'materials':
          return 'Materials encyclopedia'
        case 'gallery':
          return 'Micrograph gallery'
        case 'glossary':
          return 'Glossary'
        case 'papers':
          return 'Landmark papers'
        case 'cases':
          return 'Case studies'
        case 'tools':
          return 'Tools'
        case 'chapter':
        case 'material':
        case 'case':
          return undefined
        default:
          return TOOLS.find((t) => t.view.kind === v.kind)?.title ?? 'Tools'
      }
    }
  }
}

/** For pages whose title is only known once their (lazy) content has loaded. */
export function usePageTitle(title: string | undefined) {
  useEffect(() => {
    if (title) setPageTitle(title)
  }, [title])
}

/** Moves keyboard and screen-reader focus to the page heading (after the page has rendered). */
export function focusPageHeading(tries = 30) {
  const h1 = document.querySelector<HTMLElement>('#root main h1, #root h1')
  if (!h1) {
    if (tries > 0) window.requestAnimationFrame(() => focusPageHeading(tries - 1))
    return
  }
  if (!h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1')
  h1.focus({ preventScroll: true })
}
