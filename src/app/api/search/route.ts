import { createSearchAPI } from 'fumadocs-core/search/server';
import { registry } from '@/lib/content/registry';

export const { GET } = createSearchAPI('simple', {
  // https://docs.orama.com/docs/orama-js/supported-languages
  language: 'english',
  indexes: async () => {
    const providers = registry.filter((provider) => provider.includeInSearch !== false);
    const results = await Promise.allSettled(providers.map((provider) => provider.getEntries()));

    const entries = results.flatMap((result, i) => {
      if (result.status === 'rejected') {
        console.error(`Content provider "${providers[i].id}" failed to load, excluding it from search:`, result.reason);
        return [];
      }
      return result.value;
    });

    return entries.map((entry) => ({
      title: entry.title,
      description: entry.description,
      breadcrumbs: entry.breadcrumbs,
      content: entry.content,
      url: entry.url,
      keywords: entry.tags?.join(' '),
    }));
  },
});
