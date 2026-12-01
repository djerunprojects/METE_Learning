import { ChartFrame } from './ChartFrame'
import { useEffect, useState } from "react";
import {
  FAMILY_NAMES,
  materials,
  RATING_NAMES,
} from "../../content/library/materials";
import type {
  MaterialEntry,
  MaterialFamily,
  MaterialRatings,
} from "../../content/library/materials";
import {
  decadeTicks,
  guideY,
  indexValue,
  logScale,
  nearest,
  tickLabel,
} from "../../game/chart";
import { Icon } from "../../ui/Icon";
import { RichText } from "../../ui/RichText";
import { useWidth } from "./useWidth";

const FAMILIES = Object.keys(FAMILY_NAMES) as MaterialFamily[];
const byId = new Map(materials.map((m) => [m.id, m]));
const fmt = (v: number) =>
  Math.abs(v) >= 100
    ? Math.round(v).toLocaleString("en-US")
    : Number(v.toPrecision(3)).toString();
const plain = (s: string) => s.replace(/\*\*/g, "");

/** Family marker: a different shape per family, so color is never the only signal. */
export function Marker({
  family,
  x,
  y,
  r = 5,
  className = "",
}: {
  family: MaterialFamily;
  x: number;
  y: number;
  r?: number;
  className?: string;
}) {
  const cls = `marker fam-${family} ${className}`;
  switch (family) {
    case "metal":
      return <circle className={cls} cx={x} cy={y} r={r} />;
    case "ceramic":
      return (
        <rect
          className={cls}
          x={x - r * 0.9}
          y={y - r * 0.9}
          width={r * 1.8}
          height={r * 1.8}
        />
      );
    case "polymer":
      return (
        <path
          className={cls}
          d={`M${x} ${y - r * 1.15}L${x + r * 1.1} ${y + r * 0.8}L${x - r * 1.1} ${y + r * 0.8}Z`}
        />
      );
    case "composite":
      return (
        <path
          className={cls}
          d={`M${x} ${y - r * 1.25}L${x + r * 1.1} ${y}L${x} ${y + r * 1.25}L${x - r * 1.1} ${y}Z`}
        />
      );
    default:
      return (
        <path
          className={cls}
          d={`M${x - r * 0.4} ${y - r * 1.1}h${r * 0.8}v${r * 0.7}h${r * 0.7}v${r * 0.8}h-${r * 0.7}v${r * 0.7}h-${r * 0.8}v-${r * 0.7}h-${r * 0.7}v-${r * 0.8}h${r * 0.7}z`}
        />
      );
  }
}

export function LegendMarker({ family }: { family: MaterialFamily }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <Marker family={family} x={8} y={8} r={5} />
    </svg>
  );
}

export function BackLink({ label, onBack }: { label: string; onBack: () => void }) {
  return (
    <button type="button" className="link-button back-link" onClick={onBack}>
      <Icon name="chevron-left" size={18} />
      {label}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Compare
// ---------------------------------------------------------------------------

interface Prop {
  label: string;
  unit: string;
  get: (m: MaterialEntry) => number | undefined;
  /** Higher is better (true), lower is better (false), or neither (null). */
  higher: boolean | null;
  /** Shown under the property: what "better" means. */
  note?: string;
}

const PROPS: Prop[] = [
  {
    label: "Density",
    unit: "g/cm³",
    get: (m) => m.density,
    higher: false,
    note: "Lower is lighter.",
  },
  {
    label: "Young’s modulus",
    unit: "GPa",
    get: (m) => m.modulus,
    higher: true,
    note: "Higher is stiffer.",
  },
  { label: "Strength", unit: "MPa", get: (m) => m.strength, higher: true },
  { label: "Yield strength", unit: "MPa", get: (m) => m.yield, higher: true },
  {
    label: "Elongation",
    unit: "%",
    get: (m) => m.elongation,
    higher: true,
    note: "Higher is more ductile.",
  },
  {
    label: "Fracture toughness",
    unit: "MPa·√m",
    get: (m) => m.toughness,
    higher: true,
    note: "Higher resists cracks better.",
  },
  {
    label: "Stiffness per weight (E/ρ)",
    unit: "GPa per g/cm³",
    get: (m) => m.modulus / m.density,
    higher: true,
  },
  {
    label: "Strength per weight (σ/ρ)",
    unit: "MPa per g/cm³",
    get: (m) => m.strength / m.density,
    higher: true,
  },
  {
    label: "Melting or decomposition",
    unit: "°C",
    get: (m) => m.melting,
    higher: null,
  },
  { label: "Glass transition", unit: "°C", get: (m) => m.glass, higher: null },
  {
    label: "Thermal conductivity",
    unit: "W/(m·K)",
    get: (m) => m.conductivity,
    higher: null,
  },
  {
    label: "Thermal expansion",
    unit: "10⁻⁶/°C",
    get: (m) => m.expansion,
    higher: null,
  },
];

const RATING_KEYS = Object.keys(RATING_NAMES) as (keyof MaterialRatings)[];
const RATING_BETTER: Record<keyof MaterialRatings, boolean> = {
  usage: true,
  cost: false,
  difficulty: false,
};

export function MaterialPicker({
  value,
  exclude,
  onChange,
  label,
}: {
  value: string;
  exclude: string[];
  onChange: (id: string) => void;
  label: string;
}) {
  return (
    <select
      className="tool-select"
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Choose a material…</option>
      {FAMILIES.map((f) => (
        <optgroup key={f} label={FAMILY_NAMES[f]}>
          {materials
            .filter(
              (m) =>
                m.family === f && (m.id === value || !exclude.includes(m.id)),
            )
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((m) => (
              <option key={m.id} value={m.id}>
                {plain(m.name)}
              </option>
            ))}
        </optgroup>
      ))}
    </select>
  );
}

export function CompareTool({
  initial,
  onBack,
  onOpenMaterial,
  onUse,
  onIdsChange,
}: {
  initial: string[];
  onBack: () => void;
  onOpenMaterial: (id: string) => void;
  onUse: () => void;
  /** Called when the chosen materials change (updates the address). */
  onIdsChange?: (ids: string[]) => void;
}) {
  const [ids, setIds] = useState<string[]>(() => {
    const start = initial.filter((id) => byId.has(id)).slice(0, 3);
    return start.length >= 2
      ? start
      : [
          ...start,
          ...["steel-1020", "al-6061", "ti-6al-4v"].filter(
            (id) => byId.has(id) && !start.includes(id),
          ),
        ].slice(0, 3);
  });
  useEffect(onUse, [onUse]);
  useEffect(() => onIdsChange?.(ids), [ids, onIdsChange]);
  const chosen = ids
    .map((id) => byId.get(id))
    .filter((m): m is MaterialEntry => Boolean(m));
  const set = (i: number, id: string) =>
    setIds((cur) =>
      id
        ? cur.map((v, j) => (j === i ? id : v))
        : cur.filter((_, j) => j !== i),
    );

  return (
    <main className="library tool-page">
      <BackLink label="Tools" onBack={onBack} />
      <h1>Compare materials</h1>
      <p className="skills-intro">
        Typical room-temperature values. The best value in each row is marked;
        bars are relative to the largest value shown.
      </p>

      <div className="compare-pickers">
        {[0, 1, 2].map((i) =>
          i <= ids.length ? (
            <div key={i} className="compare-picker">
              <span className="lesson-branch">Material {i + 1}</span>
              <div className="compare-picker-row">
                <MaterialPicker
                  label={`Material ${i + 1}`}
                  value={ids[i] ?? ""}
                  exclude={ids}
                  onChange={(id) =>
                    i < ids.length ? set(i, id) : id && setIds([...ids, id])
                  }
                />
                {i < ids.length && ids.length > 1 && (
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={`Remove material ${i + 1}`}
                    onClick={() => set(i, "")}
                  >
                    <Icon name="x" size={20} />
                  </button>
                )}
              </div>
            </div>
          ) : null,
        )}
      </div>

      {chosen.length > 0 && (
        <>
          <ul className="compare-names">
            {chosen.map((m, i) => (
              <li key={m.id}>
                <span className="compare-num">{i + 1}</span>
                <span>
                  <button
                    type="button"
                    className="link-button"
                    onClick={() => onOpenMaterial(m.id)}
                  >
                    <RichText text={m.name} />
                  </button>
                  <span className="compare-sub">
                    <LegendMarker family={m.family} /> {m.group} · {m.condition}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div className="compare-grid">
            {PROPS.map((p) => {
              const vals = chosen.map((m) => p.get(m));
              if (vals.every((v) => v === undefined)) return null;
              const defined = vals.filter((v): v is number => v !== undefined);
              const max = Math.max(...defined);
              const best =
                p.higher === null || defined.length < 2
                  ? null
                  : p.higher
                    ? Math.max(...defined)
                    : Math.min(...defined);
              return (
                <section key={p.label} className="compare-card">
                  <h2>
                    {p.label} <span className="compare-unit">{p.unit}</span>
                  </h2>
                  {p.note && <p className="compare-note">{p.note}</p>}
                  <ul>
                    {chosen.map((m, i) => {
                      const v = vals[i];
                      const isBest = best !== null && v === best;
                      return (
                        <li key={m.id} className={isBest ? "is-best" : ""}>
                          <span className="compare-num">{i + 1}</span>
                          <span className="compare-bar" aria-hidden="true">
                            <span
                              style={{
                                width:
                                  v === undefined || max <= 0
                                    ? 0
                                    : `${Math.max(2, (v / max) * 100)}%`,
                              }}
                            />
                          </span>
                          <span className="compare-value">
                            {v === undefined ? "–" : fmt(v)}
                            {isBest && (
                              <span className="compare-best">
                                <Icon name="check" size={14} /> best
                              </span>
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              );
            })}
            {RATING_KEYS.map((k) => {
              const vals = chosen.map((m) => m.ratings[k]);
              const best =
                chosen.length < 2
                  ? null
                  : RATING_BETTER[k]
                    ? Math.max(...vals)
                    : Math.min(...vals);
              return (
                <section key={k} className="compare-card">
                  <h2>
                    {RATING_NAMES[k]} <span className="compare-unit">1–5</span>
                  </h2>
                  <p className="compare-note">
                    {RATING_BETTER[k]
                      ? "Higher is more widely used."
                      : "Lower is better."}
                  </p>
                  <ul>
                    {chosen.map((m, i) => (
                      <li
                        key={m.id}
                        className={vals[i] === best ? "is-best" : ""}
                      >
                        <span className="compare-num">{i + 1}</span>
                        <span className="compare-bar" aria-hidden="true">
                          <span style={{ width: `${vals[i] * 20}%` }} />
                        </span>
                        <span className="compare-value">
                          {vals[i]}/5
                          {vals[i] === best && (
                            <span className="compare-best">
                              <Icon name="check" size={14} /> best
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          <div className="compare-text">
            {chosen.map((m, i) => (
              <section key={m.id} className="compare-card">
                <h2>
                  <span className="compare-num">{i + 1}</span>{" "}
                  <RichText text={m.name} />
                </h2>
                <p>
                  <strong>Why chosen:</strong> <RichText text={m.why} />
                </p>
                <p>
                  <strong>Uses:</strong> {m.uses.join(", ")}.
                </p>
              </section>
            ))}
          </div>
        </>
      )}
    </main>
  );
}

// ---------------------------------------------------------------------------
// Material selection chart (Ashby-style)
// ---------------------------------------------------------------------------

type ChartId = "E-rho" | "s-rho" | "K-s";

interface Guide {
  n: number;
  label: string;
  formula: string;
  explain: string;
}

interface ChartDef {
  id: ChartId;
  label: string;
  x: {
    label: string;
    unit: string;
    get: (m: MaterialEntry) => number | undefined;
    domain: [number, number];
  };
  y: {
    label: string;
    unit: string;
    get: (m: MaterialEntry) => number | undefined;
    domain: [number, number];
  };
  guides: Guide[];
}

const DENSITY = {
  label: "Density",
  unit: "g/cm³",
  get: (m: MaterialEntry) => m.density,
  domain: [0.01, 30] as [number, number],
};

const CHARTS: ChartDef[] = [
  {
    id: "E-rho",
    label: "Stiffness vs density",
    x: DENSITY,
    y: {
      label: "Young’s modulus",
      unit: "GPa",
      get: (m) => m.modulus,
      domain: [0.0001, 3000],
    },
    guides: [
      {
        n: 1,
        label: "Light, stiff tie",
        formula: "E/ρ",
        explain:
          "A rod pulled in tension: stiffness per weight. Lines have slope 1.",
      },
      {
        n: 2,
        label: "Light, stiff beam",
        formula: "E^½/ρ",
        explain:
          "A beam in bending (choose the size freely): lines have slope 2.",
      },
      {
        n: 3,
        label: "Light, stiff panel",
        formula: "E^⅓/ρ",
        explain:
          "A flat plate in bending (choose the thickness): lines have slope 3.",
      },
    ],
  },
  {
    id: "s-rho",
    label: "Strength vs density",
    x: DENSITY,
    y: {
      label: "Strength",
      unit: "MPa",
      get: (m) => m.strength,
      domain: [0.1, 10000],
    },
    guides: [
      {
        n: 1,
        label: "Light, strong tie",
        formula: "σ/ρ",
        explain:
          "A rod pulled in tension: strength per weight. Lines have slope 1.",
      },
      {
        n: 1.5,
        label: "Light, strong beam",
        formula: "σ^⅔/ρ",
        explain: "A beam in bending: lines have slope 1.5.",
      },
      {
        n: 2,
        label: "Light, strong panel",
        formula: "σ^½/ρ",
        explain: "A plate in bending: lines have slope 2.",
      },
    ],
  },
  {
    id: "K-s",
    label: "Toughness vs strength",
    x: {
      label: "Strength",
      unit: "MPa",
      get: (m) => m.strength,
      domain: [0.1, 10000],
    },
    y: {
      label: "Fracture toughness",
      unit: "MPa·√m",
      get: (m) => m.toughness,
      domain: [0.1, 300],
    },
    guides: [],
  },
];

const PAD = { left: 56, right: 14, top: 14, bottom: 48 };

export function ChartTool({
  onBack,
  onCompare,
  onOpenMaterial,
  onUse,
}: {
  onBack: () => void;
  onCompare: (ids: string[]) => void;
  onOpenMaterial: (id: string) => void;
  onUse: () => void;
}) {
  const [chartId, setChartId] = useState<ChartId>("E-rho");
  const [shown, setShown] = useState<MaterialFamily[]>(FAMILIES);
  const [guideIdx, setGuideIdx] = useState(-1);
  const [shift, setShift] = useState(50);
  const [selected, setSelected] = useState<string | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [asTable, setAsTable] = useState(false);
  const [boxRef, width] = useWidth<HTMLDivElement>();
  useEffect(onUse, [onUse]);

  const chart = CHARTS.find((c) => c.id === chartId)!;
  const guide = chart.guides[guideIdx] ?? null;
  const height = Math.round(Math.min(560, Math.max(320, width * 0.72)));
  const sx = logScale(
    chart.x.domain[0],
    chart.x.domain[1],
    PAD.left,
    width - PAD.right,
  );
  const sy = logScale(
    chart.y.domain[0],
    chart.y.domain[1],
    height - PAD.bottom,
    PAD.top,
  );

  const data = materials
    .filter((m) => shown.includes(m.family))
    .flatMap((m) => {
      const x = chart.x.get(m);
      const y = chart.y.get(m);
      return x && y && x > 0 && y > 0 ? [{ m, x, y }] : [];
    });
  const pts = data.map((d) => ({ x: sx(d.x), y: sy(d.y) }));

  // Guide line: performance index M; the slider moves it across the chart (log scale around the middle).
  const midX = Math.sqrt(chart.x.domain[0] * chart.x.domain[1]);
  const midY = Math.sqrt(chart.y.domain[0] * chart.y.domain[1]);
  const mMid = guide ? indexValue(guide.n, midY, midX) : 1;
  const m = guide ? mMid * 10 ** (((shift - 50) / 50) * (6 / guide.n)) : 1;
  const above = guide
    ? data.filter((d) => indexValue(guide.n, d.y, d.x) >= m)
    : [];
  const best = guide
    ? [...data]
        .sort(
          (a, b) =>
            indexValue(guide.n, b.y, b.x) - indexValue(guide.n, a.y, a.x),
        )
        .slice(0, 5)
    : [];
  const sel = selected ? (data.find((d) => d.m.id === selected) ?? null) : null;

  const togglePick = (id: string) =>
    setPicked((p) =>
      p.includes(id)
        ? p.filter((x) => x !== id)
        : p.length >= 3
          ? p
          : [...p, id],
    );

  const onPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const i = nearest(pts, e.clientX - r.left, e.clientY - r.top, 24);
    setSelected(i >= 0 ? data[i].m.id : null);
  };

  const guideLine = () => {
    if (!guide) return null;
    const xs = [chart.x.domain[0], chart.x.domain[1]];
    const [x0, x1] = xs.map((x) => sx(x));
    const [y0, y1] = xs.map((x) => sy(guideY(guide.n, m, x)));
    return (
      <g className="guide">
        <line x1={x0} y1={y0} x2={x1} y2={y1} />
      </g>
    );
  };

  return (
    <main className="library tool-page tool-wide">
      <BackLink label="Tools" onBack={onBack} />
      <h1>Material selection chart</h1>
      <p className="skills-intro">
        Each mark is one material from the encyclopedia, on logarithmic scales.
        Materials of the same class cluster together. Tap or click a mark for
        details.
      </p>

      <div className="tool-controls">
        <div className="segmented" role="radiogroup" aria-label="Chart">
          {CHARTS.map((c) => (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={chartId === c.id}
              className={chartId === c.id ? "is-active" : ""}
              onClick={() => {
                setChartId(c.id);
                setGuideIdx(-1);
                setSelected(null);
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div
          className="family-toggles"
          role="group"
          aria-label="Material classes shown"
        >
          {FAMILIES.map((f) => (
            <button
              key={f}
              type="button"
              className={`family-toggle${shown.includes(f) ? " is-on" : ""}`}
              aria-pressed={shown.includes(f)}
              onClick={() =>
                setShown((s) =>
                  s.includes(f) ? s.filter((x) => x !== f) : [...s, f],
                )
              }
            >
              <LegendMarker family={f} /> {FAMILY_NAMES[f]}
            </button>
          ))}
        </div>
        {chart.guides.length > 0 && (
          <div className="guide-controls">
            <label className="tool-label">
              Guide line
              <select
                className="tool-select"
                value={guideIdx}
                onChange={(e) => setGuideIdx(Number(e.target.value))}
              >
                <option value={-1}>None</option>
                {chart.guides.map((g, i) => (
                  <option key={g.formula} value={i}>
                    {g.label} ({g.formula})
                  </option>
                ))}
              </select>
            </label>
            {guide && (
              <label className="tool-label tool-range">
                Move the line
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={shift}
                  onChange={(e) => setShift(Number(e.target.value))}
                  aria-valuetext={`${above.length} materials above the line`}
                />
              </label>
            )}
          </div>
        )}
        <button
          type="button"
          className="secondary"
          aria-pressed={asTable}
          onClick={() => setAsTable((t) => !t)}
        >
          <Icon name={asTable ? "chart" : "layers"} size={18} />{" "}
          {asTable ? "Show chart" : "Show as table"}
        </button>
      </div>

      {guide && (
        <p className="guide-explain">
          <strong>
            {guide.label}: maximize {guide.formula}.
          </strong>{" "}
          {guide.explain} Materials above and to the left of the line are
          better: <strong>{above.length}</strong> of {data.length} shown.
        </p>
      )}

      <div className="explorer-layout">
        <ChartFrame>
          {asTable ? (
            <div className="chart-table-wrap">
              <table className="chart-table">
                <caption className="sr-only">{chart.label}</caption>
                <thead>
                  <tr>
                    <th scope="col">Material</th>
                    <th scope="col">
                      {chart.x.label} ({chart.x.unit})
                    </th>
                    <th scope="col">
                      {chart.y.label} ({chart.y.unit})
                    </th>
                    {guide && <th scope="col">{guide.formula}</th>}
                    <th scope="col">Compare</th>
                  </tr>
                </thead>
                <tbody>
                  {[...data]
                    .sort((a, b) =>
                      guide
                        ? indexValue(guide.n, b.y, b.x) -
                          indexValue(guide.n, a.y, a.x)
                        : b.y - a.y,
                    )
                    .map((d) => (
                      <tr key={d.m.id}>
                        <th scope="row">
                          <LegendMarker family={d.m.family} />{" "}
                          <RichText text={d.m.name} />
                        </th>
                        <td>{fmt(d.x)}</td>
                        <td>{fmt(d.y)}</td>
                        {guide && <td>{fmt(indexValue(guide.n, d.y, d.x))}</td>}
                        <td>
                          <button
                            type="button"
                            className="link-button"
                            aria-pressed={picked.includes(d.m.id)}
                            onClick={() => togglePick(d.m.id)}
                          >
                            {picked.includes(d.m.id) ? "Added" : "Add"}
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="chart-box" ref={boxRef}>
              <svg
                className="ashby"
                width={width}
                height={height}
                role="img"
                aria-label={`${chart.label}: ${data.length} materials. Use the table view for the values.`}
                onPointerDown={onPointer}
              >
                {decadeTicks(...chart.x.domain).map((t) => (
                  <g key={`x${t}`}>
                    <line
                      className="grid"
                      x1={sx(t)}
                      x2={sx(t)}
                      y1={PAD.top}
                      y2={height - PAD.bottom}
                    />
                    <text
                      className="tick"
                      x={sx(t)}
                      y={height - PAD.bottom + 18}
                      textAnchor="middle"
                    >
                      {tickLabel(t)}
                    </text>
                  </g>
                ))}
                {decadeTicks(...chart.y.domain).map((t) => (
                  <g key={`y${t}`}>
                    <line
                      className="grid"
                      x1={PAD.left}
                      x2={width - PAD.right}
                      y1={sy(t)}
                      y2={sy(t)}
                    />
                    <text
                      className="tick"
                      x={PAD.left - 6}
                      y={sy(t) + 4}
                      textAnchor="end"
                    >
                      {tickLabel(t)}
                    </text>
                  </g>
                ))}
                <rect
                  className="frame"
                  x={PAD.left}
                  y={PAD.top}
                  width={width - PAD.left - PAD.right}
                  height={height - PAD.top - PAD.bottom}
                />
                <text
                  className="axis-label"
                  x={(PAD.left + width - PAD.right) / 2}
                  y={height - 8}
                  textAnchor="middle"
                >
                  {chart.x.label} ({chart.x.unit})
                </text>
                <text
                  className="axis-label"
                  transform={`translate(14 ${(PAD.top + height - PAD.bottom) / 2}) rotate(-90)`}
                  textAnchor="middle"
                >
                  {chart.y.label} ({chart.y.unit})
                </text>
                <svg
                  x={PAD.left}
                  y={PAD.top}
                  width={width - PAD.left - PAD.right}
                  height={height - PAD.top - PAD.bottom}
                  overflow="hidden"
                >
                  <g transform={`translate(${-PAD.left} ${-PAD.top})`}>
                    {guideLine()}
                    {data.map((d, i) => (
                      <Marker
                        key={d.m.id}
                        family={d.m.family}
                        x={pts[i].x}
                        y={pts[i].y}
                        r={picked.includes(d.m.id) ? 6.5 : 5}
                        className={`${guide && indexValue(guide.n, d.y, d.x) < m ? "is-dim" : ""}${picked.includes(d.m.id) ? " is-picked" : ""}`}
                      />
                    ))}
                    {sel && (
                      <circle
                        className="sel-ring"
                        cx={sx(sel.x)}
                        cy={sy(sel.y)}
                        r={11}
                      />
                    )}
                  </g>
                </svg>
              </svg>
            </div>
          )}

          <ul className="chart-legend" aria-label="Legend">
            {FAMILIES.map((f) => (
              <li key={f}>
                <LegendMarker family={f} /> {FAMILY_NAMES[f]}
              </li>
            ))}
          </ul>
        </ChartFrame>

        <div className="chart-side">
          {sel ? (
            <section className="compare-card chart-detail" aria-live="polite">
              <span className="lesson-branch">
                {FAMILY_NAMES[sel.m.family]} · {sel.m.group}
              </span>
              <h2>
                <RichText text={sel.m.name} />
              </h2>
              <p>
                {chart.x.label}: <strong>{fmt(sel.x)}</strong> {chart.x.unit} ·{" "}
                {chart.y.label}: <strong>{fmt(sel.y)}</strong> {chart.y.unit}
                {guide && (
                  <>
                    {" "}
                    · {guide.formula}:{" "}
                    <strong>{fmt(indexValue(guide.n, sel.y, sel.x))}</strong>
                  </>
                )}
              </p>
              <div className="settings-buttons">
                <button
                  type="button"
                  className="secondary"
                  aria-pressed={picked.includes(sel.m.id)}
                  onClick={() => togglePick(sel.m.id)}
                >
                  <Icon
                    name={picked.includes(sel.m.id) ? "check" : "scale"}
                    size={18}
                  />{" "}
                  {picked.includes(sel.m.id)
                    ? "Added to compare"
                    : "Add to compare"}
                </button>
                <button
                  type="button"
                  className="link-button"
                  onClick={() => onOpenMaterial(sel.m.id)}
                >
                  Open in encyclopedia <Icon name="arrow-right" size={16} />
                </button>
              </div>
            </section>
          ) : (
            <p className="compare-note">
              Tap a mark to see the material and add it to Compare (up to 3).
            </p>
          )}

          {guide && best.length > 0 && (
            <section className="compare-card">
              <h2>Best for {guide.label.toLowerCase()}</h2>
              <ol className="best-list">
                {best.map((d) => (
                  <li key={d.m.id}>
                    <button
                      type="button"
                      className="link-button"
                      onClick={() => setSelected(d.m.id)}
                    >
                      <RichText text={d.m.name} />
                    </button>{" "}
                    <span className="compare-unit">
                      {guide.formula} = {fmt(indexValue(guide.n, d.y, d.x))}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {picked.length > 0 && (
            <div
              className="compare-tray"
              role="region"
              aria-label="Materials to compare"
            >
              <span>
                <strong>{picked.length}</strong> selected:{" "}
                {picked.map((id) => plain(byId.get(id)!.name)).join(", ")}
              </span>
              <div className="settings-buttons">
                <button
                  type="button"
                  className="primary"
                  disabled={picked.length < 2}
                  onClick={() => onCompare(picked)}
                >
                  <Icon name="scale" size={18} /> Compare
                </button>
                <button
                  type="button"
                  className="link-button"
                  onClick={() => setPicked([])}
                >
                  Clear
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
