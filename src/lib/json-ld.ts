import { getCanonicalUrl } from '@/lib/canonical';
import { appName, organizationId, siteUrl, websiteId } from '@/lib/shared';

interface ArticleJsonLdInput {
  title: string;
  description?: string;
  url: string;
  genre?: string;
  kind?: string;
}

/**
 * Metadata Standard's genre/kind -> schema.org @type mapping
 * (docs/METADATA_STANDARD.md). `kind === 'Glossary Entry'` wins over genre
 * since it names a specific structural shape (a defined term) independent
 * of the article's genre.
 */
function resolveSchemaType(genre?: string, kind?: string): string {
  if (kind === 'Glossary Entry') return 'DefinedTerm';

  switch (genre) {
    case 'Procedural':
      return 'HowTo';
    case 'Catalog':
      return 'Review';
    case 'Argued':
      return 'Article';
    default:
      return 'TechArticle';
  }
}

export function buildArticleJsonLd({ title, description, url, genre, kind }: ArticleJsonLdInput) {
  const schemaType = resolveSchemaType(genre, kind);
  // Article/TechArticle name their title via `headline`; the other mapped
  // types (HowTo, Review, DefinedTerm) use `name` per schema.org.
  const titleField =
    schemaType === 'Article' || schemaType === 'TechArticle' ? { headline: title } : { name: title };

  return {
    '@context': 'https://schema.org',
    '@type': schemaType,
    ...titleField,
    ...(description && { description }),
    url: getCanonicalUrl(url),
    isPartOf: { '@id': websiteId },
    publisher: { '@id': organizationId },
  };
}

interface CollectionJsonLdInput {
  title: string;
  description?: string;
  url: string;
}

/**
 * For collection landing pages (the root of /docs, /playbooks, etc.) -
 * these are navigation hubs, not individual articles, so they use
 * CollectionPage rather than the genre/kind-mapped types in
 * buildArticleJsonLd.
 */
export function buildCollectionJsonLd({ title, description, url }: CollectionJsonLdInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    ...(description && { description }),
    url: getCanonicalUrl(url),
    isPartOf: { '@id': websiteId },
    publisher: { '@id': organizationId },
  };
}

/**
 * Organization + WebSite entities, declared once and referenced by @id from
 * every page's article JSON-LD (see buildArticleJsonLd) instead of being
 * re-declared on every page.
 */
export function buildSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: appName,
        url: siteUrl,
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: appName,
        url: `${siteUrl}/resources`,
        publisher: { '@id': organizationId },
      },
    ],
  };
}

/**
 * Next.js's documented JSON-LD pattern is dangerouslySetInnerHTML with a
 * JSON.stringify'd body; escaping `<` prevents a stray "</script>" inside
 * any title/description from breaking out of the tag. Shared so per-page
 * and sitewide JSON-LD serialize the same way.
 */
export function toJsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
