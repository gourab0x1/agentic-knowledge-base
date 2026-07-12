/**
 * The permanent, backend-agnostic content contract. See README.md in this
 * directory for the architecture rule this interface exists to enforce.
 */

export interface ContentEntry {
  id: string;
  url: string;
  title: string;
  description?: string;
  content: string;
  breadcrumbs?: string[];
  tags?: string[];
  /**
   * Provider-specific extras (publishedAt, authors, readingTime, category,
   * image, canonical, draft, featured, etc). Consumers that don't care about
   * a given key ignore it. This field exists so the core shape above never
   * needs to grow again as new content types arrive.
   */
  metadata?: Record<string, unknown>;
}

export interface ContentProvider {
  id: string;
  title: string;
  getEntries(): Promise<ContentEntry[]>;
  /** @defaultValue true */
  includeInSearch?: boolean;
  /** @defaultValue true */
  includeInLlms?: boolean;
}
