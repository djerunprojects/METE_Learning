import type { PhotoId } from './photos'
// Content data formats for the METE skill tree.
// All lesson content lives in plain data files so it can be edited without touching UI code.

// ---------------------------------------------------------------------------
// Skill tree
// ---------------------------------------------------------------------------

/** Root → Core trunk → Discipline branches → Application branches (endgame). */
export type Layer = 'root' | 'core' | 'discipline' | 'application'

export interface Branch {
  id: string
  name: string
  layer: Layer
  description: string
}

/**
 * Unlock rule for a node.
 * - `allOf`: every listed node must be learned (rank ≥ 1).
 * - `anyOf`: at least `count` of the listed nodes must be learned.
 * A node with no rule (root) is always available.
 */
export interface UnlockRule {
  allOf?: string[]
  anyOf?: { count: number; nodes: string[] }
}

export interface SkillNode {
  id: string
  title: string
  branch: string
  /** Position inside its branch, starting at 1 (used for layout). */
  tier: number
  summary: string
  unlock?: UnlockRule
}

/** Ranks: 0 = not learned, 1 = Learned (passed), 2 = Mastered (passed again at ≥ 80%). */
export type Rank = 0 | 1 | 2
export const MAX_RANK: Rank = 2
/** Minimum accuracy to pass a lesson (earns rank 1). */
export const PASS_THRESHOLD = 0.6
/** Minimum accuracy on a replay to master a learned node (earns rank 2). */
export const MASTERY_THRESHOLD = 0.8

// ---------------------------------------------------------------------------
// Questions — all calculation-free. Formulas may be shown, but questions ask
// for reasoning (trends, causes, identification), never arithmetic.
// ---------------------------------------------------------------------------

interface QuestionBase {
  id: string
  /** The skill node this question belongs to. */
  nodeId: string
  prompt: string
  /** Optional formula shown above the question for context: an id from `formulas.ts`. */
  formula?: string
  /** Shown after answering, right or wrong. Should link back to the concept or formula. */
  explanation: string
  /** Optional read-only chart shown above the answers, for "read the chart" questions. */
  chart?: DiagramId
  /** Show the chart's region letters (A, B, C…) for label-the-diagram questions. */
  chartLetters?: boolean
  /** Optional real micrograph or photo shown above the answers (an id from `photos.ts`). */
  photo?: PhotoId
}

/** Single correct option. */
export interface MultipleChoiceQuestion extends QuestionBase {
  type: 'multiple_choice'
  options: string[]
  /** Index into `options`. */
  answer: number
}

export interface TrueFalseQuestion extends QuestionBase {
  type: 'true_false'
  answer: boolean
}

/** Match each left item to its right item. Pairs are stored correctly and shuffled in the UI. */
export interface MatchingQuestion extends QuestionBase {
  type: 'matching'
  pairs: { left: string; right: string }[]
}

export type TrendDirection = 'increases' | 'decreases' | 'no_change' | 'depends'

/** "If <change>, what happens to <target>?" — answered with a direction. */
export interface TrendQuestion extends QuestionBase {
  type: 'trend'
  change: string
  target: string
  answer: TrendDirection
}

/** A scenario where one or more of the listed effects are correct (multi-select). */
export interface CauseEffectQuestion extends QuestionBase {
  type: 'cause_effect'
  scenario: string
  options: string[]
  /** Indices into `options` that are correct. Must select exactly these. */
  answers: number[]
}

/** Put the steps in the right order. `items` is the correct order; the app shuffles them. */
export interface OrderingQuestion extends QuestionBase {
  type: 'ordering'
  items: string[]
}

/** Pick the correct labelled region on a diagram. Diagrams are drawn by the UI from `diagram`. */
export interface PickRegionQuestion extends QuestionBase {
  type: 'pick_region'
  diagram: DiagramId
  /** Region ids, must exist on the referenced diagram. */
  answer: string
}

export type Question =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | MatchingQuestion
  | TrendQuestion
  | CauseEffectQuestion
  | PickRegionQuestion
  | OrderingQuestion

export type QuestionType = Question['type']

// ---------------------------------------------------------------------------
// Diagrams for pick_region questions
// ---------------------------------------------------------------------------

export interface DiagramDef {
  id: string
  title: string
  regions: { id: string; label: string }[]
}

export type DiagramId =
  | 'curve_families'
  | 'xrd_patterns'
  | 'dsc_curve'
  | 'point_defects'
  | 'stress_strain_ductile'
  | 'binary_eutectic'
  | 'fe_c_steel'
  | 'ttt_eutectoid'
  | 'aging_curve'
  | 'polymer_modulus'
  | 'ashby_modulus_density'
  | 'unit_cells'
  | 'cu_ni'
  | 'jominy'
  | 's_n'
  | 'ellingham'
  | 'pourbaix_fe'
  | 'cct_eutectoid'
  | 'creep_curve'
  | 'goodman'
  | 'ashby_strength_density'
  | 'al_cu'
  | 'casting_section'
  | 'weld_section'
  | 'fatigue_surface'
  | 'steel_micrograph'
  | 'charpy_dbtt'
  | 'evans_diagram'
  | 'passivation_curve'
  | 'case_profile'
  | 'weibull_curves'
  | 'tem_column'
  | 'ternary_section'
  | 'ferro_loop'

// ---------------------------------------------------------------------------
// Formulas — written once in `formulas.ts` and referenced by id from questions
// ---------------------------------------------------------------------------

export interface FormulaSymbol {
  /** Symbol as written in the expression. Use `_` for a subscript, e.g. `σ_y`. */
  symbol: string
  name: string
  unit?: string
}

export interface FormulaDef {
  id: string
  name: string
  /** Expression with every symbol wrapped in braces, e.g. `{σ} = {E} · {ε}`. */
  expression: string
  symbols: FormulaSymbol[]
}

// ---------------------------------------------------------------------------
// Lessons — short reading cards shown before a skill's questions
// ---------------------------------------------------------------------------

export interface LessonCard {
  title: string
  /**
   * Paragraphs, one string each. Wrap key terms in **double asterisks** to highlight them.
   * Consecutive entries starting with "- " are shown as a bullet list.
   */
  body: string[]
  /** Optional formula id from `formulas.ts`, shown with hover/tap tooltips. */
  formula?: string
  /** Optional diagram, shown with all regions labelled. */
  diagram?: DiagramId
  /** Region of `diagram` to highlight. */
  highlight?: string
}

export interface SkillLesson {
  nodeId: string
  /** 3–5 teaching cards. */
  cards: LessonCard[]
  /** Summary shown on the final card. */
  keyPoints: string[]
}

/** A key term with a one-line definition, shown in a Library chapter. */
export interface LibraryTerm {
  term: string
  definition: string
}

/**
 * A Library chapter: a reading-only summary of one skill's topic from standard textbooks.
 * The chapter's title and topic come from its skill node and branch.
 */
export interface LibraryChapter {
  nodeId: string
  /** 1–3 paragraphs: what the topic is and why it matters. Supports **bold**. */
  overview: string[]
  /** 5–8 bullet points with the main ideas. Supports **bold**. */
  keyIdeas: string[]
  /** Formula ids from `formulas.ts`. */
  equations: string[]
  /** Optional diagram(s) shown with all regions labelled. */
  diagram?: DiagramId | DiagramId[]
  terms: LibraryTerm[]
  /** Textbook chapters this summary is based on, e.g. "Callister & Rethwisch, ch. 9". */
  sources: string[]
}

/** A Library chapter that is not tied to a skill in the tree (topics "beyond the tree"). */
export interface StandaloneChapter extends Omit<LibraryChapter, 'nodeId'> {
  id: string
  title: string
  summary: string
}

/** A Library topic that is not a branch of the skill tree. */
export interface ExtraTopic {
  id: string
  name: string
  description: string
  chapters: StandaloneChapter[]
}

// ---------------------------------------------------------------------------
// Case studies (Library): interactive, step-by-step investigations
// ---------------------------------------------------------------------------

export interface CaseOption {
  text: string
  correct: boolean
  /** Why this choice is right or wrong; shown after choosing. */
  feedback: string
}

export interface CaseStep {
  /** What you see at this step: observations, data, test results. Supports **bold**. */
  evidence: string[]
  /** Optional sketch or chart shown with the evidence. */
  diagram?: DiagramId
  /** Optional real micrograph shown with the evidence (an id from `photos.ts`). */
  photo?: PhotoId
  question: string
  /** Exactly one option is correct. */
  options: CaseOption[]
}

export interface CaseStudy {
  id: string
  title: string
  summary: string
  kind: 'failure' | 'selection'
  /** Opening scene. */
  intro: string[]
  steps: CaseStep[]
  /** Root cause (failure) or final choice (selection), and the lessons. */
  conclusion: { title: string; body: string[]; lessons: string[] }
  /** Library chapters to read for background. */
  chapters: string[]
  sources: string[]
}

// ---------------------------------------------------------------------------
// Papers and journals (Library)
// ---------------------------------------------------------------------------

/** A landmark paper. Bibliographic data checked against Crossref; the summary is our own. */
export interface Paper {
  doi: string
  title: string
  authors: string
  year: number
  journal: string
  /** Topic area used to group papers. */
  area: string
  /** Related Library chapter ids. */
  chapters: string[]
  summary: string
}

/** A major journal in materials science and engineering. */
export interface Journal {
  name: string
  publisher: string
  scope: string
  chapters: string[]
}
