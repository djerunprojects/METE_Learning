import { useEffect, useState } from 'react'
import { hklLabel, LATTICES, pattern, PRESETS, TUBES } from '../../game/xrd'
import type { CubicLattice } from '../../game/xrd'
import { Icon } from '../../ui/Icon'
import { BackLink } from './MaterialTools'
import { useWidth } from './useWidth'
import { ChartFrame } from './ChartFrame'

const PAD = { left: 48, right: 16, top: 28, bottom: 46 }
const X_MIN = 10
const X_MAX = 150

export function XrdTool({ onBack, onOpenChapter, onUse }: { onBack: () => void; onOpenChapter: (id: string) => void; onUse: () => void }) {
  const [lattice, setLattice] = useState<CubicLattice>('bcc')
  const [a, setA] = useState(0.2866)
  const [tubeId, setTubeId] = useState('cu')
  const [boxRef, width] = useWidth<HTMLDivElement>()
  useEffect(onUse, [onUse])

  const tube = TUBES.find((t) => t.id === tubeId)!
  const peaks = pattern(lattice, a, tube.wavelength, X_MAX).filter((p) => p.twoTheta >= X_MIN)
  const preset = PRESETS.find((p) => p.lattice === lattice && Math.abs(p.a - a) < 1e-6)
  const height = Math.round(Math.min(420, Math.max(280, width * 0.5)))
  const sx = (t: number) => PAD.left + ((t - X_MIN) / (X_MAX - X_MIN)) * (width - PAD.left - PAD.right)
  const sy = (i: number) => height - PAD.bottom - (i / 110) * (height - PAD.top - PAD.bottom)
  // Label peaks that are not too close to the previous labeled one.
  const minGap = 34
  let lastX = -Infinity
  const labeled = new Set<number>()
  peaks.forEach((p, i) => {
    if (sx(p.twoTheta) - lastX >= minGap) {
      labeled.add(i)
      lastX = sx(p.twoTheta)
    }
  })
  const rule = LATTICES.find((l) => l.id === lattice)!

  return (
    <main className="library tool-page tool-wide">
      <BackLink label="Tools" onBack={onBack} />
      <h1>XRD pattern simulator</h1>
      <p className="skills-intro">
        X-rays reflect from crystal planes where Bragg’s law holds: nλ = 2d sin θ. In a cubic crystal d = a / √(h² + k² + l²), and the
        lattice type decides which planes give peaks at all.
      </p>

      <div className="explorer-layout">
        <ChartFrame>
          <div className="chart-box" ref={boxRef}>
            <svg
              className="phase-svg ttt-svg"
              width={width}
              height={height}
              role="img"
              aria-label={`Diffraction pattern with ${peaks.length} peaks. The first is ${peaks[0] ? `${hklLabel(peaks[0].hkl)} at ${peaks[0].twoTheta.toFixed(1)} degrees` : 'none'}. The table lists all peaks.`}
            >
              {[10, 30, 50, 70, 90, 110, 130, 150].map((t) => (
                <g key={`x${t}`}>
                  <line className="grid" x1={sx(t)} x2={sx(t)} y1={PAD.top} y2={height - PAD.bottom} />
                  <text className="tick" x={sx(t)} y={height - PAD.bottom + 18} textAnchor="middle">
                    {t}
                  </text>
                </g>
              ))}
              {[0, 50, 100].map((y) => (
                <g key={`y${y}`}>
                  <line className="grid" x1={PAD.left} x2={width - PAD.right} y1={sy(y)} y2={sy(y)} />
                  <text className="tick" x={PAD.left - 6} y={sy(y) + 4} textAnchor="end">
                    {y}
                  </text>
                </g>
              ))}
              <rect className="frame" x={PAD.left} y={PAD.top} width={width - PAD.left - PAD.right} height={height - PAD.top - PAD.bottom} />
              <text className="axis-label" x={(PAD.left + width - PAD.right) / 2} y={height - 8} textAnchor="middle">
                Diffraction angle 2θ (degrees)
              </text>
              <text className="axis-label" transform={`translate(14 ${(PAD.top + height - PAD.bottom) / 2}) rotate(-90)`} textAnchor="middle">
                Relative intensity
              </text>
              {peaks.map((p, i) => (
                <g key={hklLabel(p.hkl)}>
                  <line className="xrd-peak" x1={sx(p.twoTheta)} x2={sx(p.twoTheta)} y1={sy(0)} y2={sy(Math.max(p.intensity, 1.5))} />
                  {labeled.has(i) && (
                    <text className="field-label small" x={sx(p.twoTheta)} y={sy(Math.max(p.intensity, 1.5)) - 6} textAnchor="middle">
                      {p.hkl.join('')}
                    </text>
                  )}
                </g>
              ))}
            </svg>
          </div>

          <div className="explorer-sliders">
            <label className="tool-label">
              <span>Preset</span>
              <select
                className="tool-select"
                value={preset?.id ?? ''}
                onChange={(e) => {
                  const p = PRESETS.find((x) => x.id === e.target.value)
                  if (p) {
                    setLattice(p.lattice)
                    setA(p.a)
                  }
                }}
              >
                <option value="" disabled>
                  Custom
                </option>
                {PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.lattice.toUpperCase() === 'DIAMOND' ? 'diamond cubic' : p.lattice.toUpperCase()}, a = {p.a} nm)
                  </option>
                ))}
              </select>
            </label>
            <div className="segmented" role="radiogroup" aria-label="Lattice">
              {LATTICES.map((l) => (
                <button key={l.id} type="button" role="radio" aria-checked={lattice === l.id} className={lattice === l.id ? 'is-active' : ''} aria-label={l.name} onClick={() => setLattice(l.id)}>
                  {l.short}
                </button>
              ))}
            </div>
            <label className="tool-label tool-range">
              <span>
                Lattice parameter a: <strong>{a.toFixed(4)}</strong> nm
              </span>
              <input type="range" min={0.25} max={0.6} step={0.0005} value={a} onChange={(e) => setA(Number(e.target.value))} aria-valuetext={`${a.toFixed(4)} nanometers`} />
            </label>
            <div className="segmented" role="radiogroup" aria-label="X-ray tube">
              {TUBES.map((t) => (
                <button key={t.id} type="button" role="radio" aria-checked={tubeId === t.id} className={tubeId === t.id ? 'is-active' : ''} aria-label={`${t.name}, ${t.wavelength} nanometers`} onClick={() => setTubeId(t.id)}>
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </ChartFrame>

        <aside className="explorer-panel" aria-live="polite">
          <section className="compare-card">
            <span className="lesson-branch">
              {rule.name} · {tube.name}, λ = {tube.wavelength} nm
            </span>
            <h2>{rule.rule}</h2>
            <table className="ell-table">
              <thead>
                <tr>
                  <th scope="col">hkl</th>
                  <th scope="col">2θ (°)</th>
                  <th scope="col">d (nm)</th>
                  <th scope="col">I</th>
                </tr>
              </thead>
              <tbody>
                {peaks.map((p) => (
                  <tr key={hklLabel(p.hkl)}>
                    <td>{hklLabel(p.hkl)}</td>
                    <td>{p.twoTheta.toFixed(2)}</td>
                    <td>{p.d.toFixed(4)}</td>
                    <td>{Math.round(p.intensity)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="phase-explain">
              <strong>Try it:</strong> switch between BCC and FCC with the same lattice parameter. The missing peaks tell the lattices apart;
              the peak positions give the lattice parameter.
            </p>
            <p className="compare-note">
              Peak positions are exact. Heights are simplified (multiplicity, structure factor, Lorentz-polarization and a smooth fall-off),
              so they show trends rather than the exact values of a reference pattern.
            </p>
          </section>
          <button type="button" className="link-button" onClick={() => onOpenChapter('xrd')}>
            Read the Library chapter <Icon name="arrow-right" size={16} />
          </button>
        </aside>
      </div>
    </main>
  )
}
