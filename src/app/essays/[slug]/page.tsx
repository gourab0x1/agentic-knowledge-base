import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllEssays, getEssayBySlug } from '@/lib/essays-source';
import { getMDXComponents } from '@/components/mdx';

export default async function EssayPage(props: PageProps<'/essays/[slug]'>) {
  const { slug } = await props.params;
  const essay = getEssayBySlug(slug);
  if (!essay) notFound();

  const MDX = essay.body;

  return (
    <main className="flex-1">
      <article className="mx-auto max-w-2xl px-6 py-16">
        <Link href="/essays" className="kn-pillar-count">
          &larr; Essays
        </Link>
        <h1 className="kn-hero-title" style={{ fontSize: '2.3rem', margin: '0.75rem 0 0.5rem' }}>
          {essay.title}
        </h1>
        <time className="kn-pillar-count" dateTime={essay.date}>
          {new Date(essay.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </time>
        <div className="kn-essay-prose prose">
          <MDX components={getMDXComponents()} />
        </div>
      </article>
    </main>
  );
}

export async function generateStaticParams() {
  return getAllEssays().map((essay) => ({ slug: essay.slug }));
}

export async function generateMetadata(props: PageProps<'/essays/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const essay = getEssayBySlug(slug);
  if (!essay) notFound();

  return {
    title: essay.title,
    description: essay.description,
  };
}
