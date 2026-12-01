import { useState } from 'react'
import { libraryEntries, topicById } from '../content/library'
import { caseStudies } from '../content/library/cases'
import { materials } from '../content/library/materials'
import { papers } from '../content/library/papers'
import { dayKey } from '../game/progress'
import type { Progress } from '../game/progress'
import { pickForDay } from '../game/home'
import { Icon } from '../ui/Icon'
import { RichText } from '../ui/RichText'
import { loadLastChapter } from '../ui/lastChapter'
import type { LibraryView } from './LibraryScreen'

/**
 * Home page parts that need the Library data (loaded separately):
 * `stats` adds chapters read and cases finished to the progress row; `picks` shows today's picks.
 */
export default function HomeExtras({
  part,
  progress,
  onLibrary,
}: {
  part: 'stats' | 'picks'
  progress: Progress
  onLibrary: (view: LibraryView) => void
}) {
  const [day] = useState(() => dayKey(new Date()))
  const [lastId] = useState(loadLastChapter)
  const read = new Set(progress.library.read)

  if (part === 'stats') {
    const readCount = libraryEntries.filter((e) => read.has(e.id)).length
    const casesDone = caseStudies.filter((c) => progress.cases.includes(c.id)).length
    return (
      <>
        <div className="home-stat">
          <span className="home-stat-label">Library</span>
          <span className="home-stat-value">
            {readCount}/{libraryEntries.length}
            <small>chapters read</small>
          </span>
          <span className="home-bar" aria-hidden="true">
            <span style={{ width: `${(readCount / libraryEntries.length) * 100}%` }} />
          </span>
        </div>
        <div className="home-stat">
          <span className="home-stat-label">Case studies</span>
          <span className="home-stat-value">
            {casesDone}/{caseStudies.length}
            <small>finished</small>
          </span>
          <span className="home-bar" aria-hidden="true">
            <span style={{ width: `${(casesDone / caseStudies.length) * 100}%` }} />
          </span>
        </div>
      </>
    )
  }

  const chapter = pickForDay(libraryEntries, day, 'chapter', (e) => read.has(e.id) || e.id === lastId)
  const material = pickForDay(materials, day, 'material')
  const paper = pickForDay(papers, day, 'paper')
  const study = pickForDay(caseStudies, day, 'case', (c) => progress.cases.includes(c.id))

  // A chapter opened but not finished comes first, as "Continue reading".
  const last = lastId && !read.has(lastId) ? libraryEntries.find((e) => e.id === lastId) : undefined
  const resume = last
    ? [
        {
          kicker: 'Continue reading',
          title: last.title,
          text: last.summary,
          icon: 'bookmark',
          action: 'Continue',
          open: () => onLibrary({ kind: 'chapter', id: last.id }),
        },
      ]
    : []
  const picks = [
    ...resume,
    {
      kicker: `Chapter · ${topicById.get(chapter.topicId)?.name ?? ''}`,
      title: chapter.title,
      text: chapter.summary,
      icon: 'book',
      action: 'Read',
      open: () => onLibrary({ kind: 'chapter', id: chapter.id }),
    },
    {
      kicker: `Material · ${material.group}`,
      title: material.name,
      text: material.why,
      icon: 'target',
      action: 'Open',
      open: () => onLibrary({ kind: 'material', id: material.id }),
    },
    {
      kicker: `Paper · ${paper.year}`,
      title: paper.title,
      text: paper.summary,
      icon: 'external',
      action: 'See in Papers',
      open: () => onLibrary({ kind: 'papers' }),
    },
    {
      kicker: `Case study · ${study.kind === 'failure' ? 'Failure investigation' : 'Material selection'}`,
      title: study.title,
      text: study.summary,
      icon: 'help',
      action: progress.cases.includes(study.id) ? 'Play again' : 'Solve (+30 XP)',
      open: () => onLibrary({ kind: 'case', id: study.id }),
    },
  ]

  return (
    <section className="home-section" aria-labelledby="home-picks">
      <h2 className="section-title" id="home-picks">
        Today's picks
      </h2>
      <ul className="home-picks">
        {picks.map((p) => (
          <li key={p.kicker}>
            <button type="button" className="home-pick" onClick={p.open}>
              <span className="lesson-branch">
                <Icon name={p.icon} size={14} /> {p.kicker}
              </span>
              <span className="home-pick-title">
                <RichText text={p.title} />
              </span>
              <span className="home-pick-text">
                <RichText text={p.text} />
              </span>
              <span className="topic-count">
                {p.action} <Icon name="arrow-right" size={16} />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
