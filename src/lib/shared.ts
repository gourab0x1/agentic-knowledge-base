export const appName = 'Kynetiq Labs';
export const tagline = 'The Kynetiq Knowledge Base';
export const docsRoute = '/docs';
export const docsImageRoute = '/resources/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

export const siteUrl = 'https://kynetiq-resources.vercel.app';

// Stable @id anchors for the sitewide Organization/WebSite JSON-LD (declared
// once, see buildSiteJsonLd in @/lib/json-ld). Per-page JSON-LD references
// these by @id instead of re-declaring the full entities on every page.
export const organizationId = `${siteUrl}/resources/#organization`;
export const websiteId = `${siteUrl}/resources/#website`;

// no public repo yet - set this once the docs source moves to GitHub
export const gitConfig = {
  user: 'kynetiqlabs',
  repo: 'knowledge-base',
  branch: 'main',
};
