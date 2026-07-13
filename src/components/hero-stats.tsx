'use client';

import { Database, CalendarClock } from 'lucide-react';
import { useCountUp } from '@/lib/use-count-up';

interface HeroStatsProps {
  publishedCount: number;
  lastUpdated: string;
}

export function HeroStats({ publishedCount, lastUpdated }: HeroStatsProps) {
  const objects = useCountUp(publishedCount);

  return (
    <div className="kn-stat-panel">
      <span className="kn-stat-panel-label kn-stat-panel-label-accent">Building in Public</span>

      <div className="kn-stat-tile">
        <span className="kn-stat-tile-icon">
          <Database />
        </span>
        <div>
          <span className="kn-stat-tile-label">Knowledge Objects</span>
          <span className="kn-stat-tile-number">
            {objects.toLocaleString()} <span className="kn-stat-tile-unit">published</span>
          </span>
        </div>
      </div>

      <div className="kn-stat-tile">
        <span className="kn-stat-tile-icon">
          <CalendarClock />
        </span>
        <div>
          <span className="kn-stat-tile-label">Last Updated</span>
          <span className="kn-stat-tile-number">{lastUpdated}</span>
        </div>
      </div>
    </div>
  );
}
