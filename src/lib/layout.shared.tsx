import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import type { DocsLayoutProps } from 'fumadocs-ui/layouts/docs';

/**
 * Logo and collection switcher now live once in <SiteHeader> (see
 * src/app/layout.tsx), not per-layout - DocsLayout's own sidebar header
 * is too narrow to hold a switcher label gracefully. Every layout still
 * takes these shared options so links/search config stays centralized.
 */
export function baseOptions(): BaseLayoutProps & Pick<DocsLayoutProps, 'sidebar'> {
  return {
    links: [],
    // No sidebar collapse/rail toggle - the sidebar stays fixed open.
    sidebar: { collapsible: false },
  };
}
