import { lazy, Suspense } from 'react'
import { branches } from '../content'
import { layerProgress } from '../game/home'
import type { Progress } from '../game/progress'
import type { LibraryView } from './LibraryScreen'

// Library and case study counts need the Library data, which is loaded separately.
const HomeExtras = lazy(() => import('./HomeExtras'))

const LAYERS: { layer: string; title: string }[] = [
  { layer: 'root', title: 'Foundations' },
  { layer: 'core', title: 'Core' },
  { layer: 'discipline', title: 'Disciplines' },
  { layer: 'application', title: 'Applications' },
]

/** Skills learned per tree layer, plus chapters read and cases finished (on My skills). */
export function ProgressOverview({ progress, onLibrary }: { progress: Progress; onLibrary: (view: LibraryView) => void }) {
  const layers = layerProgress(progress, branches)
  return (
    <section className="home-section" aria-labelledby="progress-overview">
      <h2 className="section-title" id="progress-overview">
        Progress
      </h2>
      <div className="home-stats">
        {LAYERS.map(({ layer, title }) => {
          const l = layers[layer]
          return (
            <div key={layer} className="home-stat">
              <span className="home-stat-label">{title}</span>
              <span className="home-stat-value">
                {l.learned}/{l.total}
                <small>learned · {l.mastered} mastered</small>
              </span>
              <span className="home-bar" aria-hidden="true">
                <span style={{ width: `${(l.learned / l.total) * 100}%` }} />
              </span>
            </div>
          )
        })}
        <Suspense fallback={null}>
          <HomeExtras part="stats" progress={progress} onLibrary={onLibrary} />
        </Suspense>
      </div>
    </section>
  )
}
