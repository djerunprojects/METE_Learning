import { useMemo, useState } from 'react'
import { LESSON_NODES, nodes } from '../content'
import { courseById, courses } from '../content/courses'
import type { Course } from '../content/courses'
import { caseStudies } from '../content/library/cases'
import { courseProgress, nextCourseSkill } from '../game/courses'
import type { Progress } from '../game/progress'
import { nodeStatus } from '../game/unlock'
import { Icon } from '../ui/Icon'
import { RankPips } from '../ui/RankPips'
import { RichText } from '../ui/RichText'
import { ViewSwitch } from '../ui/ViewSwitch'
import type { LibraryView } from './LibraryScreen'
import { TOOLS } from './toolsList'

const nodeById = new Map(nodes.map((n) => [n.id, n]))
const hasLesson = new Set(LESSON_NODES)

export interface CourseActions {
  progress: Progress
  onTree: () => void
  onCourses: () => void
  onCourse: (id: string) => void
  onToggle: (id: string) => void
  onStart: (nodeId: string) => void
  onRead: (nodeId: string) => void
  onExam: (courseId: string) => void
  onSheet: (courseId: string) => void
  onMock: (courseId: string) => void
  onLibrary: (view: LibraryView) => void
}

const UNOFFICIAL = 'Unofficial study paths, not affiliated with METU. Course codes, names and contents follow the department’s course catalog.'

function ProgressLine({ course, progress }: { course: Course; progress: Progress }) {
  const p = courseProgress(course, progress.ranks)
  return (
    <>
      <span className="home-bar" aria-hidden="true">
        <span style={{ width: `${(p.learned / p.total) * 100}%` }} />
      </span>
      <span className="course-count">
        {p.learned}/{p.total} skills learned · {p.mastered} mastered
      </span>
    </>
  )
}

function MyCourseButton({ id, progress, onToggle, compact = false }: { id: string; progress: Progress; onToggle: (id: string) => void; compact?: boolean }) {
  const mine = progress.courses.includes(id)
  const code = courseById.get(id)?.code ?? id
  return (
    <button
      type="button"
      className={`secondary course-mine${mine ? ' is-on' : ''}${compact ? ' is-compact' : ''}`}
      aria-pressed={mine}
      aria-label={compact ? `${code} in My courses` : undefined}
      onClick={() => onToggle(id)}
    >
      <Icon name={mine ? 'check' : 'bookmark'} size={18} />
      {!compact && (mine ? 'In my courses' : 'Add to my courses')}
    </button>
  )
}

function CourseCard({ course, a }: { course: Course; a: CourseActions }) {
  const kicker = course.kind === 'must' ? `${course.code} · Semester ${course.semester}` : `${course.code} · Elective`
  return (
    <li className="course-card">
      <button type="button" className="course-open" onClick={() => a.onCourse(course.id)}>
        <span className="lesson-branch">{kicker}</span>
        <span className="topic-name">{course.name}</span>
        <ProgressLine course={course} progress={a.progress} />
      </button>
      <MyCourseButton id={course.id} progress={a.progress} onToggle={a.onToggle} compact />
    </li>
  )
}

const SECTIONS: { id: string; title: string; filter: (c: Course) => boolean }[] = [
  { id: 'y1', title: 'Year 1', filter: (c) => c.kind === 'must' && c.year === 1 },
  { id: 'y2', title: 'Year 2', filter: (c) => c.kind === 'must' && c.year === 2 },
  { id: 'y3', title: 'Year 3', filter: (c) => c.kind === 'must' && c.year === 3 },
  { id: 'y4', title: 'Year 4', filter: (c) => c.kind === 'must' && c.year === 4 },
  { id: 'el', title: 'Technical electives', filter: (c) => c.kind === 'elective' },
]

/** All course paths, by year, with a filter for "My courses" and a search box. */
export function CourseList(a: CourseActions) {
  const [show, setShow] = useState<'all' | 'mine'>('all')
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase().replace(/\s+/g, ' ')
  const visible = courses.filter(
    (c) =>
      (show === 'all' || a.progress.courses.includes(c.id)) &&
      (!q || `${c.code} ${c.code.replace(' ', '')} ${c.name}`.toLowerCase().includes(q)),
  )

  return (
    <main className="tree courses">
      <div className="tree-intro">
        <ViewSwitch current="courses" onTree={a.onTree} onCourses={a.onCourses} />
        <h1>Course paths</h1>
        <p>
          The materials courses of the METU Metallurgical and Materials Engineering program, each linked to the skills that cover
          it. Mark the courses you are taking to follow them on Home. Skills on a course page can be studied even while they are
          still locked in the tree.
        </p>
        <p className="course-note">{UNOFFICIAL}</p>
      </div>

      <div className="skills-toolbar course-toolbar">
        <div className="segmented" role="radiogroup" aria-label="Show courses">
          <button type="button" role="radio" aria-checked={show === 'all'} className={show === 'all' ? 'is-active' : ''} onClick={() => setShow('all')}>
            All courses
          </button>
          <button type="button" role="radio" aria-checked={show === 'mine'} className={show === 'mine' ? 'is-active' : ''} onClick={() => setShow('mine')}>
            My courses ({a.progress.courses.length})
          </button>
        </div>
        <label className="course-search">
          <span className="sr-only">Find a course</span>
          <input
            type="search"
            className="library-search"
            placeholder="Find a course, e.g. 303 or corrosion"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      {visible.length === 0 && (
        <p className="home-muted course-empty">
          {show === 'mine' && a.progress.courses.length === 0
            ? 'No courses yet. Tap the bookmark on a course to add it to My courses.'
            : 'No courses match your search.'}
        </p>
      )}

      {SECTIONS.map((s) => {
        const list = visible.filter(s.filter).sort((x, y) => (x.semester ?? 9) - (y.semester ?? 9) || x.code.localeCompare(y.code))
        if (!list.length) return null
        return (
          <section key={s.id} className="course-section" aria-labelledby={`courses-${s.id}`}>
            <h2 className="section-title" id={`courses-${s.id}`}>
              {s.title}
            </h2>
            <ul className="course-grid">
              {list.map((c) => (
                <CourseCard key={c.id} course={c} a={a} />
              ))}
            </ul>
          </section>
        )
      })}
    </main>
  )
}

function MockHistory({ list }: { list: { correct: number; total: number }[] }) {
  if (!list.length) return null
  const p = (r: { correct: number; total: number }) => Math.round((100 * r.correct) / r.total)
  return (
    <p className="course-mocks">
      <Icon name="award" size={18} /> Mock exams: best {Math.max(...list.map(p))}% · last {p(list[list.length - 1])}% · {list.length} taken
    </p>
  )
}

const STATUS_LABEL = { locked: 'Locked in the tree', available: 'Ready', learned: 'Learned', mastered: 'Mastered' } as const

/** One course: its skills in study order, exam practice and related reading. */
export function CoursePage({ course, a }: { course: Course; a: CourseActions }) {
  const ranks = a.progress.ranks
  const next = nextCourseSkill(course, ranks)
  const nextNode = next ? nodeById.get(next.nodeId) : undefined
  const tools = TOOLS.filter((t) => course.skills.includes(t.chapter))
  const cases = useMemo(() => caseStudies.filter((c) => c.chapters.some((ch) => course.skills.includes(ch))).slice(0, 4), [course])
  const where = course.kind === 'must' ? `Year ${course.year}, semester ${course.semester} · Must course` : 'Year 4 · Technical elective'

  return (
    <main className="tree courses course-page">
      <button type="button" className="link-button back-link" onClick={a.onCourses}>
        <Icon name="chevron-left" size={18} /> Course paths
      </button>
      <p className="lesson-branch">
        {course.code} · {where}
      </p>
      <h1>{course.name}</h1>

      <div className="course-layout">
        <div className="course-main">
          <p className="course-summary">{course.summary}</p>
          <div className="course-progress">
            <ProgressLine course={course} progress={a.progress} />
          </div>
          <div className="home-actions">
            {nextNode && next && (
              <button type="button" className="primary" onClick={() => a.onStart(nextNode.id)}>
                <Icon name="play" size={18} />
                <span>
                  {next.reason === 'start' ? 'Start' : 'Practice'}: <RichText text={nextNode.title} />
                </span>
              </button>
            )}
            <button type="button" className="secondary" onClick={() => a.onExam(course.id)}>
              <Icon name="clipboard" size={18} /> Exam practice
            </button>
            <button type="button" className="secondary" onClick={() => a.onMock(course.id)}>
              <Icon name="award" size={18} /> Mock exam
            </button>
            <button type="button" className="secondary" onClick={() => a.onSheet(course.id)}>
              <Icon name="book" size={18} /> Cheat sheet
            </button>
            <MyCourseButton id={course.id} progress={a.progress} onToggle={a.onToggle} />
          </div>
          <p className="home-muted course-hint">
            Exam practice: 15 questions with instant feedback, more from your weaker skills. Mock exam: 20 to 40 questions under exam
            conditions, scored at the end. Both earn XP without changing ranks.
          </p>
          <MockHistory list={a.progress.mocks[course.id] ?? []} />

          <section className="course-section" aria-labelledby="course-skills">
            <h2 className="section-title" id="course-skills">
              Skills in this course
            </h2>
            <ol className="course-skills">
              {course.skills.map((id, i) => {
                const node = nodeById.get(id)!
                const status = nodeStatus(node, ranks)
                const rank = ranks[id] ?? 0
                return (
                  <li key={id} className={`course-skill status-${status}`}>
                    <span className="course-skill-num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="course-skill-body">
                      <span className="course-skill-title">
                        <RichText text={node.title} />
                      </span>
                      <span className="course-skill-status">
                        <RankPips rank={rank} /> {STATUS_LABEL[status]}
                      </span>
                    </span>
                    <span className="course-skill-actions">
                      {hasLesson.has(id) && (
                        <button type="button" className="secondary" onClick={() => a.onRead(id)} aria-label={`Read the lesson: ${node.title}`}>
                          <Icon name="book" size={18} /> Read
                        </button>
                      )}
                      <button type="button" className="primary" onClick={() => a.onStart(id)} aria-label={`${rank === 0 ? 'Start' : 'Practice'}: ${node.title}`}>
                        <Icon name="play" size={18} /> {rank === 0 ? 'Start' : 'Practice'}
                      </button>
                    </span>
                  </li>
                )
              })}
            </ol>
          </section>
        </div>

        <aside className="course-side" aria-label="Related reading">
          <section className="course-section" aria-labelledby="course-library">
            <h2 className="section-title" id="course-library">
              In the Library
            </h2>
            <ul className="course-links">
              {course.skills.map((id) => (
                <li key={id}>
                  <button type="button" className="link-button" onClick={() => a.onLibrary({ kind: 'chapter', id })}>
                    <Icon name="book" size={16} /> <RichText text={nodeById.get(id)!.title} />
                  </button>
                </li>
              ))}
            </ul>
          </section>
          {tools.length > 0 && (
            <section className="course-section" aria-labelledby="course-tools">
              <h2 className="section-title" id="course-tools">
                Tools
              </h2>
              <ul className="course-links">
                {tools.map((t) => (
                  <li key={t.id}>
                    <button type="button" className="link-button" onClick={() => a.onLibrary(t.view)}>
                      <Icon name={t.icon} size={16} /> {t.title}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {cases.length > 0 && (
            <section className="course-section" aria-labelledby="course-cases">
              <h2 className="section-title" id="course-cases">
                Case studies
              </h2>
              <ul className="course-links">
                {cases.map((c) => (
                  <li key={c.id}>
                    <button type="button" className="link-button" onClick={() => a.onLibrary({ kind: 'case', id: c.id })}>
                      <Icon name="help" size={16} /> {c.title}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
      <p className="course-note">{UNOFFICIAL}</p>
    </main>
  )
}

/** The lazy-loaded screen for #/courses and #/courses/<id>. */
export default function CoursesScreen({ courseId, ...a }: CourseActions & { courseId?: string }) {
  if (!courseId) return <CourseList {...a} />
  const course = courseById.get(courseId)
  if (!course) return null
  return <CoursePage course={course} a={a} />
}
