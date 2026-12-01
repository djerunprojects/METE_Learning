import type { ReactNode } from 'react'
import type { DiagramArt } from './diagramArt'

// Schematic micrographs for "which microstructure is this?" questions. Each is drawn inside a 320×200 field
// (40,40 to 360,240). They are teaching sketches, not photos. One region covers the whole field.

const FIELD = 'M40 40 H360 V240 H40 Z'
const frame = <rect x={40} y={40} width={320} height={200} className="sketch-outline" />

/** Small deterministic pseudo-random numbers so drawings are the same on every render. */
function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function clipped(id: string, d: string, children: ReactNode) {
  return (
    <g key={id}>
      <defs>
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>{children}</g>
      <path d={d} className="sketch-outline is-thin" />
    </g>
  )
}

// Pearlite: colonies of alternating ferrite and cementite lamellae, each colony at its own angle.
function pearlite(): ReactNode {
  const colonies: [number, number, number, number, number][] = [
    [40, 40, 120, 95, 30],
    [160, 40, 110, 95, -40],
    [270, 40, 90, 95, 75],
    [40, 135, 90, 105, -20],
    [130, 135, 140, 105, 55],
    [270, 135, 90, 105, -65],
  ]
  return colonies.map(([x, y, w, h, a], k) =>
    clipped(
      `micro-p-${k}`,
      `M${x} ${y} h${w} v${h} h${-w} Z`,
      <g transform={`rotate(${a} ${x + w / 2} ${y + h / 2})`}>
        {Array.from({ length: 40 }, (_, i) => (
          <line key={i} x1={x - 100} x2={x + w + 100} y1={y - 100 + i * 7} y2={y - 100 + i * 7} className="sketch-line" />
        ))}
      </g>,
    ),
  )
}

// Spheroidite: small round cementite particles scattered in a ferrite matrix, with faint grain boundaries.
function spheroidite(): ReactNode {
  const r = rng(7)
  return (
    <>
      <path d="M40 120 L130 105 L200 140 L290 110 L360 130 M130 105 L150 40 M200 140 L185 240 M290 110 L300 40 M290 110 L310 240" className="sketch-outline is-thin" />
      {Array.from({ length: 70 }, (_, i) => (
        <circle key={i} cx={48 + r() * 304} cy={48 + r() * 184} r={2 + r() * 2.5} className="sketch-fill" />
      ))}
    </>
  )
}

// Martensite: needle- or lens-shaped plates crossing each other inside prior austenite grains.
function martensite(): ReactNode {
  const r = rng(11)
  return (
    <>
      {Array.from({ length: 80 }, (_, i) => {
        const cx = 55 + r() * 290
        const cy = 55 + r() * 170
        const len = 20 + r() * 40
        const a = [30, -30, 60, -60, 90][i % 5]
        return <ellipse key={i} cx={cx} cy={cy} rx={len / 2} ry={2.5} transform={`rotate(${a} ${cx} ${cy})`} className="sketch-fill" />
      })}
      <path d="M40 150 L140 130 L210 170 L360 140 M140 130 L170 40 M210 170 L230 240" className="sketch-outline is-thin" />
    </>
  )
}

// Bainite: feathery sheaves of parallel ferrite plates growing from a grain boundary, with fine carbides between.
function bainite(): ReactNode {
  const r = rng(5)
  const sheaves: [number, number, number][] = [
    [50, 140, -35],
    [120, 140, -60],
    [190, 140, -110],
    [270, 140, -145],
    [330, 140, -120],
    [80, 140, 40],
    [160, 140, 65],
    [240, 140, 120],
    [310, 140, 140],
    [40, 60, 20],
    [360, 220, 200],
    [200, 40, 100],
    [150, 240, -80],
  ]
  return (
    <>
      <line x1={40} y1={140} x2={360} y2={140} className="sketch-outline is-thin" />
      {sheaves.map(([x, y, a], k) => (
        <g key={k} transform={`rotate(${a} ${x} ${y})`}>
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i}>
              <line x1={x} y1={y - 12 + i * 5} x2={x + 80} y2={y - 12 + i * 5} className="sketch-line" />
              {Array.from({ length: 4 }, (_, j) => (
                <circle key={j} cx={x + 10 + j * 16 + r() * 6} cy={y - 9.5 + i * 5} r={1.2} className="sketch-fill" />
              ))}
            </g>
          ))}
        </g>
      ))}
    </>
  )
}

const art = (draw: () => ReactNode): DiagramArt => ({
  viewBox: '0 0 400 260',
  regions: [{ id: 'field', d: FIELD, label: [370, 36] }],
  overlay: (
    <>
      <defs>
        <clipPath id="micro-field">
          <path d={FIELD} />
        </clipPath>
      </defs>
      <g clipPath="url(#micro-field)">{draw()}</g>
      {frame}
    </>
  ),
})

export const microDiagramArt = {
  micro_pearlite: art(pearlite),
  micro_spheroidite: art(spheroidite),
  micro_martensite: art(martensite),
  micro_bainite: art(bainite),
}
