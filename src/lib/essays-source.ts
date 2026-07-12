import { essays as essayEntries } from 'collections/server';

export interface Essay {
  slug: string;
  title: string;
  description: string;
  date: string;
  body: (typeof essayEntries)[number]['body'];
  toc: (typeof essayEntries)[number]['toc'];
}

function toEssay(entry: (typeof essayEntries)[number]): Essay {
  const slug = entry.info.path.replace(/\.mdx$/, '');
  return {
    slug,
    title: entry.title as string,
    description: entry.description as string,
    date: entry.date as string,
    body: entry.body,
    toc: entry.toc,
  };
}

export function getAllEssays(): Essay[] {
  return essayEntries
    .map(toEssay)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getEssayBySlug(slug: string): Essay | undefined {
  return getAllEssays().find((essay) => essay.slug === slug);
}
