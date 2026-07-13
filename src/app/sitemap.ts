import type { MetadataRoute } from 'next';
import { isPublished } from '@/lib/publication';
import { siteUrl } from '@/lib/shared';
import { ALL_SOURCES } from '@/lib/all-sources';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ALL_SOURCES.flatMap((src) => src.getPages()).filter((page) =>
    isPublished(page.data.status),
  );

  return pages.map((page) => ({
    url: `${siteUrl}/resources${page.url}`,
    changeFrequency: 'weekly',
    priority: 0.5,
  }));
}
