# CLAUDE.md

## Working rule
Always plan the project with the user and get explicit approval before writing any code.

## Project
METE Learning: a personal web app for learning metallurgical & materials engineering
through a skill tree with XP, player levels and two ranks per node (Learned, Mastered).

- Stack: React + TypeScript + Vite. Progress is stored in the browser (export/import planned).
- Content lives in `src/content/`:
  - `tree.ts`: branches and skill nodes with unlock rules (root → core → discipline → application).
  - `questions/*.ts`: questions per node, registered in `src/content/index.ts`.
  - `diagrams.ts`: regions for pick-the-region questions; drawings in `src/ui/diagramArt.tsx` (same region ids).
  - `formulas.ts`: formula library (name, expression with `{symbol}` markers, symbol names and units).
    Questions reference formulas by id; every symbol must be described.
  - `glossary.ts`: acronym → full name. Acronyms in any content text get a hover/tap tooltip automatically;
    tests fail if an all-caps acronym is missing from the glossary.
  - `lessons/*.ts`: 3–5 lesson cards + key points for every skill, shown before a skill's first practice
    (registered in `lessons/index.ts`). Cards may show a formula or diagram; **bold** marks key terms.
  - `library/*.ts`: Library chapters (reading only, no questions or XP): one textbook-based summary per skill
    with overview, key ideas, key equations, diagram, key terms and sources (registered in `library/index.ts`).
    `library/index.ts` builds the topic and chapter model; extra topics outside the tree go in `extraTopics`.
    Read and bookmarked chapters are saved in progress (`progress.library`).
    `library/links.ts` links chapters to encyclopedia materials (shown both ways); `library/glossaryPage.ts`
    builds the A–Z Glossary from `glossary.ts` acronyms and chapter key terms.
    `library/cases-*.ts`: interactive case studies (evidence → one correct option per step → conclusion);
    finishing a case the first time gives 30 XP (`applyCase`, `progress.cases`).
    `library/papers.ts`: 100 landmark papers (bibliographic data verified against Crossref; check any new DOI the
    same way before adding it) and `library/journals.ts`: major journals. Papers show on their chapters too.
    `library/materials*.ts` is the materials encyclopedia (200 materials: typical properties, 1–5 ratings for usage,
    cost and difficulty, uses, why chosen, and an "In the body" note for biomedical materials).
    The Library screen is lazy-loaded, so library content is not part of the main bundle.
  - `types.ts`: the data formats.
- Game logic lives in `src/game/` (pure, tested): `lesson.ts` (build/grade), `scoring.ts` (XP, ranks),
  `unlock.ts` (node status), `levels.ts` (player level curve), `progress.ts` (saved state, streak, mistakes list, import/export),
  `proficiency.ts` (weighted accuracy over the last 20 answers).
- Questions are calculation-free: formulas may be shown, but questions ask about trends and
  reasoning, never arithmetic. Every question needs an explanation.
- Content is based on standard textbooks (Callister & Rethwisch, Askeland, Porter & Easterling, Dieter, Cullity);
  each question file names its sources. Every skill with content needs at least 10 questions.
  Every skill has at least 20 questions (checked by the tests).
  `questions/build.ts` has compact helpers (`forNode(id).mc/tf/tr/ce/mt/pr/or/ch`) for writing many questions:
  `or` = put in order (items in the correct order), `ch` = multiple choice with a read-only chart (any diagram).
  "Spot the defect" questions are pick-region questions on the sketch diagrams (casting, weld, fatigue surface, micrograph).
- UI style: "Editorial Grid" (see the theme section at the end of `src/index.css`): paper/ink colors, burgundy
  primary, gold accent, one sans-serif typeface (Helvetica Neue / Helvetica / Arial) with bold tight headings, thin rules, small radii, light and dark mode via tokens.
  Icons come from `src/ui/Icon.tsx` (SVG); do not use text symbols as icons. Touch targets are at least 44px.
- Content language: English. Style: clean and friendly, accurate to the source material.
- Run `npm test` after content changes (integrity checks in `src/content/content.test.ts`).
