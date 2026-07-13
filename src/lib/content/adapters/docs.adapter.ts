/**
 * The only file besides `@/lib/source` that is allowed to know Fumadocs
 * exists. See ../README.md for the architecture rule.
 */

import { source } from '@/lib/source';
import { getBreadcrumbItems } from 'fumadocs-core/breadcrumb';
import { docsRoute } from '@/lib/shared';
import { isPublished } from '@/lib/publication';
import { toPublicPath, rewriteInternalLinks } from '../url-resolver';
import type { ContentEntry, ContentProvider } from '../types';

async function getEntries(): Promise<ContentEntry[]> {
  const tree = source.getPageTree();

  return Promise.all(
    source
      .getPages()
      .filter((page) => isPublished(page.data.status))
      .map(async (page) => {
        const breadcrumbs = getBreadcrumbItems(page.url, tree)
          .map((item) => (typeof item.name === 'string' ? item.name : String(item.name)));

        return {
          id: page.url,
          url: toPublicPath(page.url),
          title: page.data.title,
          description: page.data.description,
          content: rewriteInternalLinks(await page.data.getText('processed'), docsRoute),
          breadcrumbs: breadcrumbs.length > 0 ? breadcrumbs : undefined,
        };
      }),
  );
}

export const docsProvider: ContentProvider = {
  id: 'docs',
  title: 'Documentation',
  getEntries,
};
