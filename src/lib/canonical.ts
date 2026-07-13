import { siteUrl } from '@/lib/shared';

/**
 * Turns a page's basePath-relative route (`page.url`, e.g.
 * "/docs/8-search-ai-visibility/.../ai-seo") into the absolute URL used for
 * both JSON-LD `url` fields and `<link rel="canonical">` - one function so
 * sitemap, structured data, and canonical tags never disagree on a page's
 * real address. Mirrors the manual `/resources` prefixing already used by
 * sitemap.ts and getPageImage(), since Next's metadataBase resolution does
 * not know about the `/resources` basePath.
 */
export function getCanonicalUrl(pageUrl: string): string {
  return `${siteUrl}/resources${pageUrl}`;
}
