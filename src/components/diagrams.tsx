interface FunnelStage {
  label: string;
  value: number;
}

interface FunnelProps {
  stages: FunnelStage[];
}

/**
 * A narrowing horizontal-bar funnel chart - deterministic, no client JS.
 * Each stage after the first shows its percentage of the top stage.
 */
export function Funnel({ stages }: FunnelProps) {
  const max = stages[0]?.value ?? 1;

  return (
    <div className="kn-funnel not-prose">
      {stages.map((stage, i) => {
        const pct = max > 0 ? (stage.value / max) * 100 : 0;
        const widthPct = 30 + (pct / 100) * 70;

        return (
          <div className="kn-funnel-row" key={stage.label}>
            <div className="kn-funnel-bar-track">
              <div className="kn-funnel-bar" style={{ width: `${widthPct}%` }} />
            </div>
            <div className="kn-funnel-meta">
              <span className="kn-funnel-label">{stage.label}</span>
              <span className="kn-funnel-value">
                {stage.value.toLocaleString()}
                {i > 0 && <span className="kn-funnel-pct"> ({pct.toFixed(0)}%)</span>}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface QuadrantItem {
  label: string;
  /** 0-100, left to right */
  x: number;
  /** 0-100, bottom to top */
  y: number;
}

interface QuadrantProps {
  xLabel: string;
  yLabel: string;
  items: QuadrantItem[];
}

/**
 * A 2x2 matrix (Impact/Effort, Now/Next/Later-style frameworks) with
 * plotted, labeled points. Deterministic, no client JS.
 */
export function Quadrant({ xLabel, yLabel, items }: QuadrantProps) {
  return (
    <div className="kn-quadrant not-prose">
      <span className="kn-quadrant-ylabel">{yLabel}</span>
      <div className="kn-quadrant-grid">
        <div className="kn-quadrant-cell" />
        <div className="kn-quadrant-cell" />
        <div className="kn-quadrant-cell" />
        <div className="kn-quadrant-cell" />
        {items.map((item) => (
          <span
            key={item.label}
            className="kn-quadrant-point"
            style={{ left: `${item.x}%`, bottom: `${item.y}%` }}
          >
            {item.label}
          </span>
        ))}
      </div>
      <span className="kn-quadrant-xlabel">{xLabel}</span>
    </div>
  );
}
