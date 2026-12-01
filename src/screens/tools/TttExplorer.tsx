import { useEffect, useState } from 'react'
import { A1, continuous, curveTime, isothermal, M50, M90, MS, PRESETS, RATE_ALL_MARTENSITE, RATE_ALL_PEARLITE, TTT_FINISH, TTT_START } from '../../game/ttt'
import type { Outcome } from '../../game/ttt'
import { Icon } from '../../ui/Icon'
import { useWidth } from './useWidth'
import { ChartFrame } from './ChartFrame'

const PAD = { left: 54, right: 16, top: 16, bottom: 46 }
const L0 = -1
const L1 = 5
const T0 = 0
const T1 = 800
const AUSTENITIZE = 800
const ROOM = 25

const TIME_LABELS: Record<number, string> = { [-1]: '0.1', 0: '1', 1: '10', 2: '100', 3: '10³', 4: '10⁴', 5: '10⁵' }

function OutcomeCard({ outcome }: { outcome: Outcome }) {
  const words = ['Very soft', 'Soft', 'Medium', 'Hard', 'Very hard']
  return (
    <section className="compare-card" aria-live="polite">
      <span className="lesson-branch">Final microstructure at room temperature</span>
      <ul className="phase-list">
        {outcome.constituents.map((c) => (
          <li key={c.name}>
            <span className="phase-name">{c.name}</span>
            <span className="compare-bar" aria-hidden="true">
              <span style={{ width: `${c.percent}%` }} />
            </span>
            <span className="phase-frac">{c.percent}%</span>
          </li>
        ))}
      </ul>
      <p className="phase-explain">{outcome.explain}</p>
      <p className="phase-explain">
        Relative hardness: <strong>{words[Math.min(4, Math.max(0, Math.round(outcome.hardness) - 1))]}</strong>
        <span className="compare-bar hardness-bar" aria-hidden="true">
          <span style={{ width: `${(outcome.hardness / 5) * 100}%` }} />
        </span>
      </p>
    </section>
  )
}

export function TttExplorer({ onBack, onOpenChapter, onUse }: { onBack: () => void; onOpenChapter: (id: string) => void; onUse: () => void }) {
  const [mode, setMode] = useState<'iso' | 'cct'>('iso')
  const [hold, setHold] = useState(600)
  const [logTime, setLogTime] = useState(2)
  const [logRate, setLogRate] = useState(1)
  const [boxRef, width] = useWidth<HTMLDivElement>()
  useEffect(onUse, [onUse])

  const height = Math.round(Math.min(540, Math.max(330, width * 0.68)))
  const sx = (l: number) => PAD.left + ((Math.min(L1, Math.max(L0, l)) - L0) / (L1 - L0)) * (width - PAD.left - PAD.right)
  const sy = (t: number) => PAD.top + ((T1 - t) / (T1 - T0)) * (height - PAD.top - PAD.bottom)
  const rate = 10 ** logRate
  const outcome = mode === 'iso' ? isothermal(hold, logTime) : continuous(rate)

  const curvePath = (c: [number, number][], dl = 0, dt = 0) =>
    c
      .filter(([t]) => t - dt >= MS)
      .map(([t, l]) => `${sx(l + dl)},${sy(t - dt)}`)
      .join(' ')

  // Cooling path drawn on the chart.
  let path: string
  if (mode === 'iso') {
    path = [`${sx(L0)},${sy(AUSTENITIZE)}`, `${sx(L0)},${sy(hold)}`, `${sx(logTime)},${sy(hold)}`, `${sx(logTime)},${sy(ROOM)}`].join(' ')
  } else {
    const pts: string[] = []
    for (let l = L0; l <= L1; l += 0.05) {
      const t = AUSTENITIZE - rate * 10 ** l
      if (t < ROOM) {
        pts.push(`${sx(Math.log10((AUSTENITIZE - ROOM) / rate))},${sy(ROOM)}`)
        break
      }
      pts.push(`${sx(l)},${sy(t)}`)
    }
    path = pts.join(' ')
  }

  // Continuous-cooling curves: shifted to longer times and lower temperatures, ending at the cut-off.
  const CCT_CUT = 450
  const cctStart = TTT_START.filter(([t]) => t >= 540).map(([t, l]): [number, number] => [t - 15, l + 0.45])
  const cctFinish = TTT_FINISH.filter(([t]) => t >= 540).map(([t, l]): [number, number] => [t - 15, l + 0.45])

  const rateLine = (r: number) => {
    const pts: string[] = []
    for (let l = L0; l <= L1; l += 0.05) {
      const t = AUSTENITIZE - r * 10 ** l
      if (t < T0) break
      pts.push(`${sx(l)},${sy(t)}`)
    }
    return pts.join(' ')
  }

  const startAtHold = curveTime(TTT_START, hold)
  const finishAtHold = curveTime(TTT_FINISH, hold)

  return (
    <main className="library tool-page tool-wide">
      <button type="button" className="link-button back-link" onClick={onBack}>
        <Icon name="chevron-left" size={18} />
        Tools
      </button>
      <h1>TTT and CCT explorer</h1>
      <p className="skills-intro">
        A eutectoid steel (0.76 wt% C) is heated to {AUSTENITIZE} °C, where it is all austenite, then cooled. Choose how, and see what forms.
        Schematic curves after Callister &amp; Rethwisch; times are approximate.
      </p>

      <div className="tool-controls">
        <div className="segmented" role="radiogroup" aria-label="Heat treatment">
          <button type="button" role="radio" aria-checked={mode === 'iso'} className={mode === 'iso' ? 'is-active' : ''} onClick={() => setMode('iso')}>
            Isothermal (TTT)
          </button>
          <button type="button" role="radio" aria-checked={mode === 'cct'} className={mode === 'cct' ? 'is-active' : ''} onClick={() => setMode('cct')}>
            Continuous cooling (CCT)
          </button>
        </div>
      </div>

      <div className="explorer-layout">
        <ChartFrame>
          <div className="chart-box" ref={boxRef}>
            <svg
              className="phase-svg ttt-svg"
              width={width}
              height={height}
              role="img"
              aria-label={`${mode === 'iso' ? 'Isothermal transformation' : 'Continuous cooling transformation'} diagram. Result: ${outcome.constituents
                .map((c) => `${c.percent}% ${c.name}`)
                .join(', ')}.`}
            >
              {[L0, 0, 1, 2, 3, 4, L1].map((l) => (
                <g key={`x${l}`}>
                  <line className="grid" x1={sx(l)} x2={sx(l)} y1={PAD.top} y2={height - PAD.bottom} />
                  <text className="tick" x={sx(l)} y={height - PAD.bottom + 18} textAnchor="middle">
                    {TIME_LABELS[l]}
                  </text>
                </g>
              ))}
              {[0, 100, 200, 300, 400, 500, 600, 700, 800].map((t) => (
                <g key={`t${t}`}>
                  <line className="grid" x1={PAD.left} x2={width - PAD.right} y1={sy(t)} y2={sy(t)} />
                  <text className="tick" x={PAD.left - 6} y={sy(t) + 4} textAnchor="end">
                    {t}
                  </text>
                </g>
              ))}
              <rect className="frame" x={PAD.left} y={PAD.top} width={width - PAD.left - PAD.right} height={height - PAD.top - PAD.bottom} />

              <line className="phase-line dashed" x1={PAD.left} x2={width - PAD.right} y1={sy(A1)} y2={sy(A1)} />
              <text className="field-label small" x={width - PAD.right - 6} y={sy(A1) + 16} textAnchor="end">
                727 °C
              </text>
              {[
                [MS, 'Ms'],
                [M50, 'M50'],
                [M90, 'M90'],
              ].map(([t, label]) => (
                <g key={label}>
                  <line className="phase-line dashed" x1={PAD.left} x2={width - PAD.right} y1={sy(Number(t))} y2={sy(Number(t))} />
                  <text className="field-label small" x={width - PAD.right - 6} y={sy(Number(t)) - 5} textAnchor="end">
                    {label}
                  </text>
                </g>
              ))}

              {mode === 'iso' ? (
                <>
                  <polyline className="phase-line" points={curvePath(TTT_START)} />
                  <polyline className="phase-line" points={curvePath(TTT_FINISH)} />
                  <text className="field-label" x={sx(4)} y={sy(640)} textAnchor="middle">
                    Pearlite
                  </text>
                  <text className="field-label" x={sx(4.3)} y={sy(380)} textAnchor="middle">
                    Bainite
                  </text>
                </>
              ) : (
                <>
                  <polyline className="phase-line" points={cctStart.map(([t, l]) => `${sx(l)},${sy(t)}`).join(' ')} />
                  <polyline className="phase-line" points={cctFinish.map(([t, l]) => `${sx(l)},${sy(t)}`).join(' ')} />
                  <line className="phase-line" x1={sx(cctStart[cctStart.length - 1][1])} x2={sx(cctFinish[cctFinish.length - 1][1])} y1={sy(CCT_CUT + 75)} y2={sy(CCT_CUT + 75)} />
                  <polyline className="rate-line" points={rateLine(RATE_ALL_MARTENSITE)} />
                  <polyline className="rate-line" points={rateLine(RATE_ALL_PEARLITE)} />
                  <text className="field-label" x={sx(3.6)} y={sy(640)} textAnchor="middle">
                    Pearlite
                  </text>
                </>
              )}
              <text className="field-label" x={sx(2)} y={sy(760)} textAnchor="middle">
                Austenite
              </text>
              <text className="field-label" x={sx(3.6)} y={sy(60)} textAnchor="middle">
                Martensite
              </text>

              <polyline className="cool-path" points={path} />
            </svg>
          </div>

          {mode === 'iso' ? (
            <div className="explorer-sliders">
              <label className="tool-label tool-range">
                <span>Hold temperature: <strong>{hold}</strong> °C</span>
                <input type="range" min={250} max={710} step={5} value={hold} onChange={(e) => setHold(Number(e.target.value))} aria-valuetext={`${hold} degrees Celsius`} />
              </label>
              <label className="tool-label tool-range">
                <span>Hold time: <strong>{10 ** logTime >= 100 ? Math.round(10 ** logTime).toLocaleString('en-US') : Number((10 ** logTime).toPrecision(2))}</strong> s</span>
                <input type="range" min={L0} max={L1} step={0.05} value={logTime} onChange={(e) => setLogTime(Number(e.target.value))} aria-valuetext={`${Number((10 ** logTime).toPrecision(2))} seconds`} />
              </label>
              <p className="compare-note">
                At {hold} °C the transformation starts after about {Number((10 ** startAtHold).toPrecision(2))} s and finishes after about{' '}
                {Number((10 ** finishAtHold).toPrecision(2)).toLocaleString('en-US')} s.
              </p>
            </div>
          ) : (
            <div className="explorer-sliders">
              <div className="preset-buttons" role="group" aria-label="Cooling presets">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`secondary${Math.abs(Math.log10(p.rate) - logRate) < 0.01 ? ' is-active' : ''}`}
                    aria-pressed={Math.abs(Math.log10(p.rate) - logRate) < 0.01}
                    onClick={() => setLogRate(Math.log10(p.rate))}
                  >
                    <span>{p.label}</span>
                    <small>{p.note}</small>
                  </button>
                ))}
              </div>
              <label className="tool-label tool-range">
                <span>Cooling rate: <strong>{rate >= 10 ? Math.round(rate) : Number(rate.toPrecision(2))}</strong> °C/s</span>
                <input type="range" min={-2} max={3} step={0.05} value={logRate} onChange={(e) => setLogRate(Number(e.target.value))} aria-valuetext={`${Number(rate.toPrecision(2))} degrees per second`} />
              </label>
            </div>
          )}
        </ChartFrame>

        <aside className="explorer-panel">
          <OutcomeCard outcome={outcome} />
          <section className="compare-card">
            <h2>Reading the diagram</h2>
            <ul className="invariant-list">
              {mode === 'iso' ? (
                <>
                  <li>The left curve is where transformation starts, the right curve where it finishes.</li>
                  <li>Above the nose (about 540 °C) austenite becomes pearlite; below it, bainite.</li>
                  <li>Austenite left when the steel is quenched below Ms becomes martensite.</li>
                </>
              ) : (
                <>
                  <li>Continuous cooling shifts the curves to longer times and lower temperatures than the TTT diagram.</li>
                  <li>
                    Cooling faster than {RATE_ALL_MARTENSITE} °C/s gives all martensite; slower than {RATE_ALL_PEARLITE} °C/s, all pearlite.
                  </li>
                  <li>The dotted lines are those two critical cooling rates; the thick line is your cooling path.</li>
                  <li>In this plain-carbon steel, bainite does not form on continuous cooling.</li>
                </>
              )}
            </ul>
          </section>
          <button type="button" className="link-button" onClick={() => onOpenChapter('ttt-cct')}>
            Read the Library chapter <Icon name="arrow-right" size={16} />
          </button>
        </aside>
      </div>
    </main>
  )
}
