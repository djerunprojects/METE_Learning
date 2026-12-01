import { branches, nodes } from '../content'
import { levelInfo } from './levels'
import { TOOL_IDS } from './progress'
import type { Progress } from './progress'

// Achievements are worked out from saved progress, so earlier work counts as soon as they appear.
// Only `badgesSeen` (already announced) is stored.

export type BadgeGroup = 'learning' | 'practice' | 'streaks' | 'library' | 'tools'
export type Tier = 'bronze' | 'silver' | 'gold' | null

export interface Achievement {
  /** Unique id, e.g. "skills-learned-2". */
  id: string
  group: BadgeGroup
  title: string
  /** How to earn it. */
  how: string
  icon: string
  tier: Tier
  /** Current value and target, for a progress bar. */
  value: number
  target: number
  earned: boolean
}

export const GROUPS: { id: BadgeGroup; title: string; icon: string }[] = [
  { id: 'learning', title: 'Learning', icon: 'tree' },
  { id: 'practice', title: 'Practice', icon: 'play' },
  { id: 'streaks', title: 'Streaks', icon: 'flame' },
  { id: 'library', title: 'Library', icon: 'book' },
  { id: 'tools', title: 'Tools', icon: 'tool' },
]

const TIERS: Tier[] = ['bronze', 'silver', 'gold']

interface Def {
  id: string
  group: BadgeGroup
  icon: string
  /** One title per tier (or one for a single badge). */
  titles: string[]
  targets: number[]
  how: (target: number) => string
  value: (p: Progress) => number
}

const layerOf = new Map(branches.map((b) => [b.id, b.layer]))
const rank = (p: Progress, id: string) => p.ranks[id] ?? 0

function layerDone(p: Progress, layer: string): number {
  const inLayer = nodes.filter((n) => layerOf.get(n.branch) === layer)
  return inLayer.every((n) => rank(p, n.id) >= 1) ? 1 : 0
}

const LAYER_NAMES: Record<string, string> = {
  root: 'Foundations',
  core: 'Core',
  discipline: 'Disciplines',
  application: 'Applications',
}

const DEFS: Def[] = [
  // Learning
  {
    id: 'first-skill',
    group: 'learning',
    icon: 'sparkles',
    titles: ['First steps'],
    targets: [1],
    how: () => 'Learn your first skill.',
    value: (p) => nodes.filter((n) => rank(p, n.id) >= 1).length,
  },
  {
    id: 'skills-learned',
    group: 'learning',
    icon: 'tree',
    titles: ['Apprentice', 'Journeyman', 'Expert'],
    targets: [5, 20, 50],
    how: (t) => `Learn ${t} skills.`,
    value: (p) => nodes.filter((n) => rank(p, n.id) >= 1).length,
  },
  {
    id: 'skills-mastered',
    group: 'learning',
    icon: 'star',
    titles: ['First mastery', 'Specialist', 'Grand master'],
    targets: [1, 10, 30],
    how: (t) => `Master ${t} skill${t === 1 ? '' : 's'}.`,
    value: (p) => nodes.filter((n) => rank(p, n.id) >= 2).length,
  },
  {
    id: 'branch-mastered',
    group: 'learning',
    icon: 'award',
    titles: ['Branch master'],
    targets: [1],
    how: () => 'Master every skill in one branch.',
    value: (p) =>
      branches.filter((b) => {
        const ns = nodes.filter((n) => n.branch === b.id)
        return ns.length > 0 && ns.every((n) => rank(p, n.id) >= 2)
      }).length,
  },
  ...Object.entries(LAYER_NAMES).map(
    ([layer, name]): Def => ({
      id: `layer-${layer}`,
      group: 'learning',
      icon: 'layers',
      titles: [`${name} complete`],
      targets: [1],
      how: () => `Learn every skill in the ${name} layer.`,
      value: (p) => layerDone(p, layer),
    }),
  ),
  {
    id: 'level',
    group: 'learning',
    icon: 'medal',
    titles: ['Level 5', 'Level 10', 'Level 20'],
    targets: [5, 10, 20],
    how: (t) => `Reach player level ${t}.`,
    value: (p) => levelInfo(p.xp).level,
  },
  // Practice
  {
    id: 'lessons',
    group: 'practice',
    icon: 'play',
    titles: ['Practice makes progress', 'Dedicated', 'Unstoppable'],
    targets: [10, 50, 200],
    how: (t) => `Finish ${t} practice lessons.`,
    value: (p) => p.stats.lessons,
  },
  {
    id: 'perfect',
    group: 'practice',
    icon: 'check',
    titles: ['Flawless', 'Sharp', 'Precision'],
    targets: [1, 10, 50],
    how: (t) => `Get every answer right in ${t} lesson${t === 1 ? '' : 's'}.`,
    value: (p) => p.stats.perfect,
  },
  {
    id: 'clean-slate',
    group: 'practice',
    icon: 'redo',
    titles: ['Clean slate'],
    targets: [1],
    how: () => 'Clear your whole mistake list in a review.',
    value: (p) => p.stats.reviewsCleared,
  },
  // Streaks
  {
    id: 'streak',
    group: 'streaks',
    icon: 'flame',
    titles: ['On a roll', 'Habit formed', 'Iron will'],
    targets: [7, 30, 100],
    how: (t) => `Study ${t} days in a row.`,
    value: (p) => p.stats.bestStreak,
  },
  {
    id: 'goal-days',
    group: 'streaks',
    icon: 'target',
    titles: ['Goal getter', 'Consistent', 'Relentless'],
    targets: [1, 10, 50],
    how: (t) => `Reach your daily goal on ${t} day${t === 1 ? '' : 's'}.`,
    value: (p) => p.stats.goalDays,
  },
  // Library
  {
    id: 'chapters',
    group: 'library',
    icon: 'book',
    titles: ['Reader', 'Bookworm', 'Scholar'],
    targets: [10, 40, 80],
    how: (t) => `Mark ${t} Library chapters as read.`,
    value: (p) => p.library.read.length,
  },
  {
    id: 'cases',
    group: 'library',
    icon: 'help',
    titles: ['Investigator', 'Detective', 'Chief engineer'],
    targets: [1, 6, 12],
    how: (t) => `Solve ${t} case stud${t === 1 ? 'y' : 'ies'}.`,
    value: (p) => p.cases.length,
  },
  {
    id: 'bookmark',
    group: 'library',
    icon: 'bookmark',
    titles: ['Collector'],
    targets: [5],
    how: () => 'Bookmark 5 chapters.',
    value: (p) => p.library.bookmarks.length,
  },
  // Tools
  {
    id: 'explorer',
    group: 'tools',
    icon: 'tool',
    titles: ['Explorer'],
    targets: [1],
    how: () => 'Open any of the interactive tools.',
    value: (p) => p.stats.tools.length,
  },
  {
    id: 'toolkit',
    group: 'tools',
    icon: 'chart',
    titles: ['Full toolkit'],
    targets: [TOOL_IDS.length],
    how: (t) => `Use all ${t} tools in the Tools tab.`,
    value: (p) => p.stats.tools.length,
  },
]

/** Every achievement (all tiers), with progress for this learner. */
export function achievements(p: Progress): Achievement[] {
  return DEFS.flatMap((d) => {
    const value = d.value(p)
    return d.targets.map((target, i) => ({
      id: d.targets.length > 1 ? `${d.id}-${i + 1}` : d.id,
      group: d.group,
      title: d.titles[i],
      how: d.how(target),
      icon: d.icon,
      tier: d.targets.length > 1 ? TIERS[i] : null,
      value: Math.min(value, target),
      target,
      earned: value >= target,
    }))
  })
}

/** Earned achievements not announced yet. */
export function newBadges(p: Progress): Achievement[] {
  return achievements(p).filter((a) => a.earned && !p.badgesSeen.includes(a.id))
}
