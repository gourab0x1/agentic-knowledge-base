/**
 * Reads the `essaysSource` loader-based tree that `essays-source.ts` uses
 * for rendering - Essays is folder/category-based like every other
 * collection now, so this mirrors docs.adapter.ts exactly.
 */

import { essaysSource } from '@/lib/essays-source';
import { getBreadcrumbItems } from 'fumadocs-core/breadcrumb';
import { docsRoute } from '@/lib/shared';
import { isPublished } from '@/lib/publication';
import { toPublicPath, rewriteInternalLinks } from '../url-resolver';
import type { ContentEntry, ContentProvider } from '../types';

async function getEntries(): Promise<ContentEntry[]> {
  const tree = essaysSource.getPageTree();

  return Promise.all(
    essaysSource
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

export const essaysProvider: ContentProvider = {
  id: 'essays',
  title: 'Essays',
  getEntries,
};
