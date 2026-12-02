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

// ---------------------------------------------------------------------------
// TEM column, centered on x = 200. Rows: gun 18–52, condenser 75, specimen 115, objective 150,
// aperture 181, projector 225, screen 285.
// ---------------------------------------------------------------------------

const lens = (y: number) => `M140 ${y} Q200 ${y - 12} 260 ${y} Q200 ${y + 12} 140 ${y} Z`

const temColumn: DiagramArt = {
  viewBox: '0 0 400 310',
  outlined: true,
  regions: [
    { id: 'gun', d: poly([[150, 12], [250, 12], [250, 56], [150, 56]]), label: [300, 34] },
    { id: 'condenser', d: poly([[130, 63], [270, 63], [270, 87], [130, 87]]), label: [300, 75] },
    { id: 'specimen', d: poly([[150, 104], [250, 104], [250, 126], [150, 126]]), label: [300, 115] },
    { id: 'objective', d: poly([[130, 138], [270, 138], [270, 162], [130, 162]]), label: [300, 150] },
    { id: 'aperture', d: poly([[130, 171], [270, 171], [270, 191], [130, 191]]), label: [300, 181] },
    { id: 'projector', d: poly([[130, 213], [270, 213], [270, 237], [130, 237]]), label: [300, 225] },
    { id: 'screen', d: poly([[110, 274], [290, 274], [290, 298], [110, 298]]), label: [318, 286] },
  ],
  overlay: (
    <>
      <path d="M180 18 L200 44 L220 18" className="sketch-outline" />
      <line x1={170} y1={50} x2={192} y2={50} className="sketch-outline" />
      <line x1={208} y1={50} x2={230} y2={50} className="sketch-outline" />
      <path d={lens(75)} className="sketch-outline is-thin" />
      <line x1={160} y1={115} x2={240} y2={115} className="sketch-outline" />
      <path d={lens(150)} className="sketch-outline is-thin" />
      <line x1={140} y1={181} x2={194} y2={181} className="sketch-outline" />
      <line x1={206} y1={181} x2={260} y2={181} className="sketch-outline" />
      <path d={lens(225)} className="sketch-outline is-thin" />
      <rect x={120} y={282} width={160} height={8} className="sketch-outline is-thin" />
      <path d="M200 46 L166 75 L184 115 L180 150 L200 181 L172 225 L132 284" className="sketch-line is-dashed" />
      <path d="M200 46 L234 75 L216 115 L220 150 L200 181 L228 225 L268 284" className="sketch-line is-dashed" />
    </>
  ),
}

// ---------------------------------------------------------------------------
// Ternary isothermal section. Corners: X (210,30), Y (50,260), Z (370,260).
// ---------------------------------------------------------------------------

const tA: Pt = [210, 100]
const tB: Pt = [112, 232]
const tC: Pt = [308, 232]

const ternary: DiagramArt = {
  viewBox: '0 0 420 290',
  regions: [
    { id: 'alpha', d: poly([[210, 30], [170, 87.5], tA, [250, 87.5]]), label: [210, 72] },
    { id: 'beta', d: poly([[50, 260], [90, 202.5], tB, [130, 260]]), label: [92, 242] },
    { id: 'gamma', d: poly([[370, 260], [330, 202.5], tC, [290, 260]]), label: [328, 242] },
    { id: 'alpha_beta', d: poly([[170, 87.5], tA, tB, [90, 202.5]]), label: [138, 150] },
    { id: 'alpha_gamma', d: poly([[250, 87.5], [330, 202.5], tC, tA]), label: [282, 150] },
    { id: 'beta_gamma', d: poly([[130, 260], tB, tC, [290, 260]]), label: [210, 250] },
    { id: 'three_phase', d: poly([tA, tB, tC]), label: [210, 190] },
  ],
  overlay: (
    <>
      <path d={poly([[210, 30], [50, 260], [370, 260]])} className="phase-line" />
      <path d={poly([tA, tB, tC])} className="phase-line" />
      <path d={`M170 87.5 L${tA[0]} ${tA[1]} L250 87.5`} className="phase-line" />
      <path d={`M90 202.5 L${tB[0]} ${tB[1]} L130 260`} className="phase-line" />
      <path d={`M330 202.5 L${tC[0]} ${tC[1]} L290 260`} className="phase-line" />
      <line x1={180} y1={90.6} x2={96} y2={210.6} className="phase-line is-dashed" />
      <line x1={200} y1={96.9} x2={106} y2={224} className="phase-line is-dashed" />
      <line x1={240} y1={90.6} x2={324} y2={210.6} className="phase-line is-dashed" />
      <line x1={220} y1={96.9} x2={314} y2={224} className="phase-line is-dashed" />
      <line x1={116} y1={238} x2={304} y2={238} className="phase-line is-dashed" />
      <text x={210} y={22} textAnchor="middle" className="diagram-note">
        X
      </text>
      <text x={40} y={274} textAnchor="middle" className="diagram-note">
        Y
      </text>
      <text x={380} y={274} textAnchor="middle" className="diagram-note">
        Z
      </text>
    </>
  ),
}

// ---------------------------------------------------------------------------
// Ferroelectric hysteresis loop. Axes cross at (210,150); upper branch meets E = 0 at (210,88.5).
// ---------------------------------------------------------------------------

const ferroLoop: DiagramArt = {
  viewBox: '0 0 400 290',
  regions: [
    { id: 'saturation', d: circle(350, 60, 12), label: [372, 84] },
    { id: 'remanent', d: circle(210, 88.5, 12), label: [186, 74] },
    { id: 'coercive', d: circle(260, 150, 12), label: [286, 134] },
  ],
  overlay: (
    <>
      <line x1={50} y1={150} x2={380} y2={150} className="axis" />
      <line x1={210} y1={270} x2={210} y2={24} className="axis" />
      <text x={380} y={168} textAnchor="end" className="axis-label">
        Electric field E →
      </text>
      <text x={216} y={30} className="axis-label">
        Polarization P ↑
      </text>
      <path d="M70 240 C150 238, 230 230, 260 150 C285 90, 320 68, 350 60" className="curve" />
      <path d="M350 60 C270 62, 190 70, 160 150 C135 210, 100 232, 70 240" className="curve" />
      <circle cx={210} cy={88.5} r={3.5} className="phase-point" />
      <circle cx={260} cy={150} r={3.5} className="phase-point" />
    </>
  ),
}

export const plusDiagramArt = {
  evans_diagram: evans,
  passivation_curve: passivation,
  case_profile: caseProfile,
  weibull_curves: weibull,
  tem_column: temColumn,
  ternary_section: ternary,
  ferro_loop: ferroLoop,
} satisfies Record<string, DiagramArt>
