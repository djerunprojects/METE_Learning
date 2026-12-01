import { useEffect, useState } from 'react'
import { materials } from '../../content/library/materials'
import type { MaterialEntry } from '../../content/library/materials'
import { buildCurve, clipCurve } from '../../game/stressStrain'
import type { Curve } from '../../game/stressStrain'
import { Icon } from '../../ui/Icon'
import { RichText } from '../../ui/RichText'
import { BackLink, MaterialPicker } from './MaterialTools'
import { useWidth } from './useWidth'
import { ChartFrame } from './ChartFrame'

const byId = new Map(materials.map((m) => [m.id, m]))
const DEFAULTS = ['steel-1020', 'al-6061', 'ti-6al-4v']
const PAD = { left: 58, right: 16, top: 16, bottom: 46 }
const fmt = (v: number) => (Math.abs(v) >= 100 ? Math.round(v).toLocaleString('en-US') : Number(v.toPrecision(3)).toString())
const STYLES = ['solid', 'dashed', 'dotted'] as const

/** A rounded axis maximum: 1, 2, 2.5 or 5 × a power of ten. */
function niceMax(v: number) {
  const p = 10 ** Math.floor(Math.log10(v))
  for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= v) return m * p
  return 10 * p
}
const ticks = (max: number) => {
  const step = niceMax(max) / 5
  return Array.from({ length: 6 }, (_, i) => i * step)
}

export function StressStrainTool({ onBack, onOpenMaterial, onUse }: { onBack: () => void; onOpenMaterial: (id: string) => void; onUse: () => void }) {
  const [ids, setIds] = useState(DEFAULTS.filter((id) => byId.has(id)))
  const [shade, setShade] = useState<'none' | 'toughness' | 'resilience'>('toughness')
  const [zoom, setZoom] = useState(false)
  const [asTable, setAsTable] = useState(false)
  const [boxRef, width] = useWidth<HTMLDivElement>()
  useEffect(onUse, [onUse])

  const chosen = ids.map((id) => byId.get(id)).filter((m): m is MaterialEntry => Boolean(m))
  const curves: { m: MaterialEntry; c: Curve }[] = chosen.map((m) => ({ m, c: buildCurve(m) }))
  const xMax = niceMax(Math.max(0.1, ...curves.map(({ c }) => (zoom ? c.elasticStrain * 2.5 : c.fractureStrain))) * 1.02)
  const yMax = niceMax(Math.max(1, ...curves.map(({ c }) => c.uts)) * 1.08)
  const height = Math.round(Math.min(520, Math.max(320, width * 0.62)))
  const sx = (x: number) => PAD.left + (x / xMax) * (width - PAD.left - PAD.right)
  const sy = (y: number) => height - PAD.bottom - (y / yMax) * (height - PAD.top - PAD.bottom)
  const path = (pts: [number, number][]) => pts.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(' ')
  const set = (i: number, id: string) => setIds((cur) => (id ? (i < cur.length ? cur.map((v, j) => (j === i ? id : v)) : [...cur, id]) : cur.filter((_, j) => j !== i)))

  return (
    <main className="library tool-page tool-wide">
      <BackLink label="Tools" onBack={onBack} />
      <h1>Stress–strain explorer</h1>
      <p className="skills-intro">
        Engineering stress–strain curves drawn from each material’s listed properties. The marked points (yield, tensile strength,
        fracture) are data; the shape between them is idealized.
      </p>

      <div className="compare-pickers">
        {[0, 1, 2].map((i) =>
          i <= ids.length ? (
            <div key={i} className="compare-picker">
              <span className="lesson-branch">
                <span className={`curve-swatch curve-${i + 1}`} aria-hidden="true" /> Material {i + 1} ({STYLES[i]} line)
              </span>
              <div className="compare-picker-row">
                <MaterialPicker label={`Material ${i + 1}`} value={ids[i] ?? ''} exclude={ids} onChange={(id) => set(i, id)} />
                {i < ids.length && ids.length > 1 && (
                  <button type="button" className="icon-button" aria-label={`Remove material ${i + 1}`} onClick={() => set(i, '')}>
                    <Icon name="x" size={20} />
                  </button>
                )}
              </div>
            </div>
          ) : null,
        )}
      </div>

      <div className="tool-controls">
        <div className="segmented" role="radiogroup" aria-label="Shade">
          {(
            [
              ['none', 'No shading'],
              ['toughness', 'Toughness'],
              ['resilience', 'Resilience'],
            ] as const
          ).map(([v, label]) => (
            <button key={v} type="button" role="radio" aria-checked={shade === v} className={shade === v ? 'is-active' : ''} onClick={() => setShade(v)}>
              {label}
            </button>
          ))}
        </div>
        <button type="button" className="secondary" aria-pressed={zoom} onClick={() => setZoom((z) => !z)}>
          <Icon name="search" size={18} /> {zoom ? 'Show whole curves' : 'Zoom to elastic region'}
        </button>
        <button type="button" className="secondary" aria-pressed={asTable} onClick={() => setAsTable((t) => !t)}>
          <Icon name={asTable ? 'chart' : 'layers'} size={18} /> {asTable ? 'Show chart' : 'Show as table'}
        </button>
      </div>
      <p className="guide-explain">
        {shade === 'toughness' && (
          <>
            <strong>Toughness</strong> is the whole area under the curve: the energy a material absorbs per volume before it breaks.
          </>
        )}
        {shade === 'resilience' && (
          <>
            <strong>Resilience</strong> is the elastic area up to yield, σ<sub>y</sub>²/2E: energy stored and given back when unloaded.
          </>
        )}
        {shade === 'none' && <>The slope of the first straight part is Young’s modulus: steeper means stiffer.</>}
      </p>

      <div className="explorer-layout">
        <ChartFrame>
          {asTable ? (
            <div className="chart-table-wrap">
              <table className="chart-table">
                <caption className="sr-only">Stress–strain values</caption>
                <thead>
                  <tr>
                    <th scope="col">Material</th>
                    <th scope="col">E (GPa)</th>
                    <th scope="col">Yield (MPa)</th>
                    <th scope="col">Tensile (MPa)</th>
                    <th scope="col">Elongation (%)</th>
                    <th scope="col">Toughness (MJ/m³)</th>
                    <th scope="col">Resilience (MJ/m³)</th>
                  </tr>
                </thead>
                <tbody>
                  {curves.map(({ m, c }) => (
                    <tr key={m.id}>
                      <th scope="row">
                        <RichText text={m.name} />
                      </th>
                      <td>{fmt(m.modulus)}</td>
                      <td>{c.ductile ? `${fmt(c.yieldStress)}${c.yieldEstimated ? ' (assumed)' : ''}` : '–'}</td>
                      <td>{fmt(c.uts)}</td>
                      <td>{fmt(c.fractureStrain)}</td>
                      <td>{fmt(c.toughness)}</td>
                      <td>{fmt(c.resilience)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="chart-box" ref={boxRef}>
              <svg className="phase-svg ss-svg" width={width} height={height} role="img" aria-label="Stress–strain curves. Use the table view for the values.">
                {ticks(xMax).map((t) => (
                  <g key={`x${t}`}>
                    <line className="grid" x1={sx(t)} x2={sx(t)} y1={PAD.top} y2={height - PAD.bottom} />
                    <text className="tick" x={sx(t)} y={height - PAD.bottom + 18} textAnchor="middle">
                      {fmt(t)}
                    </text>
                  </g>
                ))}
                {ticks(yMax).map((t) => (
                  <g key={`y${t}`}>
                    <line className="grid" x1={PAD.left} x2={width - PAD.right} y1={sy(t)} y2={sy(t)} />
                    <text className="tick" x={PAD.left - 6} y={sy(t) + 4} textAnchor="end">
                      {fmt(t)}
                    </text>
                  </g>
                ))}
                <rect className="frame" x={PAD.left} y={PAD.top} width={width - PAD.left - PAD.right} height={height - PAD.top - PAD.bottom} />
                <text className="axis-label" x={(PAD.left + width - PAD.right) / 2} y={height - 8} textAnchor="middle">
                  Strain (%)
                </text>
                <text className="axis-label" transform={`translate(14 ${(PAD.top + height - PAD.bottom) / 2}) rotate(-90)`} textAnchor="middle">
                  Stress (MPa)
                </text>
                <svg x={PAD.left} y={PAD.top} width={width - PAD.left - PAD.right} height={height - PAD.top - PAD.bottom} overflow="hidden">
                  <g transform={`translate(${-PAD.left} ${-PAD.top})`}>
                    {curves.map(({ m, c }, i) => {
                      const pts = zoom ? clipCurve(c.points, xMax) : c.points
                      const last = pts[pts.length - 1]
                      return (
                        <g key={m.id} className={`curve curve-${i + 1}`}>
                          {shade === 'toughness' && <polygon className="curve-fill" points={`${path(pts)} ${sx(last[0])},${sy(0)}`} />}
                          {shade === 'resilience' && (
                            <polygon className="curve-fill" points={path([[0, 0], [c.elasticStrain, c.yieldStress], [c.elasticStrain, 0]])} />
                          )}
                          <polyline className={`curve-line is-${STYLES[i]}`} points={path(pts)} />
                          {c.ductile && <circle className="curve-point" cx={sx(c.elasticStrain)} cy={sy(c.yieldStress)} r={4.5} />}
                          {(!zoom || c.fractureStrain <= xMax) && (
                            <path
                              className="curve-point"
                              d={`M${sx(c.fractureStrain) - 5} ${sy(pts[pts.length - 1][1]) - 5}l10 10m0 -10l-10 10`}
                            />
                          )}
                        </g>
                      )
                    })}
                  </g>
                </svg>
              </svg>
            </div>
          )}
          <ul className="chart-legend" aria-label="Legend">
            {curves.map(({ m }, i) => (
              <li key={m.id}>
                <svg width="34" height="12" aria-hidden="true" className={`curve curve-${i + 1}`}>
                  <line className={`curve-line is-${STYLES[i]}`} x1="1" x2="33" y1="6" y2="6" />
                </svg>
                <RichText text={m.name} />
              </li>
            ))}
            <li>
              <svg width="12" height="12" aria-hidden="true" className="curve">
                <circle className="curve-point" cx="6" cy="6" r="4" />
              </svg>
              Yield
            </li>
            <li>
              <svg width="12" height="12" aria-hidden="true" className="curve">
                <path className="curve-point" d="M1 1l10 10m0 -10l-10 10" />
              </svg>
              Fracture
            </li>
          </ul>
        </ChartFrame>

        <aside className="explorer-panel">
          {curves.map(({ m, c }, i) => (
            <section key={m.id} className="compare-card">
              <span className="lesson-branch">
                Material {i + 1} · {c.ductile ? 'ductile' : 'brittle'}
              </span>
              <h2>
                <button type="button" className="link-button ss-name" onClick={() => onOpenMaterial(m.id)}>
                  <RichText text={m.name} />
                </button>
              </h2>
              <dl className="ss-facts">
                <dt>Young’s modulus</dt>
                <dd>{fmt(m.modulus)} GPa</dd>
                {c.ductile && (
                  <>
                    <dt>Yield strength</dt>
                    <dd>
                      {fmt(c.yieldStress)} MPa{c.yieldEstimated && ' (assumed: none listed)'}
                    </dd>
                  </>
                )}
                <dt>{m.strengthKind === 'tensile' ? 'Tensile strength' : m.strengthKind === 'flexural' ? 'Flexural strength' : 'Compressive strength'}</dt>
                <dd>{fmt(c.uts)} MPa</dd>
                <dt>Strain at fracture</dt>
                <dd>{fmt(c.fractureStrain)}%</dd>
                <dt>Toughness</dt>
                <dd>≈ {fmt(c.toughness)} MJ/m³</dd>
                <dt>Resilience (σy²/2E)</dt>
                <dd>≈ {fmt(c.resilience)} MJ/m³</dd>
              </dl>
              {!c.ductile && <p className="compare-note">Less than 1% elongation listed, so it is drawn as brittle: straight to fracture.</p>}
              {m.strengthKind !== 'tensile' && (
                <p className="compare-note">Only a {m.strengthKind} strength is listed; the real tensile strength is usually lower.</p>
              )}
            </section>
          ))}
        </aside>
      </div>
    </main>
  )
}
