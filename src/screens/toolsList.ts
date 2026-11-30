import type { ToolId } from '../game/progress'
import type { LibraryView } from './LibraryScreen'

/** The interactive tools, shown on the Tools page and found by search. */
export const TOOLS: { id: ToolId; title: string; description: string; keywords: string; icon: string; view: LibraryView; chapter: string }[] = [
  {
    id: 'compare',
    title: 'Compare materials',
    description: 'Put two or three materials side by side: density, stiffness, strength, toughness, temperatures, ratings and uses.',
    keywords: 'side by side properties versus',
    icon: 'scale',
    view: { kind: 'compare', ids: [] },
    chapter: 'selection-tradeoffs',
  },
  {
    id: 'chart',
    title: 'Material selection chart',
    description: 'An Ashby-style chart of all materials: stiffness, strength or toughness against density, with performance index lines.',
    keywords: 'ashby property chart performance index lightweight modulus density',
    icon: 'chart',
    view: { kind: 'chart' },
    chapter: 'selection-tradeoffs',
  },
  {
    id: 'phase',
    title: 'Phase diagram explorer',
    description: 'Move a point on the Cu–Ni, Pb–Sn and Fe–Fe₃C diagrams to see the phases, their compositions (tie line) and amounts (lever rule).',
    keywords: 'binary isomorphous eutectic eutectoid lever rule tie line iron carbon cementite',
    icon: 'phase',
    view: { kind: 'phase' },
    chapter: 'phase-diagrams',
  },
  {
    id: 'ttt',
    title: 'TTT and CCT explorer',
    description: 'Cool a eutectoid steel along different paths and see which microstructure forms: pearlite, bainite or martensite.',
    keywords: 'isothermal transformation continuous cooling quench martensite bainite pearlite heat treatment',
    icon: 'clock',
    view: { kind: 'ttt' },
    chapter: 'ttt-cct',
  },
]
