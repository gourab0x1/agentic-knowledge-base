interface StatBlockProps {
  value: string;
  label: string;
  source?: string;
}

/**
 * A static, in-prose stat callout - distinct from the animated
 * hero-stats.tsx/knowledge-graph-stats.tsx (those are page-specific).
 * `source` is optional but expected whenever the stat is a disputable
 * claim, per Editorial Guidelines Section 7's citation rule.
 */
export function StatBlock({ value, label, source }: StatBlockProps) {
  return (
    <div className="kn-content-stat not-prose">
      <span className="kn-content-stat-value">{value}</span>
      <span className="kn-content-stat-label">{label}</span>
      {source && <span className="kn-content-stat-source">Source: {source}</span>}
    </div>
  );
}
