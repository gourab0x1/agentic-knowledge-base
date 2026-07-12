import { docs } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { docsContentRoute, docsImageRoute, docsRoute } from './shared';
import { toPublicPath, rewriteInternalLinks } from './content/url-resolver';

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export function getPageImage(page: (typeof source)['$inferPage']) {
  const segments = [...page.slugs, 'image.png'];

  return {
    segments,
    url: `${docsImageRoute}/${segments.join('/')}`,
  };
}

export function getPageMarkdownUrl(page: (typeof source)['$inferPage']) {
  const segments = [...page.slugs, 'content.md'];

  return {
    segments,
    url: `${docsContentRoute}/${segments.join('/')}`,
  };
}

/**
 * Single-page markdown text for the "Copy Markdown" button and
 * content-negotiated requests (see proxy.ts). Docs-rendering-specific -
 * not part of the content registry, which only aggregates across providers.
 */
export async function getLLMText(page: (typeof source)['$inferPage']) {
  const processed = rewriteInternalLinks(await page.data.getText('processed'), docsRoute);

  return `# ${page.data.title} (${toPublicPath(page.url)})

${processed}`;
}
