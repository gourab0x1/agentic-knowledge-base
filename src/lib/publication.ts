/**
 * The single source of truth for "is this page published" across the
 * site - robots/noindex, sitemap inclusion, and (later) llms.txt
 * inclusion all read this one function rather than each re-checking
 * `status` themselves. See docs/METADATA_STANDARD.md for the `status`
 * field's full, closed set of values; only `Published` counts as live.
 */
export function isPublished(status?: string): boolean {
  return status === 'Published';
}
