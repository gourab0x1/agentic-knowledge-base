import type { MetadataRoute } from 'next';
import { source } from '@/lib/source';
import { essaysSource } from '@/lib/essays-source';
import { playbooksSource } from '@/lib/playbooks-source';
import { templatesSource } from '@/lib/templates-source';
import { aiSkillsSource } from '@/lib/ai-skills-source';
import { caseStudiesSource } from '@/lib/case-studies-source';
import { reviewsSource } from '@/lib/reviews-source';
import { bookNotesSource } from '@/lib/book-notes-source';
import { librarySource } from '@/lib/library-source';
import { researchSource } from '@/lib/research-source';
import { directorySource } from '@/lib/directory-source';
import { glossarySource } from '@/lib/glossary-source';

const SITE_URL = 'https://kynetiq-resources.vercel.app';

// All 12 collections. Not yet filtered by Draft/Not Created status - the
// underlying page schema strips unknown frontmatter fields (including
// `status`) before this code ever sees it, so that filter needs the
// schema extension planned for the noindex item, not this one.
const ALL_SOURCES = [
  source,
  essaysSource,
  playbooksSource,
  templatesSource,
  aiSkillsSource,
  caseStudiesSource,
  reviewsSource,
  bookNotesSource,
  librarySource,
  researchSource,
  directorySource,
  glossarySource,
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ALL_SOURCES.flatMap((src) => src.getPages());

  return pages.map((page) => ({
    url: `${SITE_URL}/resources${page.url}`,
    changeFrequency: 'weekly',
    priority: 0.5,
  }));
}
