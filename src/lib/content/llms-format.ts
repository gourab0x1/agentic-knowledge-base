import type { ContentEntry } from './types';

export interface EntryGroup {
  group: string;
  entries: ContentEntry[];
}

/**
 * Groups entries by their first breadcrumb, preserving encounter order.
 * Entries with no breadcrumbs (flat providers like Essays) fall into one
 * group named after the provider itself.
 */
export function groupByFirstBreadcrumb(entries: ContentEntry[], fallbackGroup: string): EntryGroup[] {
  const order: string[] = [];
  const groups = new Map<string, ContentEntry[]>();

  for (const entry of entries) {
    const key = entry.breadcrumbs?.[0] ?? fallbackGroup;
    if (!groups.has(key)) {
      order.push(key);
      groups.set(key, []);
    }
    groups.get(key)!.push(entry);
  }

  return order.map((group) => ({ group, entries: groups.get(group)! }));
}
