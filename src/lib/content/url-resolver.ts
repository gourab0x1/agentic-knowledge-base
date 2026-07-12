/**
 * The one module that owns URL-shaping for the content platform. Adapters
 * call `toPublicPath` when building each ContentEntry.url, so every other
 * consumer (search, llms, and anything registered later) can treat
 * ContentEntry.url as already-correct and never think about basePath.
 *
 * toAbsoluteUrl / toCanonicalUrl are intentionally not implemented yet -
 * there is no consumer for them today (no sitemap, no RSS, no canonical
 * tags exist in this project). When one of those gets built, it belongs
 * here, not as ad hoc logic in whatever route needs it.
 */

const BASE_PATH = '/resources';

export function toPublicPath(internalPath: string): string {
  return `${BASE_PATH}${internalPath}`;
}

/**
 * Raw text content (Markdown bodies) can carry embedded links written
 * relative to a provider's own internal root (e.g. docs content links to
 * `/docs/...`). Since that text is served as-is (search index, llms-full.txt,
 * per-page markdown), those links never pass through toPublicPath above.
 * This rewrites every occurrence of a given internal prefix to its public
 * equivalent, reusing the same BASE_PATH rather than duplicating it.
 */
export function rewriteInternalLinks(text: string, internalPrefix: string): string {
  return text.replaceAll(`(${internalPrefix}`, `(${toPublicPath(internalPrefix)}`);
}
