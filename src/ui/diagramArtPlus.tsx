import type { DiagramArt } from './diagramArt'

// SVG drawings for the diagrams added with the newer skills (corrosion kinetics, surface hardening,
// ceramic strength, and later TEM, ternary diagrams and ferroelectrics). Region ids must match
// `src/content/diagrams.ts`. All drawings are schematic: shapes and trends are right, numbers are not.

type Pt = [number, number]
const poly = (pts: Pt[]) => `${pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')} Z`
const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z`

/** Axes with labels (a plain function, not a component, so this file only exports data). */
function axes({ x0, y0, x1, y1, xLabel, yLabel }: { x0: number; y0: number; x1: number; y1: number; xLabel: string; yLabel: string }) {
  const mid = (y0 + y1) / 2
  return (
    <>
      <line x1={x0} y1={y0} x2={x1} y2={y0} className="axis" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} className="axis" />
      <text x={x1} y={y0 + 24} textAnchor="end" className="axis-label">
        {xLabel}
      </text>
      <text x={16} y={mid} textAnchor="middle" className="axis-label" transform={`rotate(-90 16 ${mid})`}>
        {yLabel}
      </text>
    </>
  )
}

// ---------------------------------------------------------------------------
// Evans diagram. Anodic line (60,210)→(370,40); cathodic line (60,50)→(370,230); they cross at (202,132).
// ---------------------------------------------------------------------------

const evans: DiagramArt = {
  viewBox: '0 0 400 285',
  regions: [
    { id: 'cathodic', d: poly([[62, 38], [186, 110], [186, 132], [62, 62]]), label: [112, 60] },
    { id: 'anodic', d: poly([[62, 198], [186, 130], [186, 152], [62, 222]]), label: [112, 204] },
    { id: 'corrosion_point', d: circle(202, 132, 11), label: [228, 132] },
  ],
  overlay: (
    <>
      <path d="M60 210 L370 40" className="curve is-thin" />
      <path d="M60 50 L370 230" className="curve is-thin" />
      <line x1={202} y1={132} x2={202} y2={250} className="phase-line is-dotted" />
      <line x1={50} y1={132} x2={202} y2={132} className="phase-line is-dotted" />
      <circle cx={202} cy={132} r={3.5} className="phase-point" />
      <text x={330} y={97} textAnchor="middle" className="diagram-note is-small">
        M → Mⁿ⁺ + ne⁻
      </text>
      <text x={320} y={178} textAnchor="middle" className="diagram-note is-small">
        2H⁺ + 2e⁻ → H₂
      </text>
      <text x={54} y={127} className="diagram-note is-small">
        E_corr
      </text>
      <text x={202} y={262} textAnchor="middle" className="axis-label">
        i_corr
      </text>
      {axes({ x0: 50, y0: 250, x1: 385, y1: 20, xLabel: 'log current density →', yLabel: 'Potential E →' })}
    </>
  ),
}

// ---------------------------------------------------------------------------
// Active–passive anodic polarization curve. Bands: active 170–250, transition 148–170, passive 72–148, transpassive 20–72.
// ---------------------------------------------------------------------------

const passivation: DiagramArt = {
  viewBox: '0 0 400 285',
  outlined: true,
  regions: [
    { id: 'active', d: poly([[50, 170], [375, 170], [375, 250], [50, 250]]), label: [330, 215] },
    { id: 'active_passive', d: poly([[50, 148], [375, 148], [375, 170], [50, 170]]), label: [330, 159] },
    { id: 'passive', d: poly([[50, 72], [375, 72], [375, 148], [50, 148]]), label: [330, 110] },
    { id: 'transpassive', d: poly([[50, 20], [375, 20], [375, 72], [50, 72]]), label: [70, 44] },
  ],
  overlay: (
    <>
      <path d="M60 244 C150 230, 222 204, 234 170 C240 150, 160 152, 112 148 L112 72 C150 60, 260 45, 360 28" className="curve" />
      <line x1={234} y1={170} x2={234} y2={250} className="phase-line is-dotted" />
      <text x={234} y={262} textAnchor="middle" className="axis-label">
        i_crit
      </text>
      <text x={112} y={262} textAnchor="middle" className="axis-label">
        i_pass
      </text>
      {axes({ x0: 50, y0: 250, x1: 385, y1: 20, xLabel: 'log current density →', yLabel: 'Potential E →' })}
    </>
  ),
}

// ---------------------------------------------------------------------------
// Case hardness profile. Curve crosses 50 HRC (y = 100) at about x = 168.
// ---------------------------------------------------------------------------

const caseProfile: DiagramArt = {
  viewBox: '0 0 400 285',
  outlined: true,
  regions: [
    { id: 'case', d: poly([[50, 28], [168, 28], [168, 250], [50, 250]]), label: [109, 22] },
    { id: 'transition', d: poly([[168, 28], [240, 28], [240, 250], [168, 250]]), label: [204, 22] },
    { id: 'core', d: poly([[240, 28], [375, 28], [375, 250], [240, 250]]), label: [308, 22] },
  ],
  overlay: (
    <>
      <path d="M52 50 L110 52 C160 58, 180 150, 240 185 C270 195, 320 196, 372 196" className="curve" />
      <line x1={50} y1={100} x2={375} y2={100} className="phase-line is-dashed" />
      <text x={372} y={94} textAnchor="end" className="diagram-note is-small">
        50 HRC
      </text>
      <line x1={168} y1={100} x2={168} y2={250} className="phase-line is-dotted" />
      {axes({ x0: 50, y0: 250, x1: 385, y1: 20, xLabel: 'Depth below the surface →', yLabel: 'Hardness →' })}
    </>
  ),
}

// ---------------------------------------------------------------------------
// Weibull failure-probability curves. y = 250 − 205·P; both curves pass near (230,145).
// ---------------------------------------------------------------------------

const weibull: DiagramArt = {
  viewBox: '0 0 400 285',
  regions: [
    { id: 'high_m', d: circle(244, 74, 12), label: [222, 62] },
    { id: 'low_m', d: circle(156, 201, 12), label: [178, 216] },
  ],
  overlay: (
    <>
      <path d="M80 248 L190 247 C215 246, 220 200, 230 145 C240 90, 245 47, 270 45 L372 45" className="curve" />
      <path d="M60 240 C140 228, 180 180, 230 145 C280 110, 320 62, 372 52" className="curve is-thin" />
      <line x1={50} y1={45} x2={375} y2={45} className="phase-line is-dashed" />
      <text x={54} y={40} className="diagram-note is-small">
        P = 1
      </text>
      {axes({ x0: 50, y0: 250, x1: 385, y1: 20, xLabel: 'Applied stress →', yLabel: 'Probability of failure →' })}
    </>
  ),
}

export const plusDiagramArt = {
  evans_diagram: evans,
  passivation_curve: passivation,
  case_profile: caseProfile,
  weibull_curves: weibull,
} satisfies Record<string, DiagramArt>
