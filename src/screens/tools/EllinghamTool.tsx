import { useEffect, useState } from 'react'
import { decompositionTemp, deltaG, GAS_LINES, lineById, log10PO2, OXIDES, reduction } from '../../game/ellingham'
import type { OxideLine } from '../../game/ellingham'
import { Icon } from '../../ui/Icon'
import { BackLink } from './MaterialTools'
import { useWidth } from './useWidth'
import { ChartFrame } from './ChartFrame'

const PAD = { left: 64, right: 16, top: 16, bottom: 46 }
const T_MIN = 0
const T_MAX = 2000
const G_MIN = -1300
const G_MAX = 100

const sup = (n: number) => String(n).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])

function verdict(metal: OxideLine, reducer: OxideLine): string {
  if (metal.id === reducer.id) return 'Pick a different reducing agent.'
  const r = reduction(metal, reducer, T_MIN, T_MAX)
  const who = reducer.reducer
  const what = metal.name
  if (r.kind === 'always') return `${who} can reduce ${what} at every temperature from ${T_MIN} to ${T_MAX} °C: its line lies below.`
  if (r.kind === 'never') return `${who} cannot reduce ${what} between ${T_MIN} and ${T_MAX} °C: its line lies above.`
  return `${who} can reduce ${what} ${r.kind} about ${Math.round(r.temp)} °C, where the lines cross.`
}

export function EllinghamTool({ onBack, onOpenChapter, onUse }: { onBack: () => void; onOpenChapter: (id: string) => void; onUse: () => void }) {
  const [metalId, setMetalId] = useState('feo')
  const [reducerId, setReducerId] = useState('co')
  const [temp, setTemp] = useState(1000)
  const [boxRef, width] = useWidth<HTMLDivElement>()
  useEffect(onUse, [onUse])

  const metal = lineById.get(metalId)!
  const reducer = lineById.get(reducerId)!
  const height = Math.round(Math.min(560, Math.max(340, width * 0.7)))
  const sx = (t: number) => PAD.left + ((t - T_MIN) / (T_MAX - T_MIN)) * (width - PAD.left - PAD.right)
  const sy = (g: number) => PAD.top + ((G_MAX - g) / (G_MAX - G_MIN)) * (height - PAD.top - PAD.bottom)
  const clipY = (g: number) => Math.max(G_MIN, Math.min(G_MAX, g))
  const seg = (l: OxideLine) => ({ x1: sx(T_MIN), y1: sy(clipY(deltaG(l, T_MIN))), x2: sx(T_MAX), y2: sy(clipY(deltaG(l, T_MAX))) })
  const r = reduction(metal, reducer, T_MIN, T_MAX)
  const cross = metal.id !== reducer.id && (r.kind === 'above' || r.kind === 'below') ? r.temp : null
  const decomp = decompositionTemp(metal)
  const ranked = [...OXIDES, ...GAS_LINES].map((l) => ({ l, g: deltaG(l, temp) })).sort((a, b) => b.g - a.g)

  return (
    <main className="library tool-page tool-wide">
      <BackLink label="Tools" onBack={onBack} />
      <h1>Ellingham diagram explorer</h1>
      <p className="skills-intro">
        Each line is the standard Gibbs energy for forming an oxide from its element, per mole of O₂. The lower the line, the more stable the
        oxide. An element can reduce another element’s oxide where its own line lies below.
      </p>

      <div className="explorer-layout">
        <ChartFrame>
          <div className="chart-box" ref={boxRef}>
            <svg
              className="phase-svg ttt-svg"
              width={width}
              height={height}
              role="img"
              aria-label={`Ellingham diagram. ${verdict(metal, reducer)} The table next to the chart lists every line at ${temp} °C.`}
            >
              {[0, 250, 500, 750, 1000, 1250, 1500, 1750, 2000].map((t) => (
                <g key={`x${t}`}>
                  <line className="grid" x1={sx(t)} x2={sx(t)} y1={PAD.top} y2={height - PAD.bottom} />
                  {t % 500 === 0 && (
                    <text className="tick" x={sx(t)} y={height - PAD.bottom + 18} textAnchor="middle">
                      {t}
                    </text>
                  )}
                </g>
              ))}
              {[0, -200, -400, -600, -800, -1000, -1200].map((g) => (
                <g key={`y${g}`}>
                  <line className={g === 0 ? 'phase-line' : 'grid'} x1={PAD.left} x2={width - PAD.right} y1={sy(g)} y2={sy(g)} />
                  <text className="tick" x={PAD.left - 6} y={sy(g) + 4} textAnchor="end">
                    {g}
                  </text>
                </g>
              ))}
              <rect className="frame" x={PAD.left} y={PAD.top} width={width - PAD.left - PAD.right} height={height - PAD.top - PAD.bottom} />
              <text className="axis-label" x={(PAD.left + width - PAD.right) / 2} y={height - 8} textAnchor="middle">
                Temperature (°C)
              </text>
              <text className="axis-label" transform={`translate(14 ${(PAD.top + height - PAD.bottom) / 2}) rotate(-90)`} textAnchor="middle">
                ΔG° (kJ per mol O₂)
              </text>
              {[...OXIDES, ...GAS_LINES]
                .filter((l) => l.id !== metal.id && l.id !== reducer.id)
                .map((l) => (
                  <line key={l.id} className="ell-line" {...seg(l)} />
                ))}
              <line className="phase-line is-dashed" x1={sx(temp)} x2={sx(temp)} y1={PAD.top} y2={height - PAD.bottom} />
              <g className="curve curve-2">
                <line className="curve-line is-dashed" {...seg(reducer)} />
              </g>
              <g className="curve curve-1">
                <line className="curve-line" {...seg(metal)} />
              </g>
              {cross !== null && <circle className="phase-point" cx={sx(cross)} cy={sy(deltaG(metal, cross))} r={7} />}
              {[
                { l: metal, cls: 'curve-1' },
                { l: reducer, cls: 'curve-2' },
              ].map(({ l, cls }, i) => {
                // Name each picked line near its left end: the oxide above its line, the reducer below.
                const g = clipY(deltaG(l, 80))
                return (
                  <text key={l.id} className={`field-label small ell-label ${cls}`} x={sx(80)} y={sy(g) + (i === 0 ? -8 : 18)}>
                    {l.name}
                  </text>
                )
              })}
            </svg>
          </div>
          <ul className="chart-legend" aria-label="Legend">
            <li>
              <svg width="30" height="10" aria-hidden="true" className="curve curve-1">
                <line className="curve-line" x1="1" x2="29" y1="5" y2="5" />
              </svg>
              {metal.reaction}
            </li>
            <li>
              <svg width="30" height="10" aria-hidden="true" className="curve curve-2">
                <line className="curve-line is-dashed" x1="1" x2="29" y1="5" y2="5" />
              </svg>
              {reducer.reaction}
            </li>
          </ul>

          <div className="explorer-sliders">
            <label className="tool-label">
              <span>Oxide to reduce</span>
              <select className="tool-select" value={metalId} onChange={(e) => setMetalId(e.target.value)}>
                {OXIDES.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name} ({o.reducer})
                  </option>
                ))}
              </select>
            </label>
            <label className="tool-label">
              <span>Reducing agent</span>
              <select className="tool-select" value={reducerId} onChange={(e) => setReducerId(e.target.value)}>
                <optgroup label="Carbon and gases">
                  {GAS_LINES.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.reducer}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Metals">
                  {OXIDES.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.reducer}
                    </option>
                  ))}
                </optgroup>
              </select>
            </label>
            <label className="tool-label tool-range">
              <span>
                Temperature: <strong>{temp}</strong> °C
              </span>
              <input type="range" min={T_MIN} max={T_MAX} step={25} value={temp} onChange={(e) => setTemp(Number(e.target.value))} aria-valuetext={`${temp} degrees Celsius`} />
            </label>
          </div>
        </ChartFrame>

        <aside className="explorer-panel" aria-live="polite">
          <section className="compare-card">
            <span className="lesson-branch">Result</span>
            <h2>{verdict(metal, reducer)}</h2>
            <dl className="ss-facts">
              <dt>ΔG° for {metal.name} at {temp} °C</dt>
              <dd>{Math.round(deltaG(metal, temp))} kJ/mol O₂</dd>
              <dt>ΔG° for {reducer.name} at {temp} °C</dt>
              <dd>{Math.round(deltaG(reducer, temp))} kJ/mol O₂</dd>
              <dt>Oxygen pressure in equilibrium with {metal.name}</dt>
              <dd>
                about 10{sup(Math.round(log10PO2(metal, temp)))} atm
              </dd>
              {decomp !== null && decomp < T_MAX && (
                <>
                  <dt>{metal.name} decomposes on its own above</dt>
                  <dd>about {Math.round(decomp)} °C</dd>
                </>
              )}
            </dl>
            <p className="phase-explain">
              <strong>Why carbon is special:</strong> 2C + O₂ → 2CO makes two moles of gas from one, so its entropy rises and its line falls
              with temperature. Hot enough, carbon can reduce almost any oxide, which is why blast furnaces work.
            </p>
            <p className="compare-note">
              Lines from standard enthalpies and entropies of formation at 25 °C (as tabulated in Gaskell), taken as constant. Melting and
              boiling of the metals are ignored, so values are approximate at high temperature.
            </p>
          </section>
          <section className="compare-card">
            <span className="lesson-branch">At {temp} °C, least to most stable</span>
            <table className="ell-table">
              <thead>
                <tr>
                  <th scope="col">Reaction</th>
                  <th scope="col">ΔG° (kJ)</th>
                </tr>
              </thead>
              <tbody>
                {ranked.map(({ l, g }) => (
                  <tr key={l.id} className={l.id === metal.id || l.id === reducer.id ? 'is-picked' : ''}>
                    <td>{l.name}</td>
                    <td>{Math.round(g)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <button type="button" className="link-button" onClick={() => onOpenChapter('ellingham-diagrams')}>
            Read the Library chapter <Icon name="arrow-right" size={16} />
          </button>
        </aside>
      </div>
    </main>
  )
}
