'use client';

import { useEffect, useState } from 'react';

interface MermaidProps {
  chart: string;
}

/**
 * Renders Mermaid diagram syntax to SVG client-side. Covers flowcharts,
 * sequence diagrams, and decision trees the bespoke Funnel/Quadrant
 * components in diagrams.tsx don't - authored as plain text rather than
 * structured props.
 */
export function Mermaid({ chart }: MermaidProps) {
  const [svg, setSvg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    import('mermaid').then(({ default: mermaid }) => {
      mermaid.initialize({ startOnLoad: false, theme: 'neutral' });
      const id = `kn-mermaid-${Math.random().toString(36).slice(2)}`;
      mermaid.render(id, chart).then(({ svg: renderedSvg }) => {
        if (!cancelled) setSvg(renderedSvg);
      });
    });

    return () => {
      cancelled = true;
    };
  }, [chart]);

  if (!svg) {
    return <div className="kn-mermaid not-prose kn-mermaid-loading" aria-hidden="true" />;
  }

  return <div className="kn-mermaid not-prose" dangerouslySetInnerHTML={{ __html: svg }} />;
}
