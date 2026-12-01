import { describe, expect, it } from 'vitest'
import { isQuiz, parseHash, tabOf, toHash } from './route'
import type { Route } from './route'

describe('routes', () => {
  const valid = [
    '#/home',
    '#/tree',
    '#/skills',
    '#/settings',
    '#/review',
    '#/results',
    '#/learn/fe-c-diagram',
    '#/learn/fe-c-diagram?practice',
    '#/practice/diffusion',
    '#/courses',
    '#/courses/mete303',
    '#/courses/mete303/sheet',
    '#/exam/mete303',
    '#/mock/mete303',
    '#/library',
    '#/library/topic/structure',
    '#/library/chapter/fe-c-diagram',
    '#/library/materials',
    '#/library/material/ti-6al-4v',
    '#/library/material/ti-6al-4v?from=metallic-implants',
    '#/library/glossary',
    '#/cases',
    '#/cases/pump-shaft',
    '#/library/papers',
    '#/tools',
    '#/tools/compare',
    '#/tools/compare?m=steel-1020,al-6061',
    '#/tools/chart',
    '#/tools/phase',
    '#/tools/phase/fe-c',
    '#/tools/ttt',
    '#/tools/stress-strain',
    '#/tools/unit-cell',
    '#/tools/diffusion',
    '#/tools/composite',
    '#/tools/ellingham',
    '#/tools/jominy',
    '#/tools/xrd',
    '#/tools/fatigue-crack',
  ]

  it('round-trips every route', () => {
    for (const h of valid) expect(toHash(parseHash(h))).toBe(h)
  })

  it('opens Home for an empty address', () => {
    expect(parseHash('')).toEqual({ page: 'home' })
    expect(parseHash('#')).toEqual({ page: 'home' })
    expect(parseHash('#/')).toEqual({ page: 'home' })
  })

  it('marks unknown or malformed addresses as not found', () => {
    for (const h of ['#/nope', '#/library/chapter', '#/library/chapter/Bad Id', '#/tools/phase/xx', '#/practice', '#/home/extra'])
      expect(parseHash(h).page).toBe('notfound')
  })

  it('maps old case study addresses to the Case studies tab', () => {
    expect(toHash(parseHash('#/library/cases'))).toBe('#/cases')
    expect(toHash(parseHash('#/library/cases/pump-shaft'))).toBe('#/cases/pump-shaft')
    expect(parseHash('#/cases/a/b').page).toBe('notfound')
  })

  it('cleans compare ids and limits them to three', () => {
    const r = parseHash('#/tools/compare?m=a,b,BAD,c,d') as Extract<Route, { page: 'library' }>
    expect(r.view).toEqual({ kind: 'compare', ids: ['a', 'b', 'c'] })
  })

  it('knows tabs and quiz pages', () => {
    expect(tabOf(parseHash('#/tools/chart'))).toBe('tools')
    expect(tabOf(parseHash('#/cases/pump-shaft'))).toBe('cases')
    expect(tabOf(parseHash('#/library/chapter/fe-c-diagram'))).toBe('library')
    expect(tabOf(parseHash('#/practice/diffusion'))).toBeNull()
    expect(tabOf(parseHash('#/courses'))).toBe('tree')
    expect(tabOf(parseHash('#/courses/mete303'))).toBe('tree')
    expect(tabOf(parseHash('#/exam/mete303'))).toBeNull()
    expect(parseHash('#/courses/a/b').page).toBe('notfound')
    expect(tabOf(parseHash('#/courses/mete303/sheet'))).toBe('tree')
    expect(isQuiz(parseHash('#/review'))).toBe(true)
    expect(isQuiz(parseHash('#/learn/diffusion'))).toBe(false)
  })
})
