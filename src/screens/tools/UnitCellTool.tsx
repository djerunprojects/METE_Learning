import { useEffect, useRef, useState } from 'react'
import { CELLS, directionSegment, formatIndices, HCP_TOP, inPlane, intercepts, parseIndices, planePolygon, project } from '../../game/crystal'
import type { CellId, Vec3 } from '../../game/crystal'
import { Icon } from '../../ui/Icon'
import { BackLink } from './MaterialTools'
import { useWidth } from './useWidth'
import { ChartFrame } from './ChartFrame'

const PLANE_PRESETS: Vec3[] = [
  [1, 0, 0],
  [1, 1, 0],
  [1, 1, 1],
  [2, 0, 0],
  [1, -1, 0],
]
const DIR_PRESETS: Vec3[] = [
  [1, 0, 0],
  [1, 1, 0],
  [1, 1, 1],
  [-1, 1, 0],
]

/** Slip systems shown with the toggle (one example of each family). */
const SLIP: Partial<Record<CellId, { plane: Vec3; dir: Vec3 }>> = {
  bcc: { plane: [1, 1, 0], dir: [-1, 1, 1] },
  fcc: { plane: [1, 1, 1], dir: [-1, 1, 0] },
}

const STEP = Math.PI / 12
const fracText = (v: number) => (v === Infinity ? '∞' : Number.isInteger(v) ? String(v) : `${v < 0 ? '−' : ''}1/${Math.round(Math.abs(1 / v))}`)

function IndexInput({ label, kind, value, onChange }: { label: string; kind: 'plane' | 'dir'; value: Vec3 | null; onChange: (v: Vec3 | null) => void }) {
  const [text, setText] = useState(value ? value.join(' ') : '')
  const [bad, setBad] = useState(false)
  const shown = value ? formatIndices(value) : ''
  return (
    <label className="tool-label">
      <span>
        {label} {value && <strong>{kind === 'plane' ? `(${shown})` : `[${shown}]`}</strong>}
      </span>
      <input
        className="tool-select index-input"
        value={text}
        inputMode="text"
        placeholder={kind === 'plane' ? 'e.g. 1 1 0' : 'e.g. 1 -1 1'}
        aria-invalid={bad}
        onChange={(e) => {
          setText(e.target.value)
          const v = e.target.value.trim() ? parseIndices(e.target.value) : null
          setBad(Boolean(e.target.value.trim()) && (!v || v.every((x) => x === 0)))
          if (!e.target.value.trim()) onChange(null)
          else if (v && v.some((x) => x !== 0)) onChange(v)
        }}
      />
      {bad && <span className="index-error">Type three whole numbers from −9 to 9, not all zero, e.g. 1 -1 0.</span>}
    </label>
  )
}

export function UnitCellTool({ onBack, onOpenChapter, onUse }: { onBack: () => void; onOpenChapter: (id: string) => void; onUse: () => void }) {
  const [cellId, setCellId] = useState<CellId>('fcc')
  const [yaw, setYaw] = useState(-0.55)
  const [pitch, setPitch] = useState(0.38)
  const [plane, setPlane] = useState<Vec3 | null>([1, 1, 1])
  const [dir, setDir] = useState<Vec3 | null>(null)
  const [inputKey, setInputKey] = useState(0)
  const [slip, setSlip] = useState(false)
  const [boxRef, width] = useWidth<HTMLDivElement>()
  const drag = useRef<{ x: number; y: number } | null>(null)
  useEffect(onUse, [onUse])

  const cell = CELLS[cellId]
  const size = Math.min(width, 560)
  const scale = size * 0.42
  const center: Vec3 = cell.cubic ? [0.5, 0.5, 0.5] : [0.5, 0.5, HCP_TOP / 2]
  const pr = (p: Vec3) => {
    const [x, y, d] = project(p, yaw, pitch, center)
    return { x: size / 2 + x * scale, y: size / 2 - y * scale, d }
  }

  const slipSys = slip ? SLIP[cellId] : undefined
  const shownPlane = cell.cubic ? (slipSys?.plane ?? plane) : null
  const shownDir = cell.cubic ? (slipSys?.dir ?? dir) : null
  const poly = shownPlane ? planePolygon(shownPlane) : []
  const seg = shownDir ? directionSegment(shownDir) : null
  const basal = !cell.cubic && slip

  const atoms = cell.atoms.map((a) => ({ ...a, s: pr(a.p) })).sort((a, b) => a.s.d - b.s.d)
  const atomR = scale * (cell.cubic ? 0.09 : 0.06)
  const kindOf = (share: number) => (share === 1 ? 'inside' : share === 0.5 ? 'face' : 'corner')

  const turn = (dy: number, dp: number) => {
    setYaw((y) => y + dy)
    setPitch((p) => Math.max(-1.2, Math.min(1.2, p + dp)))
  }

  const axes: [string, Vec3][] = cell.cubic
    ? [
        ['x', [1.25, 0, 0]],
        ['y', [0, 1.25, 0]],
        ['z', [0, 0, 1.25]],
      ]
    : []

  return (
    <main className="library tool-page tool-wide">
      <BackLink label="Tools" onBack={onBack} />
      <h1>Unit cells and Miller indices</h1>
      <p className="skills-intro">
        Drag the cell to turn it (or use the arrow buttons). Atoms are drawn small so you can see inside; in a real crystal they touch along
        the close-packed directions.
      </p>

      <div className="tool-controls">
        <div className="segmented" role="radiogroup" aria-label="Crystal structure">
          {(Object.keys(CELLS) as CellId[]).map((id) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={cellId === id}
              className={cellId === id ? 'is-active' : ''}
              onClick={() => {
                setCellId(id)
                setSlip(false)
              }}
            >
              {id.toUpperCase()}
            </button>
          ))}
        </div>
        {cellId !== 'sc' && (
          <button type="button" className="secondary" aria-pressed={slip} onClick={() => setSlip((s) => !s)}>
            <Icon name="layers" size={18} /> {slip ? 'Hide slip system' : 'Show a slip system'}
          </button>
        )}
      </div>

      <div className="explorer-layout">
        <ChartFrame>
          <div className="chart-box cell-box" ref={boxRef}>
            <svg
              className="phase-svg cell-svg"
              width={size}
              height={size}
              tabIndex={0}
              role="img"
              aria-label={`${cell.facts.name} unit cell${shownPlane ? `, plane (${formatIndices(shownPlane)}) shaded` : ''}${shownDir ? `, direction [${formatIndices(shownDir)}] shown` : ''}. Arrow keys turn it.`}
              onKeyDown={(e) => {
                const k: Record<string, [number, number]> = { ArrowLeft: [-STEP, 0], ArrowRight: [STEP, 0], ArrowUp: [0, STEP], ArrowDown: [0, -STEP] }
                if (k[e.key]) {
                  e.preventDefault()
                  turn(...k[e.key])
                }
              }}
              onPointerDown={(e) => {
                drag.current = { x: e.clientX, y: e.clientY }
                e.currentTarget.setPointerCapture(e.pointerId)
              }}
              onPointerMove={(e) => {
                if (!drag.current) return
                turn((e.clientX - drag.current.x) * 0.01, (e.clientY - drag.current.y) * 0.01)
                drag.current = { x: e.clientX, y: e.clientY }
              }}
              onPointerUp={() => (drag.current = null)}
              onPointerCancel={() => (drag.current = null)}
            >
              <defs>
                <marker id="dir-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0 0L10 5L0 10z" className="dir-head" />
                </marker>
              </defs>
              {cell.edges.map(([a, b], i) => {
                const p = pr(a)
                const q = pr(b)
                return <line key={i} className={`cell-edge${(p.d + q.d) / 2 < 0 ? ' is-back' : ''}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} />
              })}
              {poly.length >= 3 && <polygon className="miller-plane" points={poly.map((p) => `${pr(p).x},${pr(p).y}`).join(' ')} />}
              {basal && (
                <polygon
                  className="miller-plane"
                  points={cell.atoms
                    .slice(6, 12)
                    .map((a) => `${pr(a.p).x},${pr(a.p).y}`)
                    .join(' ')}
                />
              )}
              {axes.map(([label, p]) => {
                const o = pr([0, 0, 0])
                const e = pr(p)
                return (
                  <g key={label} className="cell-axis">
                    <line x1={o.x} y1={o.y} x2={e.x} y2={e.y} />
                    <text x={e.x + (e.x - o.x) * 0.08} y={e.y + (e.y - o.y) * 0.08 + 4} textAnchor="middle">
                      {label}
                    </text>
                  </g>
                )
              })}
              {atoms.map((a, i) => (
                <circle key={i} className={`cell-atom is-${kindOf(a.share)}${a.s.d < -0.05 ? ' is-back' : ''}`} cx={a.s.x} cy={a.s.y} r={atomR} />
              ))}
              {seg && (
                <line className="miller-dir" x1={pr(seg[0]).x} y1={pr(seg[0]).y} x2={pr(seg[1]).x} y2={pr(seg[1]).y} markerEnd="url(#dir-arrow)" />
              )}
              {basal && (
                <line
                  className="miller-dir"
                  x1={pr(cell.atoms[6].p).x}
                  y1={pr(cell.atoms[6].p).y}
                  x2={pr(cell.atoms[7].p).x}
                  y2={pr(cell.atoms[7].p).y}
                  markerEnd="url(#dir-arrow)"
                />
              )}
            </svg>
          </div>
          <div className="rotate-buttons" role="group" aria-label="Turn the cell">
            <button type="button" className="icon-button" aria-label="Turn left" onClick={() => turn(-STEP, 0)}>
              <Icon name="arrow-left" size={20} />
            </button>
            <button type="button" className="icon-button" aria-label="Turn right" onClick={() => turn(STEP, 0)}>
              <Icon name="arrow-right" size={20} />
            </button>
            <button type="button" className="icon-button" aria-label="Tilt up" onClick={() => turn(0, STEP)}>
              <Icon name="arrow-up" size={20} />
            </button>
            <button type="button" className="icon-button" aria-label="Tilt down" onClick={() => turn(0, -STEP)}>
              <Icon name="arrow-down" size={20} />
            </button>
            <button
              type="button"
              className="link-button"
              onClick={() => {
                setYaw(-0.55)
                setPitch(0.38)
              }}
            >
              Reset view
            </button>
          </div>
          <ul className="chart-legend" aria-label="Legend">
            <li>
              <span className="atom-swatch is-corner" aria-hidden="true" /> Corner atom ({cell.cubic ? '⅛' : '⅙'} in this cell)
            </li>
            {cellId !== 'sc' && cellId !== 'bcc' && (
              <li>
                <span className="atom-swatch is-face" aria-hidden="true" /> Face atom (½)
              </li>
            )}
            {(cellId === 'bcc' || cellId === 'hcp') && (
              <li>
                <span className="atom-swatch is-inside" aria-hidden="true" /> Inside atom (whole)
              </li>
            )}
            {(poly.length >= 3 || basal) && (
              <li>
                <span className="plane-swatch" aria-hidden="true" /> Plane
              </li>
            )}
            {(seg || basal) && (
              <li>
                <svg width="26" height="10" aria-hidden="true">
                  <line className="miller-dir" x1="1" x2="25" y1="5" y2="5" />
                </svg>{' '}
                Direction
              </li>
            )}
          </ul>
        </ChartFrame>

        <aside className="explorer-panel">
          <section className="compare-card">
            <span className="lesson-branch">Structure</span>
            <h2>{cell.facts.name}</h2>
            <dl className="ss-facts is-stacked">
              <dt>Atoms per cell</dt>
              <dd>
                {cell.facts.atoms} <span className="compare-unit">({cell.facts.counting})</span>
              </dd>
              <dt>Coordination number</dt>
              <dd>{cell.facts.coordination}</dd>
              <dt>Packing fraction</dt>
              <dd>{cell.facts.apf.toFixed(2)}</dd>
              <dt>Cell size</dt>
              <dd>{cell.facts.aR}</dd>
              <dt>Close-packed</dt>
              <dd>{cell.facts.closePacked}</dd>
              <dt>Slip</dt>
              <dd>{cell.facts.slip}</dd>
              <dt>Examples</dt>
              <dd>{cell.facts.examples}</dd>
            </dl>
          </section>

          {cell.cubic ? (
            <section className="compare-card">
              <h2>Miller indices</h2>
              {slipSys ? (
                <p className="phase-explain">
                  Slip system shown: plane ({formatIndices(slipSys.plane)}) and direction [{formatIndices(slipSys.dir)}]. The direction lies in the plane
                  because h·u + k·v + l·w = 0. Hide the slip system to type your own indices.
                </p>
              ) : (
                <>
                  <div className="miller-inputs" key={inputKey}>
                    <IndexInput label="Plane" kind="plane" value={plane} onChange={setPlane} />
                    <IndexInput label="Direction" kind="dir" value={dir} onChange={setDir} />
                  </div>
                  <div className="preset-row" role="group" aria-label="Plane presets">
                    {PLANE_PRESETS.map((p) => (
                      <button
                        key={p.join()}
                        type="button"
                        className="search-chip"
                        onClick={() => {
                          setPlane(p)
                          setInputKey((k) => k + 1)
                        }}
                      >
                        ({formatIndices(p)})
                      </button>
                    ))}
                  </div>
                  <div className="preset-row" role="group" aria-label="Direction presets">
                    {DIR_PRESETS.map((d) => (
                      <button
                        key={d.join()}
                        type="button"
                        className="search-chip"
                        onClick={() => {
                          setDir(d)
                          setInputKey((k) => k + 1)
                        }}
                      >
                        [{formatIndices(d)}]
                      </button>
                    ))}
                  </div>
                </>
              )}
              {shownPlane && (
                <p className="phase-explain">
                  <strong>Plane ({formatIndices(shownPlane)}):</strong> it cuts the axes at x = {fracText(intercepts(shownPlane)[0])}, y ={' '}
                  {fracText(intercepts(shownPlane)[1])}, z = {fracText(intercepts(shownPlane)[2])} (in units of a
                  {shownPlane.some((v) => v < 0) ? ', measured from the corner moved along each negative axis' : ''}). Take reciprocals and clear
                  fractions to get the indices; ∞ (parallel) gives 0.
                </p>
              )}
              {shownDir && (
                <p className="phase-explain">
                  <strong>Direction [{formatIndices(shownDir)}]:</strong> from the origin, move {shownDir.map((v, i) => `${v} along ${'xyz'[i]}`).join(', ')}{' '}
                  (scaled to fit the cell).
                  {shownPlane && (inPlane(shownPlane, shownDir) ? ' It lies in the plane shown.' : ' It does not lie in the plane shown.')}
                </p>
              )}
            </section>
          ) : (
            <section className="compare-card">
              <h2>Planes in HCP</h2>
              <p className="phase-explain">
                Hexagonal crystals use four-index Miller–Bravais notation (hkil), so the index tool here is for cubic cells. Show the slip
                system to see the basal plane (0001), the close-packed plane of HCP.
              </p>
            </section>
          )}
          <button type="button" className="link-button" onClick={() => onOpenChapter('crystal-structures')}>
            Read the Library chapter <Icon name="arrow-right" size={16} />
          </button>
        </aside>
      </div>
    </main>
  )
}
