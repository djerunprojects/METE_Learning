import type { ReactNode } from 'react'
import type { DiagramArt } from './diagramArt'

// Micrograph-style sketches for "spot the defect" questions, plus the Charpy transition chart.
// Region ids must match `src/content/diagrams.ts`. All drawings are schematic.

type Pt = [number, number]
const poly = (pts: Pt[]) => `${pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')} Z`
const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z`
const ellipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${2 * rx} 0 a${rx} ${ry} 0 1 0 ${-2 * rx} 0 Z`
const range = (from: number, to: number, step: number) => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step)

// ---------------------------------------------------------------------------
// Casting section: outer 60–340 × 40–240; chill band 10 wide; equiaxed core 125–275 × 95–195.
// ---------------------------------------------------------------------------

const pipe: Pt[] = [[182, 40], [218, 40], [207, 100], [200, 124], [193, 100]]

function castingOverlay(): ReactNode {
  const lines: ReactNode[] = []
  for (const x of range(80, 320, 11)) {
    if (x < 176 || x > 224) lines.push(<line key={`t${x}`} x1={x} y1={50} x2={x + (x < 200 ? 4 : -4)} y2={95} className="sketch-line" />)
    lines.push(<line key={`b${x}`} x1={x} y1={230} x2={x + (x < 200 ? 4 : -4)} y2={195} className="sketch-line" />)
  }
  for (const y of range(60, 220, 11)) {
    lines.push(<line key={`l${y}`} x1={70} y1={y} x2={125} y2={y + (y < 140 ? 4 : -4)} className="sketch-line" />)
    lines.push(<line key={`r${y}`} x1={330} y1={y} x2={275} y2={y + (y < 140 ? 4 : -4)} className="sketch-line" />)
  }
  for (const x of range(135, 265, 16))
    for (const y of range(104, 186, 16)) {
      const jitter = ((x * 7 + y * 13) % 5) - 2
      lines.push(<circle key={`e${x}-${y}`} cx={x + jitter} cy={y - jitter} r={6.5} className="sketch-line" />)
    }
  return (
    <>
      {lines}
      <rect x={60} y={40} width={280} height={200} className="sketch-outline" />
      <rect x={70} y={50} width={260} height={180} className="sketch-line is-faint" />
      <path d={poly(pipe)} className="sketch-fill" />
      {[[92, 206, 3.5], [104, 214, 2.5], [98, 220, 3], [110, 204, 2], [106, 223, 2.2]].map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} className="sketch-fill" />
      ))}
    </>
  )
}

const casting: DiagramArt = {
  viewBox: '0 0 400 270',
  regions: [
    { id: 'chill', d: 'M60 40 H340 V240 H60 Z M70 50 V230 H330 V50 Z', label: [48, 140] },
    { id: 'columnar', d: 'M70 50 H330 V230 H70 Z M125 95 V195 H275 V95 Z', label: [300, 214] },
    { id: 'equiaxed', d: 'M125 95 H275 V195 H125 Z', label: [240, 182] },
    { id: 'shrinkage', d: poly(pipe), label: [235, 66] },
    { id: 'gas_pores', d: circle(101, 213, 15), label: [101, 255] },
  ],
  overlay: castingOverlay(),
}

// ---------------------------------------------------------------------------
// Butt weld section between two plates (y 120–220).
// ---------------------------------------------------------------------------

const bead = 'M150 120 Q200 96 250 120 L214 220 L186 220 Z'
const hazOuter = 'M128 120 L272 120 L236 220 L164 220 Z'

const weld: DiagramArt = {
  viewBox: '0 0 400 260',
  regions: [
    { id: 'base_metal', d: `${poly([[40, 120], [128, 120], [164, 220], [40, 220]])} ${poly([[272, 120], [360, 120], [360, 220], [236, 220]])}`, label: [70, 175] },
    { id: 'haz', d: `${hazOuter} ${bead}`, label: [252, 175] },
    { id: 'fusion_zone', d: bead, label: [200, 160] },
    { id: 'toe_crack', d: circle(150, 126, 11), label: [128, 100] },
  ],
  overlay: (
    <>
      <path d="M40 120 H150 M250 120 H360 M40 220 H186 M214 220 H360 M40 120 V220 M360 120 V220" className="sketch-outline" />
      <path d={bead} className="sketch-outline" />
      <path d={hazOuter} className="sketch-line is-dashed" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${168 + i * 3} ${126 + i * 22} Q200 ${116 + i * 22} ${232 - i * 3} ${126 + i * 22}`} className="sketch-line" />
      ))}
      <path d="M150 120 l3 6 l-4 5 l5 6 l-2 6" className="sketch-crack" />
      <text x={200} y={244} textAnchor="middle" className="diagram-note is-small">
        root
      </text>
    </>
  ),
}

// ---------------------------------------------------------------------------
// Fatigue fracture surface of a shaft: circle center (200,140) r 110; origin at the left edge.
// Beach marks are arcs centered on the origin; the final zone is the crescent on the right.
// ---------------------------------------------------------------------------

const fatigue: DiagramArt = {
  viewBox: '0 0 400 280',
  regions: [
    { id: 'beach_marks', d: 'M194.1 30.1 A150 150 0 0 1 194.1 249.9 A110 110 0 0 1 194.1 30.1 Z', label: [150, 150] },
    { id: 'final_overload', d: 'M194.1 30.1 A150 150 0 0 1 194.1 249.9 A110 110 0 1 0 194.1 30.1 Z', label: [280, 145] },
    { id: 'origin', d: circle(92, 140, 10), label: [70, 120] },
  ],
  overlay: (
    <>
      <defs>
        <clipPath id="fatigue-shaft">
          <circle cx={200} cy={140} r={110} />
        </clipPath>
      </defs>
      <g clipPath="url(#fatigue-shaft)">
        {[35, 60, 85, 110, 132].map((r) => (
          <circle key={r} cx={92} cy={140} r={r} className="sketch-line" />
        ))}
        {range(0, 9, 1).map((i) => {
          const y = 52 + i * 22
          const x = 262 + ((i * 17) % 23)
          return <path key={i} d={`M${x} ${y} l6 -4 l5 6 l6 -5 l5 5`} className="sketch-line" />
        })}
      </g>
      <circle cx={200} cy={140} r={110} className="sketch-outline" />
      <circle cx={92} cy={140} r={3} className="sketch-fill" />
    </>
  ),
}

// ---------------------------------------------------------------------------
// Hypoeutectoid steel micrograph: 12 irregular grains on a jittered grid.
// ---------------------------------------------------------------------------

const V: Pt[][] = [
  [[40, 40], [120, 40], [200, 40], [280, 40], [360, 40]],
  [[40, 100], [125, 110], [195, 98], [285, 112], [360, 104]],
  [[40, 172], [115, 165], [205, 178], [275, 168], [360, 175]],
  [[40, 240], [120, 240], [200, 240], [280, 240], [360, 240]],
]
const cell = (r: number, c: number): Pt[] => [V[r][c], V[r][c + 1], V[r + 1][c + 1], V[r + 1][c]]
const pearliteCells: [number, number][] = [[0, 1], [1, 3], [2, 0], [2, 2]]

function micrographOverlay(): ReactNode {
  const out: ReactNode[] = []
  pearliteCells.forEach(([r, c], k) => {
    const id = `pearlite-${k}`
    const pts = cell(r, c)
    const xs = pts.map((p) => p[0])
    const ys = pts.map((p) => p[1])
    out.push(
      <g key={id}>
        <defs>
          <clipPath id={id}>
            <path d={poly(pts)} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id})`}>
          {range(Math.min(...xs) - 80, Math.max(...xs), 6).map((x) => (
            <line key={x} x1={x} y1={Math.max(...ys)} x2={x + 70} y2={Math.min(...ys)} className="sketch-line" />
          ))}
        </g>
      </g>,
    )
  })
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) out.push(<path key={`g${r}${c}`} d={poly(cell(r, c))} className="sketch-outline is-thin" />)
  return (
    <>
      {out}
      <path d={ellipse(160, 207, 24, 3.5)} className="sketch-fill" />
      <path d="M120 42 l2 10 l-3 9 l4 10 l-2 10 l3 9 l1 9" className="sketch-crack" />
      <rect x={40} y={40} width={320} height={200} className="sketch-outline" />
    </>
  )
}

const micrograph: DiagramArt = {
  viewBox: '0 0 400 260',
  regions: [
    { id: 'ferrite', d: poly(cell(1, 1)), label: [160, 142] },
    { id: 'pearlite', d: poly(cell(1, 3)), label: [322, 146] },
    { id: 'inclusion', d: ellipse(160, 207, 30, 10), label: [205, 222] },
    { id: 'crack', d: circle(122, 75, 12), label: [146, 66] },
  ],
  overlay: micrographOverlay(),
}

// ---------------------------------------------------------------------------
// Charpy impact energy against temperature.
// ---------------------------------------------------------------------------

const charpy: DiagramArt = {
  viewBox: '0 0 400 290',
  outlined: true,
  regions: [
    { id: 'lower_shelf', d: poly([[50, 28], [150, 28], [150, 250], [50, 250]]), label: [100, 22] },
    { id: 'transition', d: poly([[150, 28], [250, 28], [250, 250], [150, 250]]), label: [200, 22] },
    { id: 'upper_shelf', d: poly([[250, 28], [375, 28], [375, 250], [250, 250]]), label: [312, 22] },
  ],
  overlay: (
    <>
      <line x1={50} y1={250} x2={385} y2={250} className="axis" />
      <line x1={50} y1={250} x2={50} y2={18} className="axis" />
      <text x={385} y={280} textAnchor="end" className="axis-label">
        Temperature →
      </text>
      <text x={16} y={140} textAnchor="middle" className="axis-label" transform="rotate(-90 16 140)">
        Impact energy absorbed
      </text>
      <path d="M55 232 C120 230, 140 226, 165 200 C190 170, 205 110, 230 88 C255 68, 300 66, 372 64" className="curve" />
      <path d="M55 120 C150 116, 250 112, 372 110" className="phase-line is-dashed" />
      <line x1={200} y1={250} x2={200} y2={150} className="phase-line is-dotted" />
      <text x={204} y={244} className="diagram-note is-small">
        DBTT
      </text>
    </>
  ),
}

export const sketchDiagramArt = {
  casting_section: casting,
  weld_section: weld,
  fatigue_surface: fatigue,
  steel_micrograph: micrograph,
  charpy_dbtt: charpy,
}
