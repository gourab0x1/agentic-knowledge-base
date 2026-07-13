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

/**
 * Every collection's Fumadocs source in one place - shared by sitemap.ts
 * and anything else that needs to enumerate pages across all 12
 * collections (e.g. homepage stats), so there is one list to keep in
 * sync with source.config.ts rather than several copies.
 */
export const ALL_SOURCES = [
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
