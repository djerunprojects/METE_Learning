# CLAUDE.md

## Working rule
Always plan the project with the user and get explicit approval before writing any code.

## UI rules (apply to every new screen, component and feature)
The app uses the **Editorial Grid** theme with a Swiss-style sans-serif font. Anything new must match it:
- **Tokens only:** use the CSS variables in `:root` of `src/index.css` (`--bg`, `--surface`, `--surface-2`, `--text`,
  `--muted`, `--border`, `--rule`, `--primary` burgundy, `--accent` gold, `--good`, `--bad`, `--radius`, `--radius-sm`,
  `--shadow`, `--font-sans`, `--page-max`, `--gutter`; data colors `--c-metal/ceramic/polymer/composite/natural` for
  material families and `--bronze/--silver/--gold` for badge tiers). Themes come from `prefers-color-scheme` or
  `data-theme` on `<html>` (Settings); text size from `data-text`, so size text in rem. No hard-coded colors, fonts or radii. Both light and dark mode
  must work through the tokens.
- **Type:** one sans-serif family (Helvetica Neue / Helvetica / Arial). Bold, tightly spaced headings; small uppercase
  labels with letter spacing for kickers (`.lesson-branch`); body text at least 16px, nothing under 12px.
- **Shapes:** small radii (4–6px), thin borders, a rule under page titles and double rules under section headings,
  almost no shadows. Cards are `--surface` on the `--bg` paper background.
- **Icons:** SVG from `src/ui/Icon.tsx` (add new icons there in the same 24×24, 2px-stroke style). Never use emoji or
  text symbols (✓ ★ → ✕ ▲) as icons.
- **Accessibility:** text contrast at least 4.5:1 (3:1 for large text and icons), touch targets at least 44px,
  visible keyboard focus, `prefers-reduced-motion` respected, labels on icon-only buttons, color never the only signal.
- **Layout:** pages use `--page-max` with `--gutter`; grids grow with the screen (auto-fill columns) and never squeeze
  text; reading text keeps a comfortable measure (~72ch) with side panels on wide screens; lessons and questions stay
  a single focused column. No horizontal page scrolling at any width; long words must wrap, not overflow.
- **Hover** effects only inside `@media (hover: hover)`.
- **Check before delivering:** screenshots on phone (390px) and desktop (1440px+) in light and dark mode, a text-overflow
  scan, and a contrast/touch-target audit. The `ui-ux-pro-max` skill (`.claude/skills/`) can be used for guidance.

## Project
METE Learning: a personal web app for learning metallurgical & materials engineering
through a skill tree with XP, player levels and two ranks per node (Learned, Mastered).

- Stack: React + TypeScript + Vite. Progress is stored in the browser (backup/restore in Settings) and can sync across devices with Google sign-in.
- Content lives in `src/content/`:
  - `tree.ts`: branches and skill nodes with unlock rules (root → core → discipline → application).
  - `questions/*.ts`: questions per node, registered in `src/content/questions/index.ts`.
  - Questions and lesson cards are **not** in the main bundle: `bank.ts` re-exports them and `loader.ts`
    (`loadBank`, `getBank`) loads them on demand (prefetched right after start). `manifest.ts` lists which skills
    have questions/lessons (`PLAYABLE_NODES`, `LESSON_NODES`) for the tree and Home; a test checks it matches the
    bank, so update it when adding a skill's first questions or lesson. Screens that need questions use `WithBank`
    (`src/ui/WithBank.tsx`), which shows a loading screen and a retry screen.
  - `diagrams.ts`: regions for pick-the-region questions; drawings in `src/ui/diagramArt.tsx` (same region ids).
  - `formulas.ts`: formula library (name, expression with `{symbol}` markers, symbol names and units).
    Questions reference formulas by id; every symbol must be described.
  - `glossary.ts`: acronym → full name. Acronyms in any content text get a hover/tap tooltip automatically;
    tests fail if an all-caps acronym is missing from the glossary.
  - `lessons/*.ts`: exactly 5 lesson cards + key points for every skill (older lessons get cards 4–5 from `lessons/extra-*.ts`, appended in `lessons/index.ts`), shown before a skill's first practice
    (registered in `lessons/index.ts`). Cards may show a formula or diagram; **bold** marks key terms.
  - `library/*.ts`: Library chapters (reading only, no questions or XP): one textbook-based summary per skill
    with overview, key ideas, key equations, diagram, key terms and sources (registered in `library/index.ts`).
    `library/index.ts` builds the topic and chapter model; extra topics outside the tree go in `extraTopics`.
    Read and bookmarked chapters are saved in progress (`progress.library`).
    `library/links.ts` links chapters to encyclopedia materials (shown both ways); `library/glossaryPage.ts`
    builds the A–Z Glossary from `glossary.ts` acronyms and chapter key terms.
    `library/cases-*.ts`: 24 interactive case studies (steps may show a `diagram` or a real `photo`) (evidence → one correct option per step → conclusion);
    finishing a case the first time gives 30 XP (`applyCase`, `progress.cases`).
    `library/papers.ts`: 100 landmark papers (bibliographic data verified against Crossref; check any new DOI the
    same way before adding it) and `library/journals.ts`: major journals. Papers show on their chapters too.
    `library/materials*.ts` is the materials encyclopedia (210 materials: typical properties, 1–5 ratings for usage,
    cost and difficulty, uses, why chosen, and an "In the body" note for biomedical materials).
    The Library screen is lazy-loaded, so library content is not part of the main bundle.
  - `courses.ts`: course paths: the 20 must courses and 27 technical electives of the METU METE undergraduate
    program (materials courses only), each linked to the skills that cover it, in study order. Codes, names and
    semesters follow mete.metu.edu.tr/en/course-descriptions; summaries are our own words. Unofficial (the screens
    say so). Left out on purpose: summer practice, research, graduation project, special topics, METE 230, 350, 417, 440.
  - `facts.ts`: 100 fun facts for the Home page (one random fact per app open, each linking to a Library chapter).
  - `types.ts`: the data formats.
- Game logic lives in `src/game/` (pure, tested): `lesson.ts` (build/grade), `scoring.ts` (XP, ranks),
  `unlock.ts` (node status), `levels.ts` (player level curve), `progress.ts` (saved state, streak, mistakes list, import/export),
  `proficiency.ts` (weighted accuracy over the last 20 answers), `home.ts` (Home page: next step, weakest skill,
  layer progress, daily picks, fun-fact rotation). The daily goal (1/3/5 sessions) is `progress.daily`/`dailyGoal`.
- Course paths (`game/courses.ts`, lazy `screens/CoursesScreen.tsx`): `#/courses` (list by year, search, My courses
  filter) and `#/courses/<id>` live in the Skill tree tab (a Tree/Courses switch, `ui/ViewSwitch.tsx`). Skills on a
  course page can be studied even when locked in the tree. Exam practice (`#/exam/<id>`, `buildExam`) mixes 15
  questions from the course's skills, weighted toward weak ones; it is scored like a review (`applyExam`: XP, no rank
  changes). "My courses" is `progress.courses` (`toggleCourse`) and shows on Home. Courses are also in global search.
  Cheat sheet (`#/courses/<id>/sheet`, lazy `screens/CheatSheet.tsx`): key points, formulas (printed statically) and
  key terms of the course's skills, with a print stylesheet (`@media print` forces light tokens, hides the chrome).
  Mock exam (`#/mock/<id>`, lazy `screens/MockExam.tsx`, full screen): 20/30/40 questions spread evenly over the
  skills (`buildMock`), no timer and no feedback until submit, all questions stay mounted (hidden) so answers survive
  navigation, flags, then score, per-skill breakdown and answer review. `applyMock` records it like exam practice plus
  `progress.mocks[courseId]` (last 10; parsed, merged in sync). Back asks first only while the exam runs.
- Installable app (PWA): `public/manifest.webmanifest`, icons in `public/icons/` (BCC unit-cell mark), and an offline
  service worker generated at build time from `pwa/sw.template.js` by the plugin in `vite.config.ts` (precaches every
  built file; version = hash of the build). `ui/pwa.ts` registers it (production only), keeps the install prompt and
  flags waiting updates; `ui/UpdateToast.tsx` offers "Reload"; Settings has "Install the app" (button, or iPhone steps).
  Screen tests block service workers except `e2e/offline.e2e.ts`.
- Sync across devices (optional Google sign-in, Firebase): `game/sync.ts` (pure 3-way `mergeProgress(local, cloud,
  base)`: counters add both sides' gains since the base, ranks/last-played keep the max, lists keep additions and
  removals; tested), `sync/engine.ts` (`createSyncEngine`: sign-in state, debounced upload after changes, sync on
  start/online/foreground, Firestore transaction per round, `replace` after restore/reset; meta under
  `mete-learning-sync`), `sync/firebase.ts` (lazy: Google popup sign-in, `firebase/firestore/lite`, doc `users/{uid}`),
  `sync/config.ts` (web config for Firebase project `mete-learning`; `null` would hide sync), `firestore.rules`, setup steps in `docs/firebase-setup.md`.
  Settings shows "Sync across devices" only when available. Screen tests use a fake cloud
  (`localStorage['mete-learning-test-sync'] = '1'`, `sync/testBackend.ts`).
- `settings.ts` (theme and text size, saved separately under `mete-learning-settings`), `achievements.ts` (badges
  worked out from progress; `progress.stats` holds the counters and `progress.badgesSeen` the announced ones),
  `search.ts` (global search ranking), `phase.ts` (Cu–Ni, Pb–Sn and full Fe–Fe3C diagrams, tie line and lever rule),
  `ttt.ts` (eutectoid steel TTT/CCT model), `chart.ts` (log scales and performance-index lines).
- Header: search (lazy `SearchPanel.tsx`, also opened with "/") and Settings (`SettingsScreen.tsx`: theme, text size,
  daily goal, backup/restore, reset, about and what's new). Achievements show on My skills and Home; a toast announces
  new badges.
- Tabs: Home, Skill tree, My skills, Library, Tools, Case studies. On phones (≤700px) the top tabs are hidden and
  `BottomNav` (in `ui/PlayerBar.tsx`) shows Home, Tree, Skills, Library and More (sheet: Tools, Case studies, Settings).
  The Skill tree has a Columns/List layout switch (list = collapsible branches with the next skill highlighted; default
  on phones; saved under `mete-learning-tree-layout`). First visit with empty progress shows `screens/Welcome.tsx`
  (3 skippable steps: intro, pick courses, daily goal; background inert; `mete-learning-welcomed`; e2e `fresh()` skips
  it unless `sessionStorage['e2e-welcome']`). Use `openTab()` from `e2e/helpers.ts` to switch sections in tests.
  Tools and Case studies are their own tabs (`#/tools…`, `#/cases…`) but still render inside the lazy Library
  screen; `tabOf` in `route.ts` maps their views to the tab. Old `#/library/cases…` addresses redirect.
- Tools (Tools tab, `screens/tools/`, listed in `screens/toolsList.ts`): Compare materials, Material selection
  chart (Ashby-style), Phase diagram explorer, TTT/CCT explorer, Stress–strain explorer (`stressStrain.ts`), Unit cells
  and Miller indices (`crystal.ts`), Diffusion and carburizing (`diffusion.ts`, Fick's second law with erf), Composite
  designer (`composite.ts`, rule of mixtures), Ellingham diagram (`ellingham.ts`, lines from ΔHf° and S° at 298 K),
  Jominy hardenability (`jominy.ts`, teaching curves), XRD pattern simulator (`xrd.ts`, cubic extinction rules and
  Bragg's law), fatigue crack growth (`fatigue.ts`, Paris law) and bone and implant stiffness (`implant.ts`, stress shielding
  by load share; `#/tools/bone-implant`). Tool ids are `TOOL_IDS` in `progress.ts` (the Full toolkit badge needs all). Charts measure their width (`useWidth`) so SVG text
  stays at real size (at least 12px).
- Routing (`src/game/route.ts`): every screen has a hash address (`#/home`, `#/library/chapter/<id>`,
  `#/tools/phase/fe-c`, `#/practice/<skill>`, …); `parseHash`/`toHash` round-trip (tested). Back/Forward work;
  leaving a quiz with Back asks first; unknown addresses and ids show "Page not found". Add a route there for any
  new screen.
- Navigation polish: `ui/pageTitle.ts` gives every route a tab title (`routeTitle`; Library chapters, materials and
  cases set theirs with `usePageTitle`) and moves focus to the page's h1 after navigating; a "Skip to content" button
  appears on Tab. Quizzes and mock exams take keyboard shortcuts (`ui/quizKeys.ts`: 1–9 pick by visible position,
  Enter checks/continues, F flags in mock exams; hint shown only on fine-pointer devices). Pages and questions fade
  in (160ms) and answers pop slightly, only when the user allows motion.
- Celebrations (end of `index.css`, all off for reduced motion; `ui/motion.ts`): XP counts up on Results
  (`useCountUp`), the level badge glows and the streak flame flickers when they rise while the app is open (key remount +
  `is-up`), badge toasts pulse their ring, the correct-answer check draws itself and wrong picks shake, progress bars and
  rings fill when shown (`--c` = ring circumference), the daily goal ring celebrates once a day (`firstTimeToday`),
  newly unlocked tree skills glow once (`mete-learning-seen-unlocked`) and "Up next" pulses, card lists stagger in, and the
  phone tab highlight (`.bottom-indicator`) slides between tabs.
- Learning loop: on phones (≤700px) quiz feedback is a bottom sheet (fixed, slides up; page animations use fill-mode
  `backwards` so no transform stays on `main` and breaks `position: fixed`). Results list missed questions ("To review",
  `ui/answerText.ts`) with "Practice these again" (a review of just those, `reviewOnly` in `App.tsx`). Lesson cards
  slide in the swipe direction; progress dots have 44px tap areas.
- Reading and details: Library chapters show a reading time and, on wide screens (≥1100px), a sticky "On this page"
  contents list that follows the scroll; the last opened chapter (`ui/lastChapter.ts`, per device) shows as "Continue
  reading" in Home's picks until it is marked read. Tool charts sit in `screens/tools/ChartFrame.tsx` (Full screen
  button on phones, Escape closes). Badge groups have icons (`GROUPS` in `achievements.ts`). Search shows recent
  searches and Popular pages before typing; results are a combobox with arrow-key navigation (`aria-activedescendant`).
- Errors: `src/ui/ErrorBoundary.tsx` wraps each page (keyed by route) and the whole app; failed downloads show a
  "Couldn't load" page with retry. Unreadable saved progress is kept under `mete-learning-progress-unreadable` and
  offered in Settings. `localStorage['mete-learning-test-crash'] = '1'` makes pages throw (for tests).
- Tests: `npm test` (Vitest, logic and content) and `npm run e2e` (Playwright screen tests in `e2e/*.e2e.ts`, desktop
  and phone, against the production build). The deploy workflow runs lint, both test suites and the build; any failure
  stops the deploy. Add an e2e test for new screens.
- Screens: Home (default tab), Skill tree, My skills, Library. Home opens with "Your microstructure" (hero): a canvas
  specimen with one Voronoi grain per skill (`game/microstructure.ts`: layout by layer/branch, milestones; drawing and
  grain cards in `ui/Specimen.tsx`). Milestones: learned = etched in the branch tint, 3 sessions = annealing twins,
  5 = facets, Mastered = gold boundary, 10 = Bragg glint. Sessions per skill are `progress.sessions` (lessons, reviews,
  exams; backfilled from ranks for old saves; summed in sync) and study days `progress.activeDays` (week strip). Locked
  grains stay unetched, available ones show a pulsing nucleus, today's glow; grains that grew since the last visit
  nucleate or flash (`mete-learning-grains-seen`). Arrow keys/Enter work on the canvas; the card is a bottom sheet on
  phones. Beside it: headline, summary card (level ring, XP, streak, daily goal ring), next-milestone line and week
  strip. Then the "Up next" cover story (`.home-continue`, real micrograph from `content/coverPhotos.ts` when the skill
  has one, with credit, plus a weakest-skill link), then for returning learners only (`isNewLearner` in
  `game/home.ts`: fewer than 3 lessons and no case study) a badge line on the day a badge is earned, My courses chips,
  a "skills learned" line linking to My skills, and three daily picks (chapter, research article, case study) plus Continue reading (lazy `HomeExtras.tsx`); the fun
  fact is always last. New learners see a note that more appears as they learn. The layer progress grid lives on
  My skills (`screens/ProgressOverview.tsx`); the daily goal is changed in Settings.
- Questions are calculation-free: formulas may be shown, but questions ask about trends and
  reasoning, never arithmetic. Every question needs an explanation.
- Multiple-choice options must not give the answer away: wrong options are plausible misconceptions of similar length,
  and the correct one is often not the longest. A test fails if a correct answer is more than 1.5× the longest wrong
  one (when over 25 characters) or if the correct answer is the longest option in more than 40% of questions. Put
  detail in the explanation, not in the correct option.
- Content is based on standard textbooks (Callister & Rethwisch, Askeland, Porter & Easterling, Dieter, Cullity);
  each question file names its sources. Every skill with content needs at least 10 questions.
  Every skill has at least 35 questions (checked by the tests). The `deep-*.ts` files hold the second wave of questions
  per branch (ids `dp-…`). The 96-skill tree includes 11 newer skills whose lessons, chapters and questions live in `new-skills*.ts` files (`lessons/`, `library/`, `questions/new-skills-a/b/c.ts`); newer Biomaterials skills (Joint Replacement & Wear, Cardiovascular Devices, Dental Materials, Biomedical Polymers & Hydrogels) live in `bio-plus*.ts` files. The version 2.2 skills (Steels & Cast Irons, Surface Hardening,
  Non-ferrous Extraction, Corrosion Kinetics & Polarization, Mechanical Behavior of Ceramics, Metallography & Sample
  Preparation, Transmission Electron Microscopy, Ternary Phase Diagrams, Polymerization, Dielectric, Piezo- & Ferroelectric
  Materials) live in `plus-skills*.ts`
  files (`lessons/`, `library/`, `questions/`), with their diagrams in `ui/diagramArtPlus.tsx`; each new skill sits at the
  end of its branch so existing unlocks do not change.
  `questions/build.ts` has compact helpers (`forNode(id).mc/tf/tr/ce/mt/pr/or/ch`) for writing many questions:
  `or` = put in order (items in the correct order), `ch` = multiple choice with a read-only chart (any diagram).
  `lb` = label the diagram (a matching question; the chart shows its region letters, names given in region order),
  `im` = multiple choice with a real photo from `photos.ts`.
  "Spot the defect" questions are pick-region questions on the sketch diagrams (casting, weld, fatigue surface, micrograph).
- Images: when a question or lesson needs a micrograph or photo, use a real image from a reliable web source (e.g.
  Wikimedia Commons, NIST, DoITPoMS, government or university sites), only with a free licence (public domain,
  CC0, CC BY, CC BY-SA; CC BY-NC(-SA) is fine while the app stays free) or explicit permission. Never use drawn sketches in place of real micrographs. Show a credit
  under each image (author, source, licence, link) and keep a list of all credits. Pick images whose source page
  names the material and structure, and list them for the user to check before shipping.
  Photos are registered in `content/photos.ts` (file in `public/micrographs/`, webp ≤ 640px, alt text that does not
  give the answer, author, source, licence); questions use `forNode(id).im(...)` and show `ui/PhotoFigure.tsx`
  with the credit; Settings → About lists all image credits; `photos.test.ts` checks files and credits.
  Wikimedia rate-limits this cloud session; DoITPoMS (www.doitpoms.ac.uk/miclib) works.
  Other working sources: UCM Metallographic Atlas (www.ucm.es/metallographicatlas, CC BY-NC-SA 4.0, credit
  "R. Arrabal et al.") and NTSB reports and photo releases (public domain).
  Corrosion photos come from NASA KSC (public.ksc.nasa.gov/corrosion, public domain); use only photos without a
  "Courtesy of" credit on that page.
  The Library has a Micrograph gallery (`#/library/gallery`, `screens/GalleryPage.tsx`) listing every photo, labelled and credited.
- Content language: English. Style: clean and friendly, accurate to the source material.
- Run `npm test` after content changes (integrity checks in `src/content/content.test.ts`).
