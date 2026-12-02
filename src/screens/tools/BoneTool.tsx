import { useEffect, useState } from 'react'
import { BONES, IMPLANTS, implantLoadShare, shieldingRisk } from '../../game/implant'
import { Icon } from '../../ui/Icon'
import { BackLink } from './MaterialTools'
import { ChartFrame } from './ChartFrame'
import { useWidth } from './useWidth'

const PAD = { left: 16, right: 16, top: 10, bottom: 44 }
const ROW = 30
const MIN = 0.5
const MAX = 500
const TICKS = [1, 10, 100]
const RISK_TEXT = {
  low: 'Low: the implant is about as stiff as the bone, so the bone keeps carrying load and stays strong.',
  moderate: 'Moderate: the implant takes most of the load; some bone loss next to it is possible.',
  high: 'High: the implant carries nearly all the load, so the bone around it is “shielded” and slowly thins.',
} as const

/** Compares the stiffness of bone and implant materials and shows how load would be shared (stress shielding). */
export function BoneTool({ onBack, onOpenChapter, onUse }: { onBack: () => void; onOpenChapter: (id: string) => void; onUse: () => void }) {
  const [implantId, setImplantId] = useState('ti64')
  const [boneId, setBoneId] = useState('cortical')
  const [boxRef, width] = useWidth<HTMLDivElement>()
  useEffect(onUse, [onUse])

  const implant = IMPLANTS.find((m) => m.id === implantId)!
  const bone = BONES.find((b) => b.id === boneId)!
  const share = implantLoadShare(implant.e, bone.e)
  const risk = shieldingRisk(implant.e, bone.e)
  const rows = [...BONES, ...[...IMPLANTS].sort((a, b) => b.e - a.e)]

  // Labels sit above each bar, so the chart works at phone width.
  const height = PAD.top + rows.length * ROW + PAD.bottom
  const sx = (e: number) => PAD.left + (Math.log10(e / MIN) / Math.log10(MAX / MIN)) * (width - PAD.left - PAD.right)

  return (
    <main className="library tool-page tool-wide">
      <BackLink label="Tools" onBack={onBack} />
      <h1>Bone and implant stiffness</h1>
      <p className="skills-intro">
        Compare how stiff implant materials are next to bone. An implant much stiffer than the bone around it carries most of the load, and the
        unloaded bone slowly thins: <strong>stress shielding</strong>.
      </p>

      <div className="composite-pickers">
        <label className="tool-label">
          <span>Implant material</span>
          <select className="tool-select" value={implantId} onChange={(e) => setImplantId(e.target.value)}>
            {IMPLANTS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.e} GPa)
              </option>
            ))}
          </select>
        </label>
        <label className="tool-label">
          <span>Bone next to it</span>
          <select className="tool-select" value={boneId} onChange={(e) => setBoneId(e.target.value)}>
            {BONES.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} ({b.e} GPa)
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="explorer-layout">
        <ChartFrame>
          <div className="chart-box" ref={boxRef}>
            <svg
              className="phase-svg stiff-svg"
              width={width}
              height={height}
              role="img"
              aria-label={`Young’s modulus of bone and implant materials on a log scale. ${implant.name}: ${implant.e} GPa; ${bone.name}: ${bone.e} GPa.`}
            >
              <rect className="stiff-band" x={sx(Math.max(MIN, bone.e / 2))} y={PAD.top} width={sx(Math.min(MAX, bone.e * 2)) - sx(Math.max(MIN, bone.e / 2))} height={rows.length * ROW} />
              {TICKS.map((t) => (
                <g key={t}>
                  <line className="grid" x1={sx(t)} x2={sx(t)} y1={PAD.top} y2={PAD.top + rows.length * ROW} />
                  <text className="tick" x={sx(t)} y={PAD.top + rows.length * ROW + 18} textAnchor="middle">
                    {t}
                  </text>
                </g>
              ))}
              {rows.map((m, i) => {
                const y = PAD.top + i * ROW
                const cls = m.id === implant.id ? ' is-selected' : m.id === bone.id ? ' is-bone' : m.group === 'bone' ? ' is-bone-other' : ''
                return (
                  <g key={m.id}>
                    <text className={`stiff-label${cls}`} x={PAD.left} y={y + 12}>
                      {m.name} · {m.e} GPa
                    </text>
                    <rect className={`stiff-bar${cls}`} x={PAD.left} y={y + 16} width={Math.max(2, sx(m.e) - PAD.left)} height={8} rx={2} />
                  </g>
                )
              })}
              <text className="axis-label" x={(PAD.left + width - PAD.right) / 2} y={height - 6} textAnchor="middle">
                Young’s modulus (GPa, log scale)
              </text>
            </svg>
          </div>
          <p className="chart-note">The shaded band marks stiffness within a factor of 2 of the chosen bone.</p>
        </ChartFrame>

        <aside className="explorer-panel" aria-live="polite">
          <section className="compare-card">
            <span className="lesson-branch">
              {implant.name} in {bone.name.toLowerCase()}
            </span>
            <dl className="ss-facts">
              <dt>Stiffer than the bone by</dt>
              <dd>{implant.e >= bone.e ? `${(implant.e / bone.e).toPrecision(2)}×` : `${(bone.e / implant.e).toPrecision(2)}× softer`}</dd>
              <dt>Load carried by the implant</dt>
              <dd>{Math.round(share * 100)}%</dd>
              <dt>Stress shielding risk</dt>
              <dd className={`risk is-${risk}`}>{risk[0].toUpperCase() + risk.slice(1)}</dd>
            </dl>
            <p className="phase-explain">{RISK_TEXT[risk]}</p>
            <p className="compare-note">
              Load share for an implant and bone of the same cross-section, bonded and stretched together: each carries load in proportion to its
              stiffness. Real implants differ in shape and fixation, so this shows the trend, not a design value.
            </p>
          </section>
          <button type="button" className="link-button" onClick={() => onOpenChapter('metallic-implants')}>
            Read the Library chapter <Icon name="arrow-right" size={16} />
          </button>
        </aside>
      </div>
    </main>
  )
}
