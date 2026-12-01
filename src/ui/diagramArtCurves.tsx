import type { DiagramArt } from './diagramArt'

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

export const curveDiagramArt = { curve_families: curveFamilies }
