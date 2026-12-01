import { useEffect, useState } from 'react'
import { CARBON_IN_AUSTENITE, caseDepth, concentration, diffusivity } from '../../game/diffusion'
import { Icon } from '../../ui/Icon'
import { BackLink } from './MaterialTools'
import { useWidth } from './useWidth'
import { ChartFrame } from './ChartFrame'

const PAD = { left: 58, right: 16, top: 16, bottom: 46 }

interface Params {
  temp: number
  /** Minutes. */
  minutes: number
  cs: number
  c0: number
  target: number
}

const DEFAULT: Params = { temp: 950, minutes: 240, cs: 1.0, c0: 0.2, target: 0.5 }
const sci = (v: number) => {
  const e = Math.floor(Math.log10(v))
  return `${(v / 10 ** e).toFixed(2)} × 10${String(e).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])}`
}
const timeText = (min: number) => (min < 60 ? `${Math.round(min)} min` : `${Number((min / 60).toPrecision(min >= 600 ? 3 : 2))} h`)

/** Slider position (0–1000) ↔ minutes on a log scale from 15 min to 24 h. */
const T_MIN = 15
const T_MAX = 1440
const toMinutes = (pos: number) => T_MIN * (T_MAX / T_MIN) ** (pos / 1000)
const toPos = (min: number) => (1000 * Math.log(min / T_MIN)) / Math.log(T_MAX / T_MIN)

function profile(p: Params, maxDepthMm: number): [number, number][] {
  const d = diffusivity(p.temp)
  return Array.from({ length: 121 }, (_, i) => {
    const xMm = (maxDepthMm * i) / 120
    return [xMm, concentration(xMm / 1000, d, p.minutes * 60, p.cs, p.c0)]
  })
}

export function DiffusionTool({ onBack, onOpenChapter, onUse }: { onBack: () => void; onOpenChapter: (id: string) => void; onUse: () => void }) {
  const [p, setP] = useState<Params>(DEFAULT)
  const [kept, setKept] = useState<Params | null>(null)
  const [boxRef, width] = useWidth<HTMLDivElement>()
  useEffect(onUse, [onUse])

  const d = diffusivity(p.temp)
  const t = p.minutes * 60
  const depth = caseDepth(d, t, p.cs, p.c0, p.target) * 1000
  const keptDepth = kept ? caseDepth(diffusivity(kept.temp), kept.minutes * 60, kept.cs, kept.c0, kept.target) * 1000 : 0
  const maxDepth = Math.max(1, Math.ceil(Math.max(depth, keptDepth, 2 * Math.sqrt(d * t) * 1000) * 1.6 * 2) / 2)
  const yMax = 1.5
  const height = Math.round(Math.min(480, Math.max(300, width * 0.58)))
  const sx = (x: number) => PAD.left + (x / maxDepth) * (width - PAD.left - PAD.right)
  const sy = (y: number) => height - PAD.bottom - (y / yMax) * (height - PAD.top - PAD.bottom)
  const path = (pts: [number, number][]) => pts.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(' ')
  const xStep = maxDepth <= 2 ? 0.25 : maxDepth <= 5 ? 0.5 : 1
  const set = (k: keyof Params, v: number) => setP((cur) => ({ ...cur, [k]: v }))
  const valid = p.target > p.c0 && p.target < p.cs

  return (
    <main className="library tool-page tool-wide">
      <BackLink label="Tools" onBack={onBack} />
      <h1>Diffusion and carburizing</h1>
      <p className="skills-intro">
        A steel part sits in a carbon-rich atmosphere that holds its surface at a fixed carbon content. Carbon diffuses inward, following
        Fick’s second law: C(x, t) = C<sub>s</sub> − (C<sub>s</sub> − C<sub>0</sub>) erf(x / 2√(Dt)).
      </p>

      <div className="explorer-layout">
        <ChartFrame>
          <div className="chart-box" ref={boxRef}>
            <svg
              className="phase-svg ttt-svg"
              width={width}
              height={height}
              role="img"
              aria-label={`Carbon profile after ${timeText(p.minutes)} at ${p.temp} °C: case depth ${depth.toFixed(2)} mm.`}
            >
              {Array.from({ length: Math.round(maxDepth / xStep) + 1 }, (_, i) => i * xStep).map((x) => (
                <g key={`x${x}`}>
                  <line className="grid" x1={sx(x)} x2={sx(x)} y1={PAD.top} y2={height - PAD.bottom} />
                  <text className="tick" x={sx(x)} y={height - PAD.bottom + 18} textAnchor="middle">
                    {x}
                  </text>
                </g>
              ))}
              {[0, 0.25, 0.5, 0.75, 1, 1.25, 1.5].map((y) => (
                <g key={`y${y}`}>
                  <line className="grid" x1={PAD.left} x2={width - PAD.right} y1={sy(y)} y2={sy(y)} />
                  <text className="tick" x={PAD.left - 6} y={sy(y) + 4} textAnchor="end">
                    {y}
                  </text>
                </g>
              ))}
              <rect className="frame" x={PAD.left} y={PAD.top} width={width - PAD.left - PAD.right} height={height - PAD.top - PAD.bottom} />
              <text className="axis-label" x={(PAD.left + width - PAD.right) / 2} y={height - 8} textAnchor="middle">
                Depth below the surface (mm)
              </text>
              <text className="axis-label" transform={`translate(14 ${(PAD.top + height - PAD.bottom) / 2}) rotate(-90)`} textAnchor="middle">
                Carbon (wt%)
              </text>
              {kept && <polyline className="cool-path is-kept" points={path(profile(kept, maxDepth))} />}
              <line className="phase-line dashed" x1={PAD.left} x2={width - PAD.right} y1={sy(p.target)} y2={sy(p.target)} />
              <text className="field-label small" x={width - PAD.right - 6} y={sy(p.target) - 6} textAnchor="end">
                Case carbon {p.target} wt%
              </text>
              <polyline className="cool-path" points={path(profile(p, maxDepth))} />
              {valid && depth > 0 && (
                <>
                  <line className="point-drop" x1={sx(depth)} x2={sx(depth)} y1={sy(p.target)} y2={height - PAD.bottom} />
                  <circle className="phase-point" cx={sx(depth)} cy={sy(p.target)} r={7} />
                </>
              )}
            </svg>
          </div>
          <ul className="chart-legend" aria-label="Legend">
            <li>
              <svg width="30" height="10" aria-hidden="true">
                <line className="cool-path" x1="1" x2="29" y1="5" y2="5" />
              </svg>
              Now
            </li>
            {kept && (
              <li>
                <svg width="30" height="10" aria-hidden="true">
                  <line className="cool-path is-kept" x1="1" x2="29" y1="5" y2="5" />
                </svg>
                Kept: {kept.temp} °C, {timeText(kept.minutes)}
              </li>
            )}
          </ul>

          <div className="explorer-sliders">
            <label className="tool-label tool-range">
              <span>
                Temperature: <strong>{p.temp}</strong> °C
              </span>
              <input type="range" min={850} max={1100} step={5} value={p.temp} onChange={(e) => set('temp', Number(e.target.value))} aria-valuetext={`${p.temp} degrees Celsius`} />
            </label>
            <label className="tool-label tool-range">
              <span>
                Time: <strong>{timeText(p.minutes)}</strong>
              </span>
              <input
                type="range"
                min={0}
                max={1000}
                step={1}
                value={Math.round(toPos(p.minutes))}
                onChange={(e) => set('minutes', toMinutes(Number(e.target.value)))}
                aria-valuetext={timeText(p.minutes)}
              />
            </label>
            <label className="tool-label tool-range">
              <span>
                Surface carbon C<sub>s</sub>: <strong>{p.cs.toFixed(2)}</strong> wt%
              </span>
              <input type="range" min={0.6} max={1.4} step={0.05} value={p.cs} onChange={(e) => set('cs', Number(e.target.value))} />
            </label>
            <label className="tool-label tool-range">
              <span>
                Steel’s carbon C<sub>0</sub>: <strong>{p.c0.toFixed(2)}</strong> wt%
              </span>
              <input type="range" min={0.05} max={0.4} step={0.05} value={p.c0} onChange={(e) => set('c0', Number(e.target.value))} />
            </label>
            <label className="tool-label tool-range">
              <span>
                Case carbon level: <strong>{p.target.toFixed(2)}</strong> wt%
              </span>
              <input type="range" min={0.3} max={1} step={0.05} value={p.target} onChange={(e) => set('target', Number(e.target.value))} />
            </label>
            <div className="settings-buttons">
              <button type="button" className="secondary" onClick={() => setKept(p)}>
                <Icon name="bookmark" size={18} /> Keep this profile to compare
              </button>
              {kept && (
                <button type="button" className="link-button" onClick={() => setKept(null)}>
                  Clear
                </button>
              )}
            </div>
          </div>
        </ChartFrame>

        <aside className="explorer-panel" aria-live="polite">
          <section className="compare-card">
            <span className="lesson-branch">Result</span>
            <h2>{valid ? `Case depth ${depth.toFixed(2)} mm` : 'Set the case level between C0 and Cs'}</h2>
            <dl className="ss-facts">
              <dt>Diffusion coefficient D</dt>
              <dd>{sci(d)} m²/s</dd>
              <dt>Diffusion distance √(Dt)</dt>
              <dd>{(Math.sqrt(d * t) * 1000).toFixed(2)} mm</dd>
              {kept && (
                <>
                  <dt>Kept profile’s case depth</dt>
                  <dd>{keptDepth.toFixed(2)} mm</dd>
                </>
              )}
            </dl>
            <p className="phase-explain">
              <strong>Depth grows with √t:</strong> doubling the case depth takes four times as long. A hotter furnace is far faster because D
              rises exponentially with temperature: D = D<sub>0</sub> exp(−Q<sub>d</sub>/RT).
            </p>
            <p className="compare-note">
              Carbon in austenite (FCC iron): D<sub>0</sub> = {sci(CARBON_IN_AUSTENITE.d0)} m²/s, Q<sub>d</sub> ={' '}
              {CARBON_IN_AUSTENITE.q / 1000} kJ/mol (Callister &amp; Rethwisch). Assumes a constant surface carbon and a part much thicker than
              the case.
            </p>
          </section>
          <button type="button" className="link-button" onClick={() => onOpenChapter('diffusion')}>
            Read the Library chapter <Icon name="arrow-right" size={16} />
          </button>
        </aside>
      </div>
    </main>
  )
}
