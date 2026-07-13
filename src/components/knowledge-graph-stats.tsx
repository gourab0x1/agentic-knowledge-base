'use client';

import { useCountUp } from '@/lib/use-count-up';

interface KnowledgeGraphStatsProps {
  domains: number;
  concepts: number;
  connections: number;
}

export function KnowledgeGraphStats({ domains, concepts, connections }: KnowledgeGraphStatsProps) {
  const domainsCount = useCountUp(domains);
  const conceptsCount = useCountUp(concepts);
  const connectionsCount = useCountUp(connections);

  return (
    <div className="kn-stat-panel">
      <span className="kn-stat-panel-label kn-stat-panel-label-accent">Knowledge Graph</span>

      <div className="kn-stats">
        <div>
          <span className="kn-stat-number">{domainsCount}</span>
          <span className="kn-stat-label">Domains</span>
        </div>
        <div>
          <span className="kn-stat-number">{conceptsCount.toLocaleString()}+</span>
          <span className="kn-stat-label">Concepts</span>
        </div>
        <div>
          <span className="kn-stat-number">{connectionsCount.toLocaleString()}+</span>
          <span className="kn-stat-label">Connections</span>
        </div>
      </div>
    </div>
  );
}
