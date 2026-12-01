import { useEffect, useState } from 'react'
import { coolingRate, depthTo, hardness, MAX_DISTANCE, STEELS, steelById } from '../../game/jominy'
import { Icon } from '../../ui/Icon'
import { BackLink } from './MaterialTools'
import { useWidth } from './useWidth'
import { ChartFrame } from './ChartFrame'

const PAD = { left: 56, right: 16, top: 16, bottom: 46 }
const H_MIN = 15
const H_MAX = 70
const STYLES = ['solid', 'dashed', 'dotted'] as const
const MAX_PICKED = 3

export function JominyTool({ onBack, onOpenChapter, onUse }: { onBack: () => void; onOpenChapter: (id: string) => void; onUse: () => void }) {
  const [picked, setPicked] = useState<string[]>(['1040', '4140', '4340'])
  const [dist, setDist] = useState(10)
  const [target, setTarget] = useState(45)
  const [boxRef, width] = useWidth<HTMLDivElement>()
  useEffect(onUse, [onUse])

  const steels = picked.map((id) => steelById.get(id)!)
  const height = Math.round(Math.min(480, Math.max(300, width * 0.58)))
  const sx = (d: number) => PAD.left + (d / MAX_DISTANCE) * (width - PAD.left - PAD.right)
  const sy = (h: number) => PAD.top + ((H_MAX - h) / (H_MAX - H_MIN)) * (height - PAD.top - PAD.bottom)
  const curve = (id: string) =>
    Array.from({ length: 101 }, (_, i) => (i * MAX_DISTANCE) / 100)
      .map((d) => `${sx(d).toFixed(1)},${sy(hardness(steelById.get(id)!, d)).toFixed(1)}`)
      .join(' ')
  const toggle = (id: string) =>
    setPicked((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : cur.length >= MAX_PICKED ? [...cur.slice(1), id] : [...cur, id]))

  return (
    <main className="library tool-page tool-wide">
      <BackLink label="Tools" onBack={onBack} />
      <h1>Jominy hardenability explorer</h1>
      <p className="skills-intro">
        In the Jominy test a hot steel bar is quenched with water at one end only, so every point along it cools at a different rate. Hardness
        against distance shows how deep a steel can harden: its hardenability.
      </p>

      <div className="explorer-layout">
        <ChartFrame>
          <div className="chart-box" ref={boxRef}>
            <svg
              className="phase-svg ttt-svg"
              width={width}
              height={height}
              role="img"
              aria-label={`Jominy curves for ${picked.join(', ')}. At ${dist} mm: ${steels.map((s) => `${s.name} ${Math.round(hardness(s, dist))} HRC`).join(', ')}.`}
            >
              {[0, 10, 20, 30, 40, 50].map((d) => (
                <g key={`x${d}`}>
                  <line className="grid" x1={sx(d)} x2={sx(d)} y1={PAD.top} y2={height - PAD.bottom} />
                  <text className="tick" x={sx(d)} y={height - PAD.bottom + 18} textAnchor="middle">
                    {d}
                  </text>
                </g>
              ))}
              {[20, 30, 40, 50, 60, 70].map((h) => (
                <g key={`y${h}`}>
                  <line className="grid" x1={PAD.left} x2={width - PAD.right} y1={sy(h)} y2={sy(h)} />
                  <text className="tick" x={PAD.left - 6} y={sy(h) + 4} textAnchor="end">
                    {h}
                  </text>
                </g>
              ))}
              <rect className="frame" x={PAD.left} y={PAD.top} width={width - PAD.left - PAD.right} height={height - PAD.top - PAD.bottom} />
              <text className="axis-label" x={(PAD.left + width - PAD.right) / 2} y={height - 8} textAnchor="middle">
                Distance from the quenched end (mm)
              </text>
              <text className="axis-label" transform={`translate(14 ${(PAD.top + height - PAD.bottom) / 2}) rotate(-90)`} textAnchor="middle">
                Hardness (HRC)
              </text>
              <line className="phase-line is-dashed" x1={PAD.left} x2={width - PAD.right} y1={sy(target)} y2={sy(target)} />
              <text className="field-label small" x={width - PAD.right - 6} y={sy(target) - 6} textAnchor="end">
                Required {target} HRC
              </text>
              <line className="phase-line is-dashed" x1={sx(dist)} x2={sx(dist)} y1={PAD.top} y2={height - PAD.bottom} />
              {picked.map((id, i) => (
                <g key={id} className={`curve curve-${i + 1}`}>
                  <polyline className={`curve-line is-${STYLES[i]}`} points={curve(id)} />
                  <circle className="curve-point" cx={sx(dist)} cy={sy(hardness(steelById.get(id)!, dist))} r={5} />
                </g>
              ))}
            </svg>
          </div>
          <ul className="chart-legend" aria-label="Legend">
            {steels.map((s, i) => (
              <li key={s.id}>
                <svg width="34" height="12" aria-hidden="true" className={`curve curve-${i + 1}`}>
                  <line className={`curve-line is-${STYLES[i]}`} x1="1" x2="33" y1="6" y2="6" />
                </svg>
                {s.name} ({STYLES[i]} line)
              </li>
            ))}
          </ul>

          <div className="explorer-sliders">
            <fieldset className="tool-fieldset">
              <legend>Steels (up to {MAX_PICKED})</legend>
              <div className="tool-checks">
                {STEELS.map((s) => (
                  <label key={s.id} className="tool-check">
                    <input type="checkbox" checked={picked.includes(s.id)} onChange={() => toggle(s.id)} />
                    <span>
                      <strong>{s.name}</strong> {s.note}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="tool-label tool-range">
              <span>
                Distance: <strong>{dist}</strong> mm
              </span>
              <input type="range" min={0} max={MAX_DISTANCE} step={1} value={dist} onChange={(e) => setDist(Number(e.target.value))} aria-valuetext={`${dist} millimeters`} />
            </label>
            <label className="tool-label tool-range">
              <span>
                Required hardness: <strong>{target}</strong> HRC
              </span>
              <input type="range" min={25} max={60} step={1} value={target} onChange={(e) => setTarget(Number(e.target.value))} />
            </label>
          </div>
        </ChartFrame>

        <aside className="explorer-panel" aria-live="polite">
          <section className="compare-card">
            <span className="lesson-branch">At {dist} mm from the quenched end</span>
            <h2>Cooling rate about {Math.round(coolingRate(dist))} °C/s</h2>
            <dl className="ss-facts is-stacked">
              {steels.map((s) => {
                const depth = depthTo(s, target)
                return (
                  <div key={s.id} className="ss-fact-group">
                    <dt>{s.name}</dt>
                    <dd>
                      {Math.round(hardness(s, dist))} HRC · stays above {target} HRC{' '}
                      {depth === 0 ? 'nowhere' : depth === null ? `for all ${MAX_DISTANCE} mm` : `to ${depth.toFixed(1)} mm`}
                    </dd>
                  </div>
                )
              })}
            </dl>
            <p className="phase-explain">
              <strong>Carbon sets how hard, alloying sets how deep.</strong> The hardness at the quenched end depends mainly on carbon. Alloying
              elements (Cr, Mo, Ni) slow the pearlite reaction, so martensite still forms at slower cooling rates, deeper inside a part.
            </p>
            <p className="compare-note">
              Teaching curves shaped after published Jominy data (Callister &amp; Rethwisch; ASM). Real curves vary with composition and grain
              size within each grade.
            </p>
          </section>
          <button type="button" className="link-button" onClick={() => onOpenChapter('heat-treatment-steels')}>
            Read the Library chapter <Icon name="arrow-right" size={16} />
          </button>
        </aside>
      </div>
    </main>
  )
}
