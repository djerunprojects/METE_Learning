import type { PhotoId } from '../photos'
import type { DiagramId, Question, TrendDirection } from '../types'

// Compact helpers for writing many questions for one skill node.
// Usage: const q = forNode('crystal-structures'); q.mc('cs-014', 'Prompt?', ['A', 'B'], 0, 'Explanation.')

export function forNode(nodeId: string) {
  return {
    /** Multiple choice: `answer` is the index of the correct option. */
    mc: (id: string, prompt: string, options: string[], answer: number, explanation: string, formula?: string): Question => ({
      id, nodeId, type: 'multiple_choice', prompt, options, answer, explanation, ...(formula ? { formula } : {}),
    }),
    tf: (id: string, prompt: string, answer: boolean, explanation: string, formula?: string): Question => ({
      id, nodeId, type: 'true_false', prompt, answer, explanation, ...(formula ? { formula } : {}),
    }),
    /** Trend: "If <change>, what happens to <target>?" */
    tr: (
      id: string, prompt: string, change: string, target: string, answer: TrendDirection, explanation: string, formula?: string,
    ): Question => ({
      id, nodeId, type: 'trend', prompt, change, target, answer, explanation, ...(formula ? { formula } : {}),
    }),
    /** Cause → effect, select all that apply: `answers` are the indices of correct options. */
    ce: (id: string, prompt: string, scenario: string, options: string[], answers: number[], explanation: string): Question => ({
      id, nodeId, type: 'cause_effect', prompt, scenario, options, answers, explanation,
    }),
    /** Matching: pairs of [left, right], stored in the correct order. */
    mt: (id: string, prompt: string, pairs: [string, string][], explanation: string): Question => ({
      id, nodeId, type: 'matching', prompt, pairs: pairs.map(([left, right]) => ({ left, right })), explanation,
    }),
    /** Pick the region on a diagram. */
    pr: (id: string, prompt: string, diagram: DiagramId, answer: string, explanation: string): Question => ({
      id, nodeId, type: 'pick_region', prompt, diagram, answer, explanation,
    }),
    /** Put in order: `items` in the correct order. */
    or: (id: string, prompt: string, items: string[], explanation: string): Question => ({
      id, nodeId, type: 'ordering', prompt, items, explanation,
    }),
    /** Read the chart: multiple choice with a chart shown above the options. */
    ch: (id: string, prompt: string, chart: DiagramId, options: string[], answer: number, explanation: string): Question => ({
      id, nodeId, type: 'multiple_choice', prompt, chart, options, answer, explanation,
    }),
    /** Label the diagram: match each lettered region (in the diagram's region order) to its name. */
    lb: (id: string, prompt: string, chart: DiagramId, names: string[], explanation: string): Question => ({
      id, nodeId, type: 'matching', prompt, chart, chartLetters: true,
      pairs: names.map((name, i) => ({ left: `Region ${String.fromCharCode(65 + i)}`, right: name })), explanation,
    }),
    /** Read the photo: multiple choice with a real micrograph (from `photos.ts`) shown above the options. */
    im: (id: string, prompt: string, photo: PhotoId, options: string[], answer: number, explanation: string): Question => ({
      id, nodeId, type: 'multiple_choice', prompt, photo, options, answer, explanation,
    }),
  }
}
