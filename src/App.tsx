import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { lessons, nodes } from './content'
import type { Question } from './content'
import { buildLesson, buildReview } from './game/lesson'
import { levelInfo } from './game/levels'
import { applyLesson, applyReview, currentStreak, loadProgress, parseProgress, saveProgress, toggleLibrary, applyCase, setDailyGoal, emptyProgress, recordToolUse, markBadgesSeen } from './game/progress'
import type { ToolId } from './game/progress'
import { newBadges } from './game/achievements'
import type { Achievement } from './game/achievements'
import { applySettings, loadSettings, saveSettings } from './game/settings'
import type { Settings } from './game/settings'
import { SettingsScreen } from './screens/SettingsScreen'
import type { SearchTarget } from './screens/SearchPanel'
import { BadgeToast } from './ui/Badges'
import type { AnswerRecord, Progress } from './game/progress'
import { lessonOutcome, XP_PER_CORRECT } from './game/scoring'
import type { LessonOutcome } from './game/scoring'
import { HomeScreen } from './screens/HomeScreen'
import { Lesson } from './screens/Lesson'
import { LessonReader } from './screens/LessonReader'
import { Results } from './screens/Results'
import type { LibraryView } from './screens/LibraryScreen'
import { SkillsScreen } from './screens/SkillsScreen'
import { TreeScreen } from './screens/TreeScreen'
import { PlayerBar } from './ui/PlayerBar'
import type { Tab } from './ui/PlayerBar'

type Screen =
  | { name: 'home' }
  | { name: 'lesson'; nodeId: string; questions: Question[]; run: number }
  /** Practicing earlier mistakes from any skills. */
  | { name: 'review'; questions: Question[]; run: number }
  /** Reading a skill's lesson cards. `thenPractice`: continue into the questions afterwards. */
  | { name: 'learn'; nodeId: string; thenPractice: boolean }
  | {
      name: 'results'
      /** Skill node id, or null for a mistake review. */
      nodeId: string | null
      outcome: LessonOutcome
      levelBefore: number
      levelAfter: number
      remaining?: number
    }

// The Library is loaded on first open, to keep the main bundle small.
const LibraryScreen = lazy(() => import('./screens/LibraryScreen'))
// Search loads its index (all content) the first time it opens.
const SearchPanel = lazy(() => import('./screens/SearchPanel'))

let runCounter = 0

function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [tab, setTab] = useState<Tab>('home')
  const [libraryView, setLibraryView] = useState<LibraryView>({ kind: 'topics' })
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
  const [toast, setToast] = useState<Achievement[]>(initial.fresh)
  useEffect(() => {
    if (initial.fresh.length) saveProgress(initial.progress)
  }, [initial])

  /** Saves progress and announces any badges it newly earns. */
  const updateProgress = (value: Progress) => {
    const fresh = newBadges(value)
    const next = fresh.length ? markBadgesSeen(value, fresh.map((b) => b.id)) : value
    if (fresh.length) setToast(fresh)
    setProgress(next)
    setSaveFailed(!saveProgress(next))
  }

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

  // Keep the home scroll position when coming back from a lesson.
  const homeScroll = useRef(0)
  useEffect(() => {
    window.scrollTo(0, screen.name === 'home' ? homeScroll.current : 0)
  }, [screen])

  const switchTab = (t: Tab) => {
    homeScroll.current = 0
    setTab(t)
    window.scrollTo(0, 0)
  }

  const openLibrary = (v: LibraryView) => {
    setLibraryView(v)
    window.scrollTo(0, 0)
  }

  const practice = (nodeId: string) =>
    setScreen({ name: 'lesson', nodeId, questions: buildLesson(nodeId), run: ++runCounter })

  /** First time on a skill: read the lesson, then practice. Afterwards: straight to practice. */
  const start = (nodeId: string) => {
    if (screen.name === 'home') homeScroll.current = window.scrollY
    const firstTime = (progress.ranks[nodeId] ?? 0) === 0 && !progress.lastPlayed[nodeId]
    if (firstTime && lessons[nodeId]) setScreen({ name: 'learn', nodeId, thenPractice: true })
    else practice(nodeId)
  }

  const review = () => {
    if (screen.name === 'home') homeScroll.current = window.scrollY
    const qs = buildReview(progress.mistakes)
    if (qs.length) setScreen({ name: 'review', questions: qs, run: ++runCounter })
  }

  const read = (nodeId: string) => {
    if (screen.name === 'home') homeScroll.current = window.scrollY
    setScreen({ name: 'learn', nodeId, thenPractice: false })
  }
  const toHome = () => setScreen({ name: 'home' })

  const openSearchResult = (t: SearchTarget) => {
    setSearchOpen(false)
    if (t.kind === 'skill') {
      if (lessons[t.id]) read(t.id)
      else {
        setScreen({ name: 'home' })
        switchTab('tree')
      }
    } else {
      setScreen({ name: 'home' })
      setLibraryView(t.view)
      switchTab('library')
    }
  }

  const overlay = (
    <>
      <BadgeToast badges={toast} onClose={closeToast} />
      {searchOpen && (
        <Suspense fallback={null}>
          <SearchPanel onClose={() => setSearchOpen(false)} onOpen={openSearchResult} />
        </Suspense>
      )}
    </>
  )

  if (screen.name === 'learn') {
    const node = nodes.find((n) => n.id === screen.nodeId)!
    return (
      <>
      {overlay}
      <LessonReader
        key={node.id}
        node={node}
        lesson={lessons[node.id]}
        finishLabel={screen.thenPractice ? 'Start practice' : 'Done'}
        onFinish={() => (screen.thenPractice ? practice(node.id) : toHome())}
        onQuit={toHome}
      />
      </>
    )
  }

  if (screen.name === 'lesson') {
    const node = nodes.find((n) => n.id === screen.nodeId)!
    return (
      <>
      {overlay}
      <Lesson
        key={screen.run}
        label={node.title}
        questions={screen.questions}
        onQuit={toHome}
        onFinish={(answers) => {
          const correct = answers.filter(Boolean).length
          const outcome = lessonOutcome(correct, answers.length, progress.ranks[node.id] ?? 0)
          const records: AnswerRecord[] = screen.questions.map((q, i) => ({ questionId: q.id, nodeId: q.nodeId, correct: answers[i] }))
          const next = applyLesson(progress, node.id, outcome, answers, new Date(), records)
          updateProgress(next)
          setScreen({
            name: 'results',
            nodeId: node.id,
            outcome,
            levelBefore: levelInfo(progress.xp).level,
            levelAfter: levelInfo(next.xp).level,
          })
        }}
      />
      </>
    )
  }

  if (screen.name === 'review') {
    return (
      <>
      {overlay}
      <Lesson
        key={screen.run}
        label="Review mistakes"
        questions={screen.questions}
        onQuit={toHome}
        onFinish={(answers) => {
          const records: AnswerRecord[] = screen.questions.map((q, i) => ({ questionId: q.id, nodeId: q.nodeId, correct: answers[i] }))
          const correct = answers.filter(Boolean).length
          // Reviews never change ranks: score them as if already mastered, XP without the perfect bonus.
          const outcome = { ...lessonOutcome(correct, answers.length, 2), xp: correct * XP_PER_CORRECT }
          const next = applyReview(progress, records, outcome.xp)
          updateProgress(next)
          setScreen({
            name: 'results',
            nodeId: null,
            outcome,
            levelBefore: levelInfo(progress.xp).level,
            levelAfter: levelInfo(next.xp).level,
            remaining: next.mistakes.length,
          })
        }}
      />
      </>
    )
  }

  if (screen.name === 'results') {
    const node = screen.nodeId ? nodes.find((n) => n.id === screen.nodeId)! : null
    const remaining = screen.remaining ?? 0
    return (
      <>
      {overlay}
      <Results
        title={node ? node.title : 'Review mistakes'}
        note={
          node
            ? undefined
            : remaining === 0
              ? 'All mistakes cleared. Nice work!'
              : `${remaining} question${remaining === 1 ? '' : 's'} left to review. Correct answers are removed from the list.`
        }
        outcome={screen.outcome}
        levelUp={screen.levelAfter > screen.levelBefore ? screen.levelAfter : null}
        onRetry={node ? () => practice(node.id) : remaining > 0 ? review : undefined}
        onHome={toHome}
        homeLabel={tab === 'home' || tab === 'settings' ? 'Back to home' : tab === 'tree' ? 'Back to tree' : tab === 'library' ? 'Back to library' : 'Back to my skills'}
      />
      </>
    )
  }

  return (
    <>
      {overlay}
      <PlayerBar xp={progress.xp} streak={currentStreak(progress)} tab={tab} onTab={switchTab} onSearch={() => setSearchOpen(true)} />
      {tab === 'home' ? (
        <HomeScreen
          progress={progress}
          onStart={start}
          onReview={review}
          onSetGoal={(g) => updateProgress(setDailyGoal(progress, g))}
          onTab={switchTab}
          onLibrary={(v) => {
            setLibraryView(v)
            switchTab('library')
          }}
        />
      ) : tab === 'tree' ? (
        <TreeScreen
          progress={progress}
          saveFailed={saveFailed}
          onStart={start}
          onRead={read}
          onReview={review}
          onOpenSettings={() => switchTab('settings')}
        />
      ) : tab === 'settings' ? (
        <SettingsScreen
          settings={settings}
          onSettings={changeSettings}
          progress={progress}
          onSetGoal={(g) => updateProgress(setDailyGoal(progress, g))}
          onImport={(json) => {
            try {
              updateProgress(parseProgress(json))
              return null
            } catch (e) {
              return e instanceof SyntaxError ? 'That file is not valid JSON.' : (e as Error).message
            }
          }}
          onReset={() => updateProgress(emptyProgress())}
        />
      ) : tab === 'library' ? (
        <Suspense fallback={<main className="library"><p className="skills-intro">Opening the Library…</p></main>}>
          <LibraryScreen
            view={libraryView}
            library={progress.library}
            onView={openLibrary}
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
      ) : (
        <SkillsScreen progress={progress} onPractice={start} onRead={read} onReview={review} />
      )}
    </>
  )
}

export default App
