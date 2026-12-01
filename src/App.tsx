import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { LESSON_NODES, nodes, PLAYABLE_NODES } from './content'
import type { Question } from './content'
import { loadBank } from './content/loader'
import { buildLesson, buildReview } from './game/lesson'
import { buildExam } from './game/courses'
import { courseById } from './content/courses'
import { levelInfo } from './game/levels'
import {
  applyCase,
  applyExam,
  applyMock,
  applyLesson,
  applyReview,
  currentStreak,
  emptyProgress,
  loadProgress,
  markBadgesSeen,
  parseProgress,
  pruneMistakes,
  recordToolUse,
  saveProgress,
  setDailyGoal,
  toggleCourse,
  toggleLibrary,
} from './game/progress'
import type { AnswerRecord, DailyGoal, Progress, ToolId } from './game/progress'
import { newBadges } from './game/achievements'
import type { Achievement } from './game/achievements'
import { applySettings, loadSettings, saveSettings } from './game/settings'
import type { Settings } from './game/settings'
import { isQuiz, parseHash, tabOf, toHash } from './game/route'
import type { Route } from './game/route'
import { lessonOutcome, XP_PER_CORRECT } from './game/scoring'
import type { LessonOutcome } from './game/scoring'
import { HomeScreen } from './screens/HomeScreen'
import { Lesson } from './screens/Lesson'
import { LessonReader } from './screens/LessonReader'
import { Results } from './screens/Results'
import type { LibraryView } from './screens/LibraryScreen'
import type { SearchTarget } from './screens/SearchPanel'
import { SettingsScreen } from './screens/SettingsScreen'
import { SkillsScreen } from './screens/SkillsScreen'
import { TreeScreen } from './screens/TreeScreen'
import { BadgeToast } from './ui/Badges'
import { CrashTest, ErrorBoundary, Loading, NotFound } from './ui/ErrorBoundary'
import { BottomNav, PlayerBar } from './ui/PlayerBar'
import type { Tab } from './ui/PlayerBar'
import { WithBank } from './ui/WithBank'
import { sync } from './sync'
import { focusPageHeading, routeTitle, setPageTitle } from './ui/pageTitle'

// The Library is loaded on first open, to keep the main bundle small.
const LibraryScreen = lazy(() => import('./screens/LibraryScreen'))
// Course paths: loaded on first open (they show case studies from the Library).
const CoursesScreen = lazy(() => import('./screens/CoursesScreen'))
const CheatSheet = lazy(() => import('./screens/CheatSheet'))
const MockExam = lazy(() => import('./screens/MockExam'))
const Welcome = lazy(() => import('./screens/Welcome'))

const WELCOME_KEY = 'mete-learning-welcomed'
/** True for a brand-new learner who has not seen (or skipped) the welcome yet. */
function needsWelcome(p: Progress): boolean {
  try {
    if (localStorage.getItem(WELCOME_KEY)) return false
  } catch {
    return false
  }
  return p.xp === 0 && Object.keys(p.ranks).length === 0 && Object.keys(p.lastPlayed).length === 0
}
// Search loads its index (all content) the first time it opens.
const SearchPanel = lazy(() => import('./screens/SearchPanel'))

interface ResultsState {
  /** Skill node id, or null for a mistake review or exam practice. */
  nodeId: string | null
  /** Course id for exam practice. */
  examCourseId?: string
  /** Questions answered wrong, for the recap. */
  missed?: Question[]
  outcome: LessonOutcome
  levelBefore: number
  levelAfter: number
  remaining?: number
}

const hasLesson = new Set(LESSON_NODES)
const playable = new Set(PLAYABLE_NODES)
const nodeById = new Map(nodes.map((n) => [n.id, n]))
const LEAVE_QUIZ = 'Leave this lesson? Your answers so far won’t count.'

/** True while a mock exam is in progress: only then does leaving it with Back ask first. */
const mockRunning = { current: false }
const setMockRunning = (running: boolean) => {
  mockRunning.current = running
}

/** The route from the address bar; a results page can't be restored after a reload, so it opens Home. */
function initialRoute(): Route {
  const r = parseHash(window.location.hash)
  if (r.page === 'results') {
    window.history.replaceState(null, '', '#/home')
    return { page: 'home' }
  }
  canonicalize(r)
  return r
}

/** Rewrites old or alternative addresses (e.g. #/library/cases) to the current one, without a history entry. */
function canonicalize(r: Route) {
  const hash = toHash(r)
  if (r.page !== 'notfound' && window.location.hash && hash !== window.location.hash) window.history.replaceState(null, '', hash)
}

/** One practice or review session. Questions are picked once when it starts. */
function QuizRun({
  pick,
  label,
  onQuit,
  onFinish,
}: {
  pick: () => Question[]
  label: string
  onQuit: () => void
  onFinish: (questions: Question[], answers: boolean[]) => void
}) {
  const [questions] = useState(pick)
  if (!questions.length)
    return (
      <main className="error-page">
        <h1>Nothing to review</h1>
        <p>Your mistake list is empty. Questions you answer wrong are added here for another try.</p>
        <div className="settings-buttons">
          <button type="button" className="primary" onClick={onQuit}>
            Back
          </button>
        </div>
      </main>
    )
  return <Lesson label={label} questions={questions} onQuit={onQuit} onFinish={(answers) => onFinish(questions, answers)} />
}

function App() {
  const [route, setRoute] = useState<Route>(initialRoute)
  // Where lessons and results return to: the last page with a tab.
  const [origin, setOrigin] = useState<Route>(() => (tabOf(route) ? route : { page: 'home' }))
  const [run, setRun] = useState(0)
  const [results, setResults] = useState<ResultsState | null>(null)

  // Badges already earned by saved progress are announced once, on load.
  const [initial] = useState(() => {
    const p = loadProgress()
    const fresh = newBadges(p)
    return { progress: markBadgesSeen(p, fresh.map((b) => b.id)), fresh }
  })
  const [progress, setProgress] = useState<Progress>(initial.progress)
  const [saveFailed, setSaveFailed] = useState(false)
  const [settings, setSettings] = useState<Settings>(loadSettings)
  const [searchOpen, setSearchOpen] = useState(false)
  // "Practice these again" on results: the next review uses just these questions.
  const [reviewOnly, setReviewOnly] = useState<string[] | null>(null)
  const [welcome, setWelcome] = useState(() => needsWelcome(initial.progress))
  const [toast, setToast] = useState<Achievement[]>(initial.fresh)
  useEffect(() => {
    if (initial.fresh.length) saveProgress(initial.progress)
  }, [initial])

  // Start downloading the question bank as soon as the app is on screen; then drop saved mistakes
  // whose questions no longer exist.
  const progressRef = useRef(progress)
  useEffect(() => {
    progressRef.current = progress
  })
  useEffect(() => {
    let live = true
    const t = window.setTimeout(() => {
      loadBank().then(
        (bank) => {
          if (!live) return
          const p = progressRef.current
          const next = pruneMistakes(p, new Set(bank.questions.map((q) => q.id)))
          if (next !== p) {
            setProgress(next)
            saveProgress(next)
          }
        },
        () => undefined,
      )
    }, 300)
    return () => {
      live = false
      window.clearTimeout(t)
    }
  }, [])

  /** Saves progress and announces any badges it newly earns. */
  const updateProgress = (value: Progress) => {
    const fresh = newBadges(value)
    const next = fresh.length ? markBadgesSeen(value, fresh.map((b) => b.id)) : value
    if (fresh.length) setToast(fresh)
    setProgress(next)
    setSaveFailed(!saveProgress(next))
    sync.changed(next)
  }

  // Sync across devices: restore an earlier sign-in and keep the account copy in step.
  const updateRef = useRef(updateProgress)
  useEffect(() => {
    updateRef.current = updateProgress
  })
  useEffect(() => {
    void sync.start({ getLocal: () => progressRef.current, apply: (p) => updateRef.current(p) })
    const onOnline = () => void sync.syncNow()
    const onVisible = () => {
      const { lastSynced, user } = sync.getState()
      if (document.visibilityState === 'visible' && user && (!lastSynced || Date.now() - lastSynced > 30_000)) void sync.syncNow()
    }
    window.addEventListener('online', onOnline)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.removeEventListener('online', onOnline)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  // ---------------------------------------------------------------------------
  // Navigation: every screen has an address; Back and Forward move between them.
  // ---------------------------------------------------------------------------

  // Tab title for every screen; after navigating, focus moves to the new page's heading (not on first load).
  const firstRoute = useRef(true)
  useEffect(() => {
    const t = routeTitle(route)
    if (t !== undefined) setPageTitle(t)
    if (firstRoute.current) {
      firstRoute.current = false
      return
    }
    focusPageHeading()
  }, [route])

  const routeRef = useRef(route)
  const resultsRef = useRef(results)
  const scrolls = useRef(new Map<string, number>())
  useEffect(() => {
    routeRef.current = route
    resultsRef.current = results
  })

  const enter = (r: Route) => {
    if (tabOf(r)) setOrigin(r)
    if (isQuiz(r)) setRun((n) => n + 1)
    setRoute(r)
  }

  const navigate = (r: Route, opts: { replace?: boolean } = {}) => {
    const hash = toHash(r)
    scrolls.current.set(window.location.hash || '#/home', window.scrollY)
    if (opts.replace) window.history.replaceState(null, '', hash)
    else if (hash !== window.location.hash) window.history.pushState(null, '', hash)
    enter(r)
    window.scrollTo(0, 0)
  }

  /** Changes the address without a new history entry (e.g. the materials chosen in Compare). */
  const replaceView = useCallback((v: LibraryView) => {
    const r: Route = { page: 'library', view: v }
    const hash = toHash(r)
    if (hash === window.location.hash) return
    window.history.replaceState(null, '', hash)
    routeRef.current = r
  }, [])

  useEffect(() => {
    const onPop = () => {
      const current = routeRef.current
      let next = parseHash(window.location.hash)
      const asks = isQuiz(current) || (current.page === 'mock' && mockRunning.current)
      if (asks && toHash(next) !== toHash(current) && !window.confirm(LEAVE_QUIZ)) {
        // Stay: put the lesson's address back.
        window.history.pushState(null, '', toHash(current))
        return
      }
      if (next.page === 'results' && !resultsRef.current) {
        next = { page: 'home' }
        window.history.replaceState(null, '', '#/home')
      }
      canonicalize(next)
      if (tabOf(next)) setOrigin(next)
      if (isQuiz(next)) setRun((n) => n + 1)
      setRoute(next)
      const y = scrolls.current.get(window.location.hash) ?? 0
      window.requestAnimationFrame(() => window.scrollTo(0, y))
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const goTab = (t: Tab) =>
    navigate(
      t === 'library'
        ? { page: 'library', view: { kind: 'topics' } }
        : t === 'tools'
          ? { page: 'library', view: { kind: 'tools' } }
          : t === 'cases'
            ? { page: 'library', view: { kind: 'cases' } }
            : { page: t },
    )
  const openLibrary = (view: LibraryView) => navigate({ page: 'library', view })
  const backToOrigin = () => navigate(origin, { replace: true })
  const toHome = () => navigate({ page: 'home' })

  /** First time on a skill: read the lesson, then practice. Afterwards: straight to practice. */
  const start = (nodeId: string) => {
    const firstTime = (progress.ranks[nodeId] ?? 0) === 0 && !progress.lastPlayed[nodeId]
    navigate(firstTime && hasLesson.has(nodeId) ? { page: 'learn', nodeId, practice: true } : { page: 'practice', nodeId })
  }
  const practice = (nodeId: string) => navigate({ page: 'practice', nodeId })
  const openCourses = () => navigate({ page: 'courses' })
  const openCourse = (id: string) => navigate({ page: 'course', id })
  const exam = (courseId: string) => navigate({ page: 'exam', courseId })
  const sheet = (courseId: string) => navigate({ page: 'sheet', courseId })
  const mock = (courseId: string) => navigate({ page: 'mock', courseId })

  const toggleMyCourse = (id: string) => updateProgress(toggleCourse(progress, id))
  const review = () => navigate({ page: 'review' })
  const read = (nodeId: string) => navigate({ page: 'learn', nodeId, practice: false })

  const showResults = (r: ResultsState) => {
    setResults(r)
    navigate({ page: 'results' }, { replace: true })
  }

  // ---------------------------------------------------------------------------

  const changeSettings = (next: Settings) => {
    setSettings(next)
    saveSettings(next)
    applySettings(next)
  }

  const closeToast = useCallback(() => setToast([]), [])

  // "/" opens search on keyboards (unless typing in a field).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (e.key === '/' && !searchOpen && !/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) && !el.isContentEditable) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [searchOpen])

  const recordTool = (t: ToolId) => {
    const next = recordToolUse(progress, t)
    if (next !== progress) updateProgress(next)
  }

  const openSearchResult = (t: SearchTarget) => {
    setSearchOpen(false)
    if (t.kind === 'course') openCourse(t.id)
    else if (t.kind === 'skill') {
      if (hasLesson.has(t.id)) read(t.id)
      else goTab('tree')
    } else openLibrary(t.view)
  }

  const finishWelcome = (choice: { courses: string[]; goal: DailyGoal } | null) => {
    try {
      localStorage.setItem(WELCOME_KEY, '1')
    } catch {
      // Not critical: the welcome may show again next time.
    }
    setWelcome(false)
    if (choice) {
      let next = setDailyGoal(progress, choice.goal)
      for (const id of choice.courses) next = toggleCourse(next, id)
      updateProgress(next)
    }
  }

  const overlay = (
    <>
      {welcome && route.page === 'home' && (
        <Suspense fallback={null}>
          <Welcome onDone={finishWelcome} />
        </Suspense>
      )}
      <button type="button" className="skip-link" onClick={() => focusPageHeading()}>
        Skip to content
      </button>
      <BadgeToast badges={toast} onClose={closeToast} />
      {searchOpen && (
        <ErrorBoundary onHome={() => setSearchOpen(false)}>
          <Suspense fallback={null}>
            <SearchPanel onClose={() => setSearchOpen(false)} onOpen={openSearchResult} />
          </Suspense>
        </ErrorBoundary>
      )}
    </>
  )

  const notFound = (path: string) => <NotFound path={path} onHome={toHome} onLibrary={() => openLibrary({ kind: 'topics' })} />

  /** Full-screen pages (lessons, questions, results) have no header. */
  const fullScreen = (): React.ReactNode | null => {
    if (route.page === 'learn') {
      const node = nodeById.get(route.nodeId)
      if (!node || !hasLesson.has(node.id)) return notFound(toHash(route).slice(1))
      const thenPractice = route.practice && playable.has(node.id)
      return (
        <WithBank onHome={toHome}>
          {(bank) => (
            <LessonReader
              key={node.id}
              node={node}
              lesson={bank.lessons[node.id]}
              finishLabel={thenPractice ? 'Start practice' : 'Done'}
              onFinish={() => (thenPractice ? navigate({ page: 'practice', nodeId: node.id }, { replace: true }) : backToOrigin())}
              onQuit={backToOrigin}
            />
          )}
        </WithBank>
      )
    }

    if (route.page === 'practice') {
      const node = nodeById.get(route.nodeId)
      if (!node || !playable.has(node.id)) return notFound(toHash(route).slice(1))
      return (
        <WithBank onHome={toHome}>
          {(bank) => (
            <QuizRun
              key={`practice-${node.id}-${run}`}
              label={node.title}
              pick={() => buildLesson(bank.questions, node.id)}
              onQuit={backToOrigin}
              onFinish={(questions, answers) => {
                const correct = answers.filter(Boolean).length
                const outcome = lessonOutcome(correct, answers.length, progress.ranks[node.id] ?? 0)
                const records: AnswerRecord[] = questions.map((q, i) => ({ questionId: q.id, nodeId: q.nodeId, correct: answers[i] }))
                const next = applyLesson(progress, node.id, outcome, answers, new Date(), records)
                updateProgress(next)
                showResults({
                  nodeId: node.id,
                  outcome,
                  levelBefore: levelInfo(progress.xp).level,
                  levelAfter: levelInfo(next.xp).level,
                  missed: questions.filter((_, i) => !answers[i]),
                })
              }}
            />
          )}
        </WithBank>
      )
    }

    if (route.page === 'review') {
      return (
        <WithBank onHome={toHome}>
          {(bank) => (
            <QuizRun
              key={`review-${run}`}
              label="Review mistakes"
              pick={() => buildReview(bank.questions, reviewOnly ?? progress.mistakes)}
              onQuit={backToOrigin}
              onFinish={(questions, answers) => {
                const records: AnswerRecord[] = questions.map((q, i) => ({ questionId: q.id, nodeId: q.nodeId, correct: answers[i] }))
                const correct = answers.filter(Boolean).length
                // Reviews never change ranks: score them as if already mastered, XP without the perfect bonus.
                const outcome = { ...lessonOutcome(correct, answers.length, 2), xp: correct * XP_PER_CORRECT }
                const next = applyReview(progress, records, outcome.xp)
                updateProgress(next)
                setReviewOnly(null)
                showResults({
                  nodeId: null,
                  outcome,
                  levelBefore: levelInfo(progress.xp).level,
                  levelAfter: levelInfo(next.xp).level,
                  remaining: next.mistakes.length,
                  missed: questions.filter((_, i) => !answers[i]),
                })
              }}
            />
          )}
        </WithBank>
      )
    }

    if (route.page === 'exam') {
      const course = courseById.get(route.courseId)
      if (!course) return notFound(toHash(route).slice(1))
      return (
        <WithBank onHome={toHome}>
          {(bank) => (
            <QuizRun
              key={`exam-${course.id}-${run}`}
              label={`${course.code} exam practice`}
              pick={() => buildExam(bank.questions, course, progress.recent)}
              onQuit={backToOrigin}
              onFinish={(questions, answers) => {
                const records: AnswerRecord[] = questions.map((q, i) => ({ questionId: q.id, nodeId: q.nodeId, correct: answers[i] }))
                const correct = answers.filter(Boolean).length
                // Like reviews: XP for each right answer, ranks unchanged.
                const outcome = { ...lessonOutcome(correct, answers.length, 2), xp: correct * XP_PER_CORRECT }
                const next = applyExam(progress, records, outcome.xp)
                updateProgress(next)
                showResults({
                  nodeId: null,
                  examCourseId: course.id,
                  missed: questions.filter((_, i) => !answers[i]),
                  outcome,
                  levelBefore: levelInfo(progress.xp).level,
                  levelAfter: levelInfo(next.xp).level,
                })
              }}
            />
          )}
        </WithBank>
      )
    }

    if (route.page === 'mock') {
      const course = courseById.get(route.courseId)
      if (!course) return notFound(toHash(route).slice(1))
      return (
        <WithBank onHome={toHome}>
          {(bank) => (
            <Suspense fallback={<Loading label="Preparing the mock exam…" />}>
              <MockExam
                course={course}
                questions={bank.questions}
                history={progress.mocks[course.id] ?? []}
                onRunning={setMockRunning}
                onSubmit={(records) => {
                  const correct = records.filter((r) => r.correct).length
                  updateProgress(applyMock(progress, course.id, records, correct * XP_PER_CORRECT))
                }}
                onCourse={() => openCourse(course.id)}
                onStart={start}
                onRead={read}
              />
            </Suspense>
          )}
        </WithBank>
      )
    }

    if (route.page === 'results' && results) {
      const node = results.nodeId ? (nodeById.get(results.nodeId) ?? null) : null
      const examCourse = results.examCourseId ? courseById.get(results.examCourseId) : undefined
      const remaining = results.remaining ?? 0
      const back = tabOf(origin)
      return (
        <Results
          title={node ? node.title : examCourse ? `${examCourse.code} exam practice` : 'Review mistakes'}
          note={
            node
              ? undefined
              : examCourse
                ? 'Exam practice earns XP and updates your skill accuracy, but does not change ranks. Wrong answers go to your mistakes list.'
              : remaining === 0
                ? 'All mistakes cleared. Nice work!'
                : `${remaining} question${remaining === 1 ? '' : 's'} left to review. Correct answers are removed from the list.`
          }
          outcome={results.outcome}
          levelUp={results.levelAfter > results.levelBefore ? results.levelAfter : null}
          onRetry={node ? () => practice(node.id) : examCourse ? () => exam(examCourse.id) : remaining > 0 ? review : undefined}
          onHome={backToOrigin}
          missed={results.missed}
          onPracticeMissed={
            results.missed?.length
              ? () => {
                  setReviewOnly(results.missed!.map((q) => q.id))
                  review()
                }
              : undefined
          }
          homeLabel={
            origin.page === 'course'
              ? 'Back to course'
              : origin.page === 'courses'
                ? 'Back to course paths'
                : back === 'tree'
              ? 'Back to tree'
              : back === 'library'
                ? 'Back to library'
                : back === 'tools'
                  ? 'Back to tools'
                  : back === 'cases'
                    ? 'Back to case studies'
                    : back === 'skills'
                      ? 'Back to my skills'
                      : 'Back to home'
          }
        />
      )
    }
    return null
  }

  const page = (): React.ReactNode => {
    switch (route.page) {
      case 'tree':
        return (
          <TreeScreen
            progress={progress}
            saveFailed={saveFailed}
            onStart={start}
            onRead={read}
            onReview={review}
            onOpenSettings={() => goTab('settings')}
            onCourses={openCourses}
          />
        )
      case 'courses':
      case 'course':
        if (route.page === 'course' && !courseById.has(route.id)) return notFound(toHash(route).slice(1))
        return (
          <Suspense fallback={<Loading label="Opening course paths…" />}>
            <CoursesScreen
              courseId={route.page === 'course' ? route.id : undefined}
              progress={progress}
              onTree={() => goTab('tree')}
              onCourses={openCourses}
              onCourse={openCourse}
              onToggle={toggleMyCourse}
              onStart={start}
              onRead={read}
              onExam={exam}
              onSheet={sheet}
              onMock={mock}
              onLibrary={openLibrary}
            />
          </Suspense>
        )
      case 'skills':
        return <SkillsScreen progress={progress} onPractice={start} onRead={read} onReview={review} />
      case 'settings':
        return (
          <SettingsScreen
            settings={settings}
            onSettings={changeSettings}
            progress={progress}
            onSetGoal={(g) => updateProgress(setDailyGoal(progress, g))}
            onImport={(json) => {
              try {
                const restored = parseProgress(json)
                updateProgress(restored)
                // A restore replaces the account copy too (a merge would bring the old progress back).
                void sync.replace(restored)
                return null
              } catch (e) {
                return e instanceof SyntaxError ? 'That file is not valid JSON.' : (e as Error).message
              }
            }}
            onReset={() => {
              const empty = emptyProgress()
              updateProgress(empty)
              void sync.replace(empty)
            }}
          />
        )
      case 'library':
        return (
          <Suspense fallback={<Loading label="Opening the Library…" />}>
            <LibraryScreen
              view={route.view}
              library={progress.library}
              onView={openLibrary}
              onReplace={replaceView}
              onHome={toHome}
              onToggle={(list, id) => updateProgress(toggleLibrary(progress, list, id))}
              onRead={read}
              casesDone={progress.cases}
              onCaseComplete={(id) => {
                const { progress: next, xp } = applyCase(progress, id)
                if (xp > 0) updateProgress(next)
                return xp
              }}
              toolsUsed={progress.stats.tools}
              onUseTool={recordTool}
            />
          </Suspense>
        )
      case 'sheet': {
        const course = courseById.get(route.courseId)
        if (!course) return notFound(toHash(route).slice(1))
        return (
          <WithBank onHome={toHome}>
            {(bank) => (
              <Suspense fallback={<Loading label="Making the cheat sheet…" />}>
                <CheatSheet course={course} lessons={bank.lessons} onBack={() => openCourse(course.id)} />
              </Suspense>
            )}
          </WithBank>
        )
      }
      case 'notfound':
        return notFound(route.path)
      default:
        return (
          <HomeScreen
            progress={progress}
            onStart={start}
            onReview={review}
            onSetGoal={(g) => updateProgress(setDailyGoal(progress, g))}
            onTab={goTab}
            onLibrary={openLibrary}
            onCourses={openCourses}
            onCourse={openCourse}
          />
        )
    }
  }

  const boundaryKey = route.page === 'results' ? 'results' : toHash(route)
  const full = fullScreen()
  if (full)
    return (
      <>
        {overlay}
        <ErrorBoundary key={boundaryKey} onHome={toHome}>
          <CrashTest />
          {full}
        </ErrorBoundary>
      </>
    )

  return (
    <>
      {overlay}
      <PlayerBar
        xp={progress.xp}
        streak={currentStreak(progress)}
        tab={tabOf(route) ?? tabOf(origin) ?? 'home'}
        onTab={goTab}
        onSearch={() => setSearchOpen(true)}
      />
      <ErrorBoundary key={boundaryKey} onHome={toHome}>
        <CrashTest />
        {page()}
      </ErrorBoundary>
      <BottomNav tab={tabOf(route) ?? tabOf(origin) ?? 'home'} onTab={goTab} />
    </>
  )
}

export default App
