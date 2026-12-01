import { useEffect, useRef, useState } from 'react'
import { DIAGRAMS, phaseAt, phaseName, steelMicrostructure } from '../../game/phase'
import type { PhaseDiagram } from '../../game/phase'
import { Icon } from '../../ui/Icon'
import { useWidth } from './useWidth'
import { ChartFrame } from './ChartFrame'

const PAD = { left: 54, right: 16, top: 16, bottom: 46 }

const fmtX = (d: PhaseDiagram, x: number) => (d.xMax <= 10 ? x.toFixed(x < 0.1 ? 3 : 2) : x.toFixed(1))
const pct = (f: number) => `${Math.round(f * 100)}%`

function regionName(d: PhaseDiagram, phases: string[]) {
  return phases.map((p) => phaseName(d, p)).join(' + ')
}

/** Polygon of the region with this id, built from horizontal slices. */
function regionPolygon(d: PhaseDiagram, id: string, sx: (x: number) => number, sy: (t: number) => number): string {
  const steps = 240
  const left: string[] = []
  const right: string[] = []
  for (let i = 0; i <= steps; i++) {
    const t = d.tMax - ((d.tMax - d.tMin) * i) / steps
    const iv = d.slice(t).find((s) => s.id === id)
    if (!iv) continue
    left.push(`${sx(iv.from).toFixed(1)},${sy(t).toFixed(1)}`)
    right.push(`${sx(iv.to).toFixed(1)},${sy(t).toFixed(1)}`)
  }
  return [...left, ...right.reverse()].join(' ')
}

export function PhaseExplorer({
  onBack,
  onOpenChapter,
  onUse,
  initialDiagram,
  onDiagram,
}: {
  onBack: () => void
  onOpenChapter: (id: string) => void
  onUse: () => void
  initialDiagram?: string
  /** Called when the learner switches diagram (updates the address). */
  onDiagram?: (id: string) => void
}) {
  const [diagramId, setDiagramId] = useState<PhaseDiagram['id']>(() => DIAGRAMS.find((x) => x.id === initialDiagram)?.id ?? 'cu-ni')
  const d = DIAGRAMS.find((x) => x.id === diagramId)!
  const [point, setPoint] = useState(d.start)
  const [boxRef, width] = useWidth<HTMLDivElement>()
  const dragging = useRef(false)
  useEffect(onUse, [onUse])

  const height = Math.round(Math.min(560, Math.max(330, width * 0.7)))
  const sx = (x: number) => PAD.left + (x / d.xMax) * (width - PAD.left - PAD.right)
  const sy = (t: number) => PAD.top + ((d.tMax - t) / (d.tMax - d.tMin)) * (height - PAD.top - PAD.bottom)
  const ix = (px: number) => Math.min(d.xMax, Math.max(0, ((px - PAD.left) / (width - PAD.left - PAD.right)) * d.xMax))
  const it = (py: number) => Math.min(d.tMax, Math.max(d.tMin, d.tMax - ((py - PAD.top) / (height - PAD.top - PAD.bottom)) * (d.tMax - d.tMin)))

  const state = phaseAt(d, point.x, point.t)
  const two = state.phases.length === 2
  const xStep = d.xMax <= 10 ? 1 : 20
  const tStep = d.tMax - d.tMin <= 400 ? 50 : 100

  const moveTo = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = ix(e.clientX - r.left)
    const t = it(e.clientY - r.top)
    setPoint({ x: Math.round(x * (d.xMax <= 10 ? 100 : 10)) / (d.xMax <= 10 ? 100 : 10), t: Math.round(t) })
  }

  const pick = (id: PhaseDiagram['id']) => {
    const next = DIAGRAMS.find((x) => x.id === id)!
    setDiagramId(id)
    onDiagram?.(id)
    setPoint(next.start)
  }

  const [p1, p2] = state.phases
  const micro = d.id === 'fe-c' && point.t < 727 ? steelMicrostructure(point.x) : null

  return (
    <main className="library tool-page tool-wide">
      <button type="button" className="link-button back-link" onClick={onBack}>
        <Icon name="chevron-left" size={18} />
        Tools
      </button>
      <h1>Phase diagram explorer</h1>
      <p className="skills-intro">
        Drag the point, tap anywhere on the diagram, or use the sliders. Simplified diagrams after Callister &amp; Rethwisch; values are
        approximate.
      </p>

      <div className="tool-controls">
        <div className="segmented" role="radiogroup" aria-label="Diagram">
          {DIAGRAMS.map((x) => (
            <button key={x.id} type="button" role="radio" aria-checked={x.id === d.id} className={x.id === d.id ? 'is-active' : ''} onClick={() => pick(x.id)}>
              {x.name}
            </button>
          ))}
        </div>
      </div>

      <div className="explorer-layout">
        <ChartFrame>
          <div className="chart-box" ref={boxRef}>
            <svg
              className="phase-svg"
              width={width}
              height={height}
              role="img"
              aria-label={`${d.name} phase diagram. Point at ${fmtX(d, point.x)} ${d.unit}, ${point.t} °C: ${regionName(d, state.region.phases)}.`}
              onPointerDown={(e) => {
                dragging.current = true
                e.currentTarget.setPointerCapture(e.pointerId)
                moveTo(e)
              }}
              onPointerMove={(e) => dragging.current && moveTo(e)}
              onPointerUp={() => (dragging.current = false)}
              onPointerCancel={() => (dragging.current = false)}
            >
              <polygon className="region-fill" points={regionPolygon(d, state.region.id, sx, sy)} />
              {Array.from({ length: Math.floor(d.xMax / xStep) + 1 }, (_, i) => i * xStep).map((x) => (
                <g key={`x${x}`}>
                  <line className="grid" x1={sx(x)} x2={sx(x)} y1={PAD.top} y2={height - PAD.bottom} />
                  <text className="tick" x={sx(x)} y={height - PAD.bottom + 18} textAnchor="middle">
                    {x}
                  </text>
                </g>
              ))}
              {Array.from({ length: Math.floor((d.tMax - d.tMin) / tStep) + 1 }, (_, i) => d.tMin + i * tStep).map((t) => (
                <g key={`t${t}`}>
                  <line className="grid" x1={PAD.left} x2={width - PAD.right} y1={sy(t)} y2={sy(t)} />
                  <text className="tick" x={PAD.left - 6} y={sy(t) + 4} textAnchor="end">
                    {t}
                  </text>
                </g>
              ))}
              <rect className="frame" x={PAD.left} y={PAD.top} width={width - PAD.left - PAD.right} height={height - PAD.top - PAD.bottom} />
              {d.lines.map((l, i) => (
                <polyline key={i} className="phase-line" points={l.map(([x, t]) => `${sx(x)},${sy(Math.max(d.tMin, Math.min(d.tMax, t)))}`).join(' ')} />
              ))}
              {d.labels.map((l) => (
                <text key={l.text} className="field-label" x={sx(l.x)} y={sy(l.t)} textAnchor={l.anchor ?? 'middle'}>
                  {l.text}
                </text>
              ))}
              <text className="axis-label" x={(PAD.left + width - PAD.right) / 2} y={height - 8} textAnchor="middle">
                Composition ({d.unit})
              </text>
              <text className="axis-label" transform={`translate(14 ${(PAD.top + height - PAD.bottom) / 2}) rotate(-90)`} textAnchor="middle">
                Temperature (°C)
              </text>
              {two && (
                <g className="tie-line">
                  <line x1={sx(p1.composition)} x2={sx(p2.composition)} y1={sy(point.t)} y2={sy(point.t)} />
                  <circle cx={sx(p1.composition)} cy={sy(point.t)} r={4.5} />
                  <circle cx={sx(p2.composition)} cy={sy(point.t)} r={4.5} />
                </g>
              )}
              <line className="point-drop" x1={sx(point.x)} x2={sx(point.x)} y1={sy(point.t)} y2={height - PAD.bottom} />
              <circle className="phase-point" cx={sx(point.x)} cy={sy(point.t)} r={8} />
            </svg>
          </div>

          <div className="explorer-sliders">
            <label className="tool-label tool-range">
              <span>Composition: <strong>{fmtX(d, point.x)}</strong> {d.unit}</span>
              <input
                type="range"
                min={0}
                max={d.xMax}
                step={d.xMax <= 10 ? 0.01 : 0.5}
                value={point.x}
                onChange={(e) => setPoint((p) => ({ ...p, x: Number(e.target.value) }))}
                aria-valuetext={`${fmtX(d, point.x)} ${d.unit}`}
              />
            </label>
            <label className="tool-label tool-range">
              <span>Temperature: <strong>{point.t}</strong> °C</span>
              <input
                type="range"
                min={d.tMin}
                max={d.tMax}
                step={1}
                value={point.t}
                onChange={(e) => setPoint((p) => ({ ...p, t: Number(e.target.value) }))}
                aria-valuetext={`${point.t} degrees Celsius`}
              />
            </label>
          </div>
        </ChartFrame>

        <aside className="explorer-panel" aria-live="polite">
          <section className="compare-card">
            <span className="lesson-branch">
              {fmtX(d, point.x)} {d.unit} at {point.t} °C
            </span>
            <h2>{two ? `Two phases: ${regionName(d, state.region.phases)}` : `One phase: ${regionName(d, state.region.phases)}`}</h2>
            <ul className="phase-list">
              {state.phases.map((p) => (
                <li key={p.phase}>
                  <span className="phase-name">{phaseName(d, p.phase)}</span>
                  <span className="phase-comp">
                    Composition {fmtX(d, p.composition)} {d.unit}
                  </span>
                  <span className="compare-bar" aria-hidden="true">
                    <span style={{ width: `${p.fraction * 100}%` }} />
                  </span>
                  <span className="phase-frac">{pct(p.fraction)}</span>
                </li>
              ))}
            </ul>
            {two ? (
              <p className="phase-explain">
                <strong>Tie line:</strong> the horizontal line through the point ends on the two phase boundaries; their compositions are the
                compositions of the phases. <strong>Lever rule:</strong> the amount of each phase is the length of the <em>opposite</em> lever
                arm divided by the whole tie line: W<sub>{p1.phase}</sub> = (C<sub>{p2.phase}</sub> − C<sub>0</sub>) / (C<sub>{p2.phase}</sub> − C
                <sub>{p1.phase}</sub>) = ({fmtX(d, p2.composition)} − {fmtX(d, point.x)}) / ({fmtX(d, p2.composition)} − {fmtX(d, p1.composition)}) ={' '}
                {pct(p1.fraction)}.
              </p>
            ) : (
              <p className="phase-explain">In a single-phase field the phase has the same composition as the alloy, and it is 100% of the material.</p>
            )}
            {micro && (
              <p className="phase-explain">
                <strong>After slow cooling: {micro.name}.</strong> {micro.detail}
              </p>
            )}
          </section>

          {d.invariants.length > 0 && (
            <section className="compare-card">
              <h2>Invariant reactions</h2>
              <ul className="invariant-list">
                {d.invariants.map((v) => (
                  <li key={v.name}>
                    <strong>{v.name}:</strong> {v.text}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <button type="button" className="link-button" onClick={() => onOpenChapter(d.chapter)}>
            Read the Library chapter <Icon name="arrow-right" size={16} />
          </button>
        </aside>
      </div>
    </main>
  )
}
