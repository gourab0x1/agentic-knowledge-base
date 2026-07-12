/**
 * Reads the same raw `essays` collection `essays-source.ts` uses for
 * rendering - no changes to the collection definition, no migration.
 * Rendering keeps using essays-source.ts directly; this is a separate,
 * parallel read path that exists only for the registry.
 */

import { essays as essayEntries } from 'collections/server';
import { docsRoute } from '@/lib/shared';
import { toPublicPath, rewriteInternalLinks } from '../url-resolver';
import type { ContentEntry, ContentProvider } from '../types';

async function getEntries(): Promise<ContentEntry[]> {
  return Promise.all(
    essayEntries.map(async (entry) => {
      const slug = entry.info.path.replace(/\.mdx$/, '');

      return {
        id: slug,
        url: toPublicPath(`/essays/${slug}`),
        title: entry.title,
        description: entry.description,
        content: rewriteInternalLinks(await entry.getText('processed'), docsRoute),
        breadcrumbs: ['Essays'],
        metadata: {
          publishedAt: entry.date,
        },
      };
    }),
  );
}

export const essaysProvider: ContentProvider = {
  id: 'essays',
  title: 'Essays',
  getEntries,
};
