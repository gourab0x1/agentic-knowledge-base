'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Coffee, FileText, Bot } from 'lucide-react';

function useCountUp(target: number, durationMs = 1400) {
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    let frame: number;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, durationMs]);

  return value;
}

export function HeroStats() {
  const coffee = useCountUp(1842);
  const words = useCountUp(8800);

  return (
    <div className="kn-stat-panel">
      <span className="kn-stat-panel-label">Behind this library</span>

      <div className="kn-stat-tile">
        <span className="kn-stat-tile-icon">
          <Coffee />
        </span>
        <div>
          <span className="kn-stat-tile-number">{coffee.toLocaleString()}</span>
          <span className="kn-stat-tile-label">cups of coffee, so far</span>
        </div>
      </div>

      <div className="kn-stat-tile">
        <span className="kn-stat-tile-icon">
          <FileText />
        </span>
        <div>
          <span className="kn-stat-tile-number">{words.toLocaleString()}+</span>
          <span className="kn-stat-tile-label">words published, for human readers</span>
        </div>
      </div>

      <Link href="/llms.txt" className="kn-stat-tile kn-stat-tile-link">
        <span className="kn-stat-tile-icon">
          <Bot />
        </span>
        <div>
          <span className="kn-stat-tile-number">/llms.txt</span>
          <span className="kn-stat-tile-label">fully machine-readable, for AI agents</span>
        </div>
      </Link>
    </div>
  );
}
