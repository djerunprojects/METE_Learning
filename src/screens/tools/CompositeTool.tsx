import { useEffect, useState } from 'react'
import { materials } from '../../content/library/materials'
import type { MaterialEntry } from '../../content/library/materials'
import { compositeDensity, fiberLoadShare, longitudinalModulus, transverseModulus } from '../../game/composite'
import { Icon } from '../../ui/Icon'
import { RichText } from '../../ui/RichText'
import { BackLink } from './MaterialTools'
import { useWidth } from './useWidth'
import { ChartFrame } from './ChartFrame'

const byId = new Map(materials.map((m) => [m.id, m]))
const pick = (ids: string[]) => ids.flatMap((id) => (byId.has(id) ? [byId.get(id)!] : []))
/** Fibers and matrices from the encyclopedia (all have stiffness and density listed). */
const FIBERS = pick(['fiber-carbon', 'fiber-e-glass', 'fiber-aramid', 'fiber-uhmwpe'])
const MATRICES = pick(['epoxy', 'polyester-resin', 'vinyl-ester', 'peek', 'phenolic', 'nylon-66', 'pp', 'al-1100', 'al-6061'])
const REFERENCE = pick(['steel-1020', 'al-6061', 'ti-6al-4v'])

const PAD = { left: 58, right: 16, top: 16, bottom: 46 }
const fmt = (v: number) => (Math.abs(v) >= 100 ? Math.round(v).toLocaleString('en-US') : Number(v.toPrecision(3)).toString())
const plain = (s: string) => s.replace(/\*\*/g, '')

function Select({ label, list, value, onChange }: { label: string; list: MaterialEntry[]; value: string; onChange: (id: string) => void }) {
  return (
    <label className="tool-label">
      <span>{label}</span>
      <select className="tool-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {list.map((m) => (
          <option key={m.id} value={m.id}>
            {plain(m.name)} ({fmt(m.modulus)} GPa)
          </option>
        ))}
      </select>
    </label>
  )
}

export function CompositeTool({ onBack, onOpenChapter, onUse }: { onBack: () => void; onOpenChapter: (id: string) => void; onUse: () => void }) {
  const [fiberId, setFiberId] = useState(FIBERS[0]?.id ?? '')
  const [matrixId, setMatrixId] = useState(MATRICES[0]?.id ?? '')
  const [vf, setVf] = useState(0.6)
  const [boxRef, width] = useWidth<HTMLDivElement>()
  useEffect(onUse, [onUse])

  const f = byId.get(fiberId)!
  const m = byId.get(matrixId)!
  const el = longitudinalModulus(f, m, vf)
  const et = transverseModulus(f, m, vf)
  const rho = compositeDensity(f, m, vf)
  const share = fiberLoadShare(f, m, vf)

  const yMax = Math.ceil((f.modulus * 1.05) / 20) * 20
  const height = Math.round(Math.min(460, Math.max(300, width * 0.56)))
  const sx = (v: number) => PAD.left + (v / 0.7) * (width - PAD.left - PAD.right)
  const sy = (e: number) => height - PAD.bottom - (e / yMax) * (height - PAD.top - PAD.bottom)
  const line = (fn: (v: number) => number) =>
    Array.from({ length: 71 }, (_, i) => i / 100)
      .map((v) => `${sx(v).toFixed(1)},${sy(fn(v)).toFixed(1)}`)
      .join(' ')
  const yStep = yMax <= 100 ? 20 : yMax <= 200 ? 40 : 50

  const rows = [
    { name: `This composite, along the fibers`, e: el, rho },
    { name: `This composite, across the fibers`, e: et, rho },
    ...REFERENCE.map((r) => ({ name: plain(r.name), e: r.modulus, rho: r.density })),
  ]
  const bestSpecific = Math.max(...rows.map((r) => r.e / r.rho))

  return (
    <main className="library tool-page tool-wide">
      <BackLink label="Tools" onBack={onBack} />
      <h1>Composite designer</h1>
      <p className="skills-intro">
        Combine a fiber and a matrix from the encyclopedia and choose how much fiber to use. Continuous, aligned fibers with perfect bonding;
        real parts fall between the two lines.
      </p>

      <div className="composite-pickers">
        <Select label="Fiber" list={FIBERS} value={fiberId} onChange={setFiberId} />
        <Select label="Matrix" list={MATRICES} value={matrixId} onChange={setMatrixId} />
        <label className="tool-label tool-range">
          <span>
            Fiber volume fraction V<sub>f</sub>: <strong>{Math.round(vf * 100)}%</strong>
          </span>
          <input type="range" min={0} max={0.7} step={0.01} value={vf} onChange={(e) => setVf(Number(e.target.value))} aria-valuetext={`${Math.round(vf * 100)} percent`} />
        </label>
      </div>

      <div className="explorer-layout">
        <ChartFrame>
          <div className="chart-box" ref={boxRef}>
            <svg
              className="phase-svg ttt-svg"
              width={width}
              height={height}
              role="img"
              aria-label={`Composite stiffness against fiber fraction. At ${Math.round(vf * 100)}%: ${fmt(el)} GPa along the fibers, ${fmt(et)} GPa across.`}
            >
              {[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7].map((v) => (
                <g key={`x${v}`}>
                  <line className="grid" x1={sx(v)} x2={sx(v)} y1={PAD.top} y2={height - PAD.bottom} />
                  <text className="tick" x={sx(v)} y={height - PAD.bottom + 18} textAnchor="middle">
                    {Math.round(v * 100)}
                  </text>
                </g>
              ))}
              {Array.from({ length: Math.floor(yMax / yStep) + 1 }, (_, i) => i * yStep).map((e) => (
                <g key={`y${e}`}>
                  <line className="grid" x1={PAD.left} x2={width - PAD.right} y1={sy(e)} y2={sy(e)} />
                  <text className="tick" x={PAD.left - 6} y={sy(e) + 4} textAnchor="end">
                    {e}
                  </text>
                </g>
              ))}
              <rect className="frame" x={PAD.left} y={PAD.top} width={width - PAD.left - PAD.right} height={height - PAD.top - PAD.bottom} />
              <text className="axis-label" x={(PAD.left + width - PAD.right) / 2} y={height - 8} textAnchor="middle">
                Fiber volume fraction (%)
              </text>
              <text className="axis-label" transform={`translate(14 ${(PAD.top + height - PAD.bottom) / 2}) rotate(-90)`} textAnchor="middle">
                Young’s modulus (GPa)
              </text>
              <polyline className="cool-path" points={line((v) => longitudinalModulus(f, m, v))} />
              <polyline className="cool-path is-kept" points={line((v) => transverseModulus(f, m, v))} />
              <line className="point-drop" x1={sx(vf)} x2={sx(vf)} y1={PAD.top} y2={height - PAD.bottom} />
              <circle className="phase-point" cx={sx(vf)} cy={sy(el)} r={6} />
              <circle className="phase-point" cx={sx(vf)} cy={sy(et)} r={6} />
            </svg>
          </div>
          <ul className="chart-legend" aria-label="Legend">
            <li>
              <svg width="30" height="10" aria-hidden="true">
                <line className="cool-path" x1="1" x2="29" y1="5" y2="5" />
              </svg>
              Along the fibers (rule of mixtures)
            </li>
            <li>
              <svg width="30" height="10" aria-hidden="true">
                <line className="cool-path is-kept" x1="1" x2="29" y1="5" y2="5" />
              </svg>
              Across the fibers (inverse rule)
            </li>
          </ul>
        </ChartFrame>

        <aside className="explorer-panel" aria-live="polite">
          <section className="compare-card">
            <span className="lesson-branch">
              {Math.round(vf * 100)}% <RichText text={f.name} /> in <RichText text={m.name} />
            </span>
            <dl className="ss-facts">
              <dt>Stiffness along the fibers</dt>
              <dd>{fmt(el)} GPa</dd>
              <dt>Stiffness across the fibers</dt>
              <dd>{fmt(et)} GPa</dd>
              <dt>Density</dt>
              <dd>{rho.toFixed(2)} g/cm³</dd>
              <dt>Load carried by the fibers</dt>
              <dd>{Math.round(share * 100)}%</dd>
            </dl>
            <p className="phase-explain">
              E<sub>along</sub> = E<sub>f</sub>V<sub>f</sub> + E<sub>m</sub>V<sub>m</sub> and E<sub>across</sub> = E<sub>f</sub>E<sub>m</sub> / (E
              <sub>f</sub>V<sub>m</sub> + E<sub>m</sub>V<sub>f</sub>). Across the fibers the soft matrix carries the load, so stiffness stays low.
            </p>
          </section>
          <section className="compare-card">
            <h2>Stiffness per weight (E/ρ)</h2>
            <ul className="phase-list">
              {rows.map((r) => (
                <li key={r.name}>
                  <span className="phase-name">{r.name}</span>
                  <span className="compare-bar" aria-hidden="true">
                    <span style={{ width: `${(r.e / r.rho / bestSpecific) * 100}%` }} />
                  </span>
                  <span className="phase-frac">{fmt(r.e / r.rho)}</span>
                </li>
              ))}
            </ul>
            <p className="compare-note">GPa per g/cm³. Metals are about 25 in every direction; a composite is only that good along its fibers.</p>
          </section>
          <button type="button" className="link-button" onClick={() => onOpenChapter('rule-of-mixtures')}>
            Read the Library chapter <Icon name="arrow-right" size={16} />
          </button>
        </aside>
      </div>
    </main>
  )
}
