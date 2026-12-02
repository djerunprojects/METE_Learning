import type { DiagramArt } from './diagramArt'

const ring = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z`

// Chart: four schematic tensile curves (A–D) for "name the material" questions. Shapes follow Callister & Rethwisch
// (ch. 6 and 15): brittle ceramic, ductile metal, thermoplastic that necks and cold-draws, elastomer.

const curveFamilies: DiagramArt = {
  viewBox: '0 0 400 270',
  regions: [{ id: 'field', d: 'M50 18 H385 V230 H50 Z', label: [392, 14] }],
  overlay: (
    <>
      <line x1={50} y1={230} x2={385} y2={230} className="axis" />
      <line x1={50} y1={230} x2={50} y2={18} className="axis" />
      <text x={385} y={252} textAnchor="end" className="axis-label">
        Strain →
      </text>
      <text x={18} y={125} textAnchor="middle" className="axis-label" transform="rotate(-90 18 125)">
        Stress
      </text>
      <path d="M50 230 L105 38" className="curve" />
      <text x={112} y={40} className="diagram-note">A</text>
      <path d="M50 230 L72 110 C110 90, 200 74, 240 78 C270 82, 290 98, 300 116" className="curve" />
      <text x={306} y={122} className="diagram-note">B</text>
      <path d="M50 230 C64 180, 78 160, 92 156 C100 158, 108 170, 120 172 L270 170 C300 162, 318 148, 330 136" className="curve" />
      <text x={336} y={138} className="diagram-note">C</text>
      <path d="M50 230 C110 214, 220 208, 300 196 C335 188, 355 172, 370 150" className="curve" />
      <text x={372} y={146} className="diagram-note">D</text>
    </>
  ),
}

// Chart: two schematic X-ray powder patterns (Cu Kα): A = BCC iron (110, 200, 211, 220), B = FCC copper
// (111, 200, 220, 311, 222). Peak positions from Bragg's law with a = 2.866 Å and 3.615 Å; heights are schematic.

export const curveDiagramArt = {
  curve_families: curveFamilies,
  // Chart: schematic DSC heating curve of a quenched semicrystalline polymer such as PET (endothermic down):
  // a step at Tg (A), an exothermic cold-crystallization peak (B) and an endothermic melting peak (C).
  dsc_curve: {
    viewBox: '0 0 400 280',
    regions: [{ id: 'field', d: 'M50 18 H385 V230 H50 Z', label: [392, 14] as [number, number] }],
    overlay: (
      <>
        <line x1={50} y1={230} x2={385} y2={230} className="axis" />
        <line x1={50} y1={230} x2={50} y2={18} className="axis" />
        <text x={385} y={252} textAnchor="end" className="axis-label">
          Temperature (heating) →
        </text>
        <text x={18} y={125} textAnchor="middle" className="axis-label" transform="rotate(-90 18 125)">
          Heat flow (exo up)
        </text>
        <path d="M55 110 L110 110 C118 110, 122 128, 130 128 L170 128 C185 128, 192 70, 200 70 C208 70, 215 128, 230 128 L280 128 C292 128, 300 200, 310 200 C320 200, 326 128, 340 128 L375 128" className="curve" />
        <text x={124} y={150} textAnchor="middle" className="diagram-note">A</text>
        <text x={200} y={62} textAnchor="middle" className="diagram-note">B</text>
        <text x={310} y={218} textAnchor="middle" className="diagram-note">C</text>
      </>
    ),
  },
  // Lattice sketch: left, a square lattice with a vacancy, an interstitial atom and a larger substitutional atom;
  // right, an edge dislocation (an extra half-plane of atoms ending in the middle of the crystal).
  point_defects: {
    viewBox: '0 0 400 260',
    regions: [
      { id: 'vacancy', d: ring(130, 100, 15), label: [145, 115] },
      { id: 'interstitial', d: ring(55, 175, 11), label: [55, 205] },
      { id: 'substitutional', d: ring(100, 190, 16), label: [115, 205] },
      { id: 'dislocation', d: ring(280, 145, 20), label: [306, 150] },
    ],
    overlay: (
      <>
        {[40, 70, 100, 130, 160].flatMap((x) =>
          [40, 70, 100, 130, 160, 190, 220]
            .filter((y) => !(x === 130 && y === 100) && !(x === 100 && y === 190))
            .map((y) => <circle key={`l${x}-${y}`} cx={x} cy={y} r={9} className="sketch-outline is-thin" />),
        )}
        <circle cx={55} cy={175} r={5} className="sketch-fill" />
        <circle cx={100} cy={190} r={13} className="sketch-fill" />
        {[0, 1, 2, 3, 4, 5].flatMap((i) =>
          [40, 70, 100, 130].map((y) => <circle key={`u${i}-${y}`} cx={216 + i * 25.6} cy={y} r={8} className="sketch-outline is-thin" />),
        )}
        {[0, 1, 2, 3, 4].flatMap((i) =>
          [160, 190, 220].map((y) => <circle key={`d${i}-${y}`} cx={216 + i * 32} cy={y} r={8} className="sketch-outline is-thin" />),
        )}
      </>
    ),
  },
  xrd_patterns: {
    viewBox: '0 0 400 280',
    regions: [{ id: 'field', d: 'M50 18 H385 V230 H50 Z', label: [392, 14] as [number, number] }],
    overlay: (
      <>
        <line x1={50} y1={230} x2={385} y2={230} className="axis" />
        <line x1={50} y1={120} x2={385} y2={120} className="axis" />
      <line x1={97.1} y1={230} x2={97.1} y2={235} className="axis" />
      <text x={97.1} y={248} textAnchor="middle" className="axis-label">40</text>
      <line x1={191.4} y1={230} x2={191.4} y2={235} className="axis" />
      <text x={191.4} y={248} textAnchor="middle" className="axis-label">60</text>
      <line x1={285.7} y1={230} x2={285.7} y2={235} className="axis" />
      <text x={285.7} y={248} textAnchor="middle" className="axis-label">80</text>
      <line x1={380.0} y1={230} x2={380.0} y2={235} className="axis" />
      <text x={380.0} y={248} textAnchor="middle" className="axis-label">100</text>
        <text x={385} y={270} textAnchor="end" className="axis-label">
          Diffraction angle 2θ (degrees)
        </text>
        <text x={56} y={34} className="diagram-note">A</text>
        <text x={56} y={144} className="diagram-note">B</text>
      <path d="M114.3 120 L119.3 37.5 L124.3 120" className="curve" />
      <path d="M210.0 120 L215.0 98.0 L220.0 120" className="curve" />
      <path d="M291.6 120 L296.6 81.5 L301.6 120" className="curve" />
      <path d="M369.8 120 L374.8 106.25 L379.8 120" className="curve" />
      <path d="M107.7 230 L112.7 147.5 L117.7 230" className="curve" />
      <path d="M141.2 230 L146.2 191.5 L151.2 230" className="curve" />
      <path d="M252.89999999999998 230 L257.9 208.0 L262.9 230" className="curve" />
      <path d="M327.4 230 L332.4 205.25 L337.4 230" className="curve" />
      <path d="M351.9 230 L356.9 221.75 L361.9 230" className="curve" />
      </>
    ),
  },
} satisfies Record<string, DiagramArt>
