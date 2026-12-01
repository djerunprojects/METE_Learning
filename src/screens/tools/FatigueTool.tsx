import { useEffect, useState } from 'react'
import { crackAfter, crackLife, CRACK_MATERIALS, crackMaterialById } from '../../game/fatigue'
import { Icon } from '../../ui/Icon'
import { BackLink } from './MaterialTools'
import { useWidth } from './useWidth'
import { ChartFrame } from './ChartFrame'

const PAD = { left: 56, right: 16, top: 16, bottom: 46 }

/** Slider position (0–1000) ↔ inspection interval on a log scale from 1,000 to 10 million cycles. */
const I_MIN = 1e3
const I_MAX = 1e7
const toInterval = (pos: number) => I_MIN * (I_MAX / I_MIN) ** (pos / 1000)
const toPos = (v: number) => (1000 * Math.log(v / I_MIN)) / Math.log(I_MAX / I_MIN)

/** "1.2 million", "35,000" … */
function cycles(n: number): string {
  if (!Number.isFinite(n)) return 'unlimited'
  if (n >= 1e6) return `${Number((n / 1e6).toPrecision(3))} million`
  return Math.round(n).toLocaleString('en-US')
}

function niceStep(max: number) {
  const raw = max / 5
  const p = 10 ** Math.floor(Math.log10(raw))
  return [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => s >= raw)!
}

export function FatigueTool({ onBack, onOpenChapter, onUse }: { onBack: () => void; onOpenChapter: (id: string) => void; onUse: () => void }) {
  const [matId, setMatId] = useState('steel')
  const [stress, setStress] = useState(150)
  const [a0, setA0] = useState(0.5)
  const [y, setY] = useState(1.12)
  const [detect, setDetect] = useState(2)
  const [interval, setInterval_] = useState(1e5)
  const [boxRef, width] = useWidth<HTMLDivElement>()
  useEffect(onUse, [onUse])

  const mat = crackMaterialById.get(matId)!
  const life = crackLife(mat, stress, y, a0 / 1000, detect / 1000, interval)
  const acMm = life.critical * 1000
  const nMax = life.failsAtOnce ? 1 : life.life * 1.05
  const aMax = Math.max(acMm * 1.15, detect * 1.3, a0 * 1.3)
  const height = Math.round(Math.min(460, Math.max(300, width * 0.56)))
  const sx = (n: number) => PAD.left + (n / nMax) * (width - PAD.left - PAD.right)
  const sy = (aMm: number) => height - PAD.bottom - (Math.min(aMm, aMax) / aMax) * (height - PAD.top - PAD.bottom)
  const pts = life.failsAtOnce
    ? ''
    : Array.from({ length: 161 }, (_, i) => (i / 160) * life.life)
        .map((n) => `${sx(n).toFixed(1)},${sy(Math.min(crackAfter(mat, stress, y, a0 / 1000, n) * 1000, aMax)).toFixed(1)}`)
        .join(' ')
  const xStep = niceStep(nMax)
  const yStep = niceStep(aMax)
  const detectN = life.failsAtOnce || detect <= a0 ? 0 : life.life - life.window
  const inspectionMarks = interval > 0 && !life.failsAtOnce ? Array.from({ length: Math.min(60, Math.floor(life.life / interval)) }, (_, i) => (i + 1) * interval) : []

  return (
    <main className="library tool-page tool-wide">
      <BackLink label="Tools" onBack={onBack} />
      <h1>Fatigue crack growth calculator</h1>
      <p className="skills-intro">
        A small crack grows a little with every load cycle, following the Paris law da/dN = C(ΔK)<sup>m</sup>, until it reaches the critical
        size set by the fracture toughness. Damage-tolerant design schedules inspections so the crack is found in between.
      </p>

      <div className="explorer-layout">
        <ChartFrame>
          <div className="chart-box" ref={boxRef}>
            <svg
              className="phase-svg ttt-svg"
              width={width}
              height={height}
              role="img"
              aria-label={
                life.failsAtOnce
                  ? 'The starting crack is already longer than the critical size: the part fails at once.'
                  : `Crack length against cycles: from ${a0} mm to the critical ${acMm.toFixed(1)} mm in ${cycles(life.life)} cycles.`
              }
            >
              {Array.from({ length: Math.floor(nMax / xStep) + 1 }, (_, i) => i * xStep).map((n) => (
                <g key={`x${n}`}>
                  <line className="grid" x1={sx(n)} x2={sx(n)} y1={PAD.top} y2={height - PAD.bottom} />
                  <text className="tick" x={sx(n)} y={height - PAD.bottom + 18} textAnchor="middle">
                    {n >= 1e6 ? `${n / 1e6}M` : n >= 1e3 ? `${n / 1e3}k` : n}
                  </text>
                </g>
              ))}
              {Array.from({ length: Math.floor(aMax / yStep) + 1 }, (_, i) => i * yStep).map((a) => (
                <g key={`y${a}`}>
                  <line className="grid" x1={PAD.left} x2={width - PAD.right} y1={sy(a)} y2={sy(a)} />
                  <text className="tick" x={PAD.left - 6} y={sy(a) + 4} textAnchor="end">
                    {Number(a.toPrecision(3))}
                  </text>
                </g>
              ))}
              <rect className="frame" x={PAD.left} y={PAD.top} width={width - PAD.left - PAD.right} height={height - PAD.top - PAD.bottom} />
              <text className="axis-label" x={(PAD.left + width - PAD.right) / 2} y={height - 8} textAnchor="middle">
                Load cycles N
              </text>
              <text className="axis-label" transform={`translate(14 ${(PAD.top + height - PAD.bottom) / 2}) rotate(-90)`} textAnchor="middle">
                Crack length a (mm)
              </text>
              {inspectionMarks.map((n) => (
                <line key={n} className="inspection-mark" x1={sx(n)} x2={sx(n)} y1={height - PAD.bottom} y2={height - PAD.bottom - 10} />
              ))}
              <line className="phase-line is-dashed" x1={PAD.left} x2={width - PAD.right} y1={sy(acMm)} y2={sy(acMm)} />
              <text className="field-label small" x={PAD.left + 6} y={sy(acMm) - 6}>
                Critical {acMm.toFixed(1)} mm
              </text>
              <line className="phase-line is-dashed" x1={PAD.left} x2={width - PAD.right} y1={sy(detect)} y2={sy(detect)} />
              <text className="field-label small" x={PAD.left + 6} y={sy(detect) - 6}>
                Detectable {detect} mm
              </text>
              {!life.failsAtOnce && (
                <>
                  <polyline className="cool-path" points={pts} />
                  {detectN > 0 && <circle className="phase-point" cx={sx(detectN)} cy={sy(detect)} r={6} />}
                </>
              )}
            </svg>
          </div>
          <p className="chart-note">Short marks along the bottom are inspections.</p>

          <div className="explorer-sliders">
            <label className="tool-label">
              <span>Material</span>
              <select className="tool-select" value={matId} onChange={(e) => setMatId(e.target.value)}>
                {CRACK_MATERIALS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} (K_Ic {m.kic} MPa√m)
                  </option>
                ))}
              </select>
            </label>
            <label className="tool-label tool-range">
              <span>
                Stress range Δσ: <strong>{stress}</strong> MPa
              </span>
              <input type="range" min={40} max={400} step={5} value={stress} onChange={(e) => setStress(Number(e.target.value))} aria-valuetext={`${stress} megapascals`} />
            </label>
            <label className="tool-label tool-range">
              <span>
                Starting crack a₀: <strong>{a0}</strong> mm
              </span>
              <input type="range" min={0.1} max={5} step={0.1} value={a0} onChange={(e) => setA0(Number(e.target.value))} aria-valuetext={`${a0} millimeters`} />
            </label>
            <label className="tool-label tool-range">
              <span>
                Geometry factor Y: <strong>{y.toFixed(2)}</strong>
              </span>
              <input type="range" min={1} max={1.5} step={0.01} value={y} onChange={(e) => setY(Number(e.target.value))} />
            </label>
            <label className="tool-label tool-range">
              <span>
                Smallest crack the inspection finds: <strong>{detect}</strong> mm
              </span>
              <input type="range" min={0.5} max={15} step={0.5} value={detect} onChange={(e) => setDetect(Number(e.target.value))} aria-valuetext={`${detect} millimeters`} />
            </label>
            <label className="tool-label tool-range">
              <span>
                Inspect every <strong>{cycles(interval)}</strong> cycles
              </span>
              <input
                type="range"
                min={0}
                max={1000}
                step={1}
                value={Math.round(toPos(interval))}
                onChange={(e) => setInterval_(Number(toInterval(Number(e.target.value)).toPrecision(2)))}
                aria-valuetext={`${cycles(interval)} cycles`}
              />
            </label>
          </div>
        </ChartFrame>

        <aside className="explorer-panel" aria-live="polite">
          <section className="compare-card">
            <span className="lesson-branch">Result</span>
            <h2>{life.failsAtOnce ? 'Fails at once: the crack is already critical' : `Life: ${cycles(life.life)} cycles`}</h2>
            {!life.failsAtOnce && (
              <dl className="ss-facts">
                <dt>Critical crack length</dt>
                <dd>{acMm.toFixed(1)} mm</dd>
                <dt>Cycles from detectable to critical</dt>
                <dd>{life.window > 0 ? cycles(life.window) : 'none: the crack is critical before it can be found'}</dd>
                <dt>Inspections in that window</dt>
                <dd>
                  {life.inspections}
                  {life.inspections < 2 ? ': too few, inspect more often' : ': the crack should be found in time'}
                </dd>
              </dl>
            )}
            <p className="phase-explain">
              <strong>Most of the life is spent while the crack is small,</strong> because growth speeds up as the crack lengthens. A small
              drop in stress range adds a lot of life: life scales with 1/Δσ<sup>m</sup>.
            </p>
            <p className="compare-note">
              Paris constants for this material: C = {mat.c.toExponential(2)} m/cycle, m = {mat.m} (ΔK in MPa√m). Typical textbook values
              with a zero-to-tension load (R = 0); real data vary with alloy, stress ratio and environment.
            </p>
          </section>
          <button type="button" className="link-button" onClick={() => onOpenChapter('fatigue-creep')}>
            Read the Library chapter <Icon name="arrow-right" size={16} />
          </button>
        </aside>
      </div>
    </main>
  )
}
