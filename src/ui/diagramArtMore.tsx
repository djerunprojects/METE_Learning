import type { DiagramArt } from './diagramArt'

// SVG drawings for the second set of diagrams. Region ids must match `src/content/diagrams.ts`.
// All drawings are schematic: shapes and trends are right, numbers are approximate.

type Pt = [number, number]
const poly = (pts: Pt[]) => `${pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')} Z`
const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z`
const ellipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${2 * rx} 0 a${rx} ${ry} 0 1 0 ${-2 * rx} 0 Z`

/** Axes with labels (a plain function, not a component, so this file only exports data). */
function axes({ x0, y0, x1, y1, xLabel, yLabel }: { x0: number; y0: number; x1: number; y1: number; xLabel: string; yLabel: string }) {
  const mid = (y0 + y1) / 2
  return (
    <>
      <line x1={x0} y1={y0} x2={x1} y2={y0} className="axis" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} className="axis" />
      <text x={x1} y={y0 + 34} textAnchor="end" className="axis-label">
        {xLabel}
      </text>
      <text x={16} y={mid} textAnchor="middle" className="axis-label" transform={`rotate(-90 16 ${mid})`}>
        {yLabel}
      </text>
    </>
  )
}

// ---------------------------------------------------------------------------
// Ellingham diagram. x = 50 + 0.16·T(°C); y = 40 + 0.175·|ΔG°| (kJ per mol O₂).
// ---------------------------------------------------------------------------

const ellingham: DiagramArt = {
  viewBox: '0 0 430 300',
  outlined: true,
  regions: [
    { id: 'noble', d: poly([[50, 28], [370, 28], [370, 55], [50, 110]]), label: [330, 37] },
    { id: 'middle', d: poly([[50, 110], [370, 55], [370, 111.5], [50, 175]]), label: [330, 103] },
    { id: 'stable', d: poly([[50, 175], [370, 111.5], [370, 258], [50, 258]]), label: [330, 222] },
    { id: 'crossing', d: circle(155, 108, 9), label: [155, 136] },
  ],
  overlay: (
    <>
      {axes({ x0: 50, y0: 258, x1: 385, y1: 20, xLabel: 'Temperature (°C) →', yLabel: 'ΔG° (more negative ↓)' })}
      {[0, 500, 1000, 1500, 2000].map((t) => (
        <text key={t} x={50 + 0.16 * t} y={272} textAnchor="middle" className="axis-label">
          {t}
        </text>
      ))}
      <path d="M50 92 L370 40" className="phase-line" />
      <text x={374} y={44} className="diagram-note is-small">
        Cu₂O
      </text>
      <path d="M50 127 L370 69" className="phase-line" />
      <text x={374} y={73} className="diagram-note is-small">
        FeO
      </text>
      <path d="M50 224 L370 154" className="phase-line" />
      <text x={374} y={158} className="diagram-note is-small">
        Al₂O₃
      </text>
      <path d="M50 87 L370 151" className="phase-line is-dashed" />
      <text x={190} y={142} className="diagram-note is-small">
        2C + O₂ → 2CO
      </text>
    </>
  ),
}

// ---------------------------------------------------------------------------
// Pourbaix diagram for iron. x = 50 + 22.86·pH; y = 40 + 95.45·(1.2 − E).
// ---------------------------------------------------------------------------

const pourbaix: DiagramArt = {
  viewBox: '0 0 400 295',
  regions: [
    { id: 'corrosion_fe3', d: poly([[50, 30], [91, 30], [91, 81], [50, 81]]), label: [70, 58] },
    { id: 'corrosion_fe2', d: poly([[50, 81], [91, 81], [224, 214], [50, 214]]), label: [100, 170] },
    { id: 'passivation', d: poly([[91, 30], [370, 30], [370, 240], [224, 214], [91, 81]]), label: [270, 120] },
    { id: 'immunity', d: poly([[50, 214], [224, 214], [370, 240], [370, 252], [50, 252]]), label: [150, 240] },
  ],
  overlay: (
    <>
      <path d="M91 30 L91 81 L224 214 L370 240" className="phase-line" />
      <path d="M50 81 L91 81" className="phase-line" />
      <path d="M50 214 L224 214" className="phase-line" />
      <path d="M50 37 L370 116" className="phase-line is-dashed" />
      <path d="M50 155 L370 233" className="phase-line is-dashed" />
      <text x={300} y={92} className="diagram-note is-small">
        O₂ / H₂O
      </text>
      <text x={300} y={208} className="diagram-note is-small">
        H₂O / H₂
      </text>
      {axes({ x0: 50, y0: 252, x1: 380, y1: 24, xLabel: 'pH →', yLabel: 'Potential E (V vs SHE)' })}
      {[0, 7, 14].map((ph) => (
        <text key={ph} x={50 + 22.86 * ph} y={266} textAnchor="middle" className="axis-label">
          {ph}
        </text>
      ))}
    </>
  ),
}

// ---------------------------------------------------------------------------
// CCT diagram for a eutectoid steel. y: 727 °C at 70, Mₛ at 200; x: log time.
// ---------------------------------------------------------------------------

const pStart = 'M150 70 C120 100, 115 125, 125 150'
const pFinish = 'M260 70 C220 100, 215 125, 230 150'

const cct: DiagramArt = {
  viewBox: '0 0 400 300',
  regions: [
    { id: 'stable_austenite', d: poly([[50, 28], [370, 28], [370, 70], [50, 70]]), label: [210, 52] },
    { id: 'pearlite', d: `${pStart} L370 150 L370 70 Z`, label: [170, 115] },
    { id: 'austenite', d: `M50 70 L150 70 C120 100, 115 125, 125 150 L370 150 L370 200 L50 200 Z`, label: [300, 180] },
    { id: 'martensite', d: poly([[50, 200], [370, 200], [370, 255], [50, 255]]), label: [300, 232] },
  ],
  overlay: (
    <>
      <path d={pStart} className="phase-line" />
      <path d={pFinish} className="phase-line is-dashed" />
      <line x1={125} y1={150} x2={230} y2={150} className="phase-line" />
      <line x1={50} y1={70} x2={370} y2={70} className="phase-line is-dashed" />
      <line x1={50} y1={200} x2={370} y2={200} className="phase-line" />
      <text x={326} y={66} className="diagram-note is-small">
        727 °C
      </text>
      <text x={340} y={196} className="diagram-note is-small">
        Mₛ
      </text>
      <path d="M52 32 C60 120, 75 200, 95 255" className="curve" />
      <text x={98} y={250} className="diagram-note is-small">
        fast
      </text>
      <path d="M52 32 C78 85, 98 140, 135 255" className="curve is-thin" />
      <text x={140} y={250} className="diagram-note is-small">
        critical
      </text>
      <path d="M52 32 C150 50, 270 90, 370 135" className="curve is-thin" />
      <text x={330} y={140} className="diagram-note is-small">
        slow
      </text>
      {axes({ x0: 50, y0: 255, x1: 380, y1: 24, xLabel: 'Time (log scale) →', yLabel: 'Temperature' })}
    </>
  ),
}

// ---------------------------------------------------------------------------
// Creep curve: strain against time.
// ---------------------------------------------------------------------------

const creep: DiagramArt = {
  viewBox: '0 0 400 270',
  outlined: true,
  regions: [
    { id: 'primary', d: poly([[50, 28], [130, 28], [130, 230], [50, 230]]), label: [90, 22] },
    { id: 'secondary', d: poly([[130, 28], [290, 28], [290, 230], [130, 230]]), label: [210, 22] },
    { id: 'tertiary', d: poly([[290, 28], [338, 28], [338, 230], [290, 230]]), label: [314, 22] },
    { id: 'rupture', d: circle(350, 44, 10), label: [370, 60] },
  ],
  overlay: (
    <>
      {axes({ x0: 50, y0: 230, x1: 385, y1: 18, xLabel: 'Time →', yLabel: 'Creep strain' })}
      <path d="M50 230 L50 205 C70 180, 100 168, 130 163 L290 131 C320 122, 340 90, 350 44" className="curve" />
      <text x={56} y={222} className="diagram-note is-small">
        instant strain
      </text>
      <circle cx={350} cy={44} r={3.5} className="phase-point" />
    </>
  ),
}

// ---------------------------------------------------------------------------
// Goodman diagram: alternating stress (y) against mean stress (x).
// ---------------------------------------------------------------------------

const goodman: DiagramArt = {
  viewBox: '0 0 400 290',
  regions: [
    { id: 'failure', d: poly([[50, 28], [375, 28], [375, 250], [350, 250], [50, 70]]), label: [250, 70] },
    { id: 'safe', d: poly([[50, 70], [350, 250], [50, 250]]), label: [110, 200] },
    { id: 'fatigue_limit', d: circle(50, 70, 9), label: [72, 58] },
    { id: 'uts', d: circle(350, 250, 9), label: [350, 228] },
  ],
  overlay: (
    <>
      <path d="M50 70 L350 250" className="curve" />
      <path d="M50 70 Q260 90, 350 250" className="phase-line is-dashed" />
      <path d="M50 70 L290 250" className="phase-line is-dotted" />
      <text x={292} y={246} textAnchor="end" className="diagram-note is-small">
        yield
      </text>
      <text x={200} y={150} className="diagram-note is-small">
        Goodman line
      </text>
      {axes({ x0: 50, y0: 250, x1: 385, y1: 22, xLabel: 'Mean stress, σₘ →', yLabel: 'Alternating stress, σₐ' })}
    </>
  ),
}

// ---------------------------------------------------------------------------
// Ashby chart, strength against density (log–log).
// x = 50 + 91.4·(log₁₀ρ + 2), ρ in g/cm³; y = 250 − 36.67·(log₁₀σ + 2), σ in MPa.
// ---------------------------------------------------------------------------

const ashbyStrength: DiagramArt = {
  viewBox: '0 0 400 295',
  outlined: true,
  regions: [
    { id: 'foams', d: ellipse(141, 190, 62, 42), label: [141, 195] },
    { id: 'elastomers', d: ellipse(234, 148, 12, 13), label: [234, 153] },
    { id: 'polymers', d: ellipse(248, 113, 16, 16), label: [248, 118] },
    { id: 'woods', d: ellipse(208, 113, 20, 16), label: [204, 118] },
    { id: 'composites', d: ellipse(258, 76, 12, 17), label: [258, 81] },
    { id: 'metals', d: ellipse(310, 93, 44, 28), label: [325, 105] },
    { id: 'ceramics', d: ellipse(285, 52, 24, 15), label: [285, 57] },
  ],
  overlay: (
    <>
      {axes({ x0: 50, y0: 250, x1: 385, y1: 20, xLabel: "Density (g/cm³, log)", yLabel: "Strength (MPa, log)" })}
      {[
        [0.01, '0.01'],
        [0.1, '0.1'],
        [1, '1'],
        [10, '10'],
      ].map(([v, t]) => (
        <text key={t} x={50 + 91.4 * (Math.log10(v as number) + 2)} y={264} textAnchor="middle" className="axis-label">
          {t}
        </text>
      ))}
      {[
        [0.01, '0.01'],
        [1, '1'],
        [100, '100'],
        [10000, '10⁴'],
      ].map(([v, t]) => (
        <text key={t} x={46} y={254 - 36.67 * (Math.log10(v as number) + 2)} textAnchor="end" className="axis-label">
          {t}
        </text>
      ))}
      <path d="M100 230 L370 121.7" className="phase-line is-dotted" />
      <text x={330} y={150} className="diagram-note is-small">
        σ/ρ = const
      </text>
    </>
  ),
}

// ---------------------------------------------------------------------------
// Al–Cu (Al-rich end). x = 50 + 32·wt% Cu; y = 30 + 0.383·(700 − T).
// ---------------------------------------------------------------------------

const liq = 'M50 45 L370 57'
const sol = 'M50 45 L231 88'
const solvus = 'M231 88 C175 108, 100 140, 75 175 C62 200, 56 230, 54 260'

const alCu: DiagramArt = {
  viewBox: '0 0 425 300',
  regions: [
    { id: 'liquid', d: poly([[50, 24], [370, 24], [370, 57], [50, 45]]), label: [200, 40] },
    { id: 'alpha_l', d: 'M50 45 L370 57 L370 88 L231 88 Z', label: [300, 76] },
    { id: 'alpha', d: `M50 45 L231 88 C175 108, 100 140, 75 175 C62 200, 56 230, 54 260 L50 260 Z`, label: [82, 120] },
    { id: 'alpha_theta', d: `M231 88 L370 88 L370 260 L54 260 C56 230, 62 200, 75 175 C100 140, 175 108, 231 88 Z`, label: [280, 180] },
  ],
  overlay: (
    <>
      <path d={liq} className="phase-line" />
      <path d={sol} className="phase-line" />
      <path d={solvus} className="phase-line" />
      <line x1={231} y1={88} x2={370} y2={88} className="phase-line" />
      <line x1={178} y1={24} x2={178} y2={260} className="phase-line is-dashed" />
      <text x={374} y={92} className="axis-label">
        548 °C
      </text>
      <text x={44} y={49} textAnchor="end" className="axis-label">
        660
      </text>
      <text x={182} y={252} className="diagram-note is-small">
        4% Cu
      </text>
      {axes({ x0: 50, y0: 260, x1: 380, y1: 20, xLabel: 'wt% Cu (0–10) →', yLabel: 'Temperature (°C)' })}
    </>
  ),
}

export const moreDiagramArt = {
  ellingham,
  pourbaix_fe: pourbaix,
  cct_eutectoid: cct,
  creep_curve: creep,
  goodman,
  ashby_strength_density: ashbyStrength,
  al_cu: alCu,
}
