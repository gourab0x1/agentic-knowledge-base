import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllEssays } from '@/lib/essays-source';

export const metadata: Metadata = {
  title: 'Essays',
  description: 'Long-form, opinionated writing on marketing, search, and AI agents - separate from the reference documentation.',
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function EssaysIndexPage() {
  const essays = getAllEssays();

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-2xl px-6 py-16">
        <span className="kn-section-heading">Essays</span>
        <h1 className="kn-hero-title" style={{ fontSize: '2.1rem', marginBottom: '0.75rem' }}>
          Long-form writing, not documentation
        </h1>
        <p className="kn-hero-subtitle" style={{ marginBottom: '3rem' }}>
          Opinionated, single-author essays on marketing, search, and AI agents. The reference
          docs live in <Link href="/docs" className="kn-powered-by-link">the knowledge base</Link> -
          this is where we think out loud instead.
        </p>

        <div className="flex flex-col gap-10">
          {essays.map((essay) => (
            <article key={essay.slug}>
              <time className="kn-pillar-count" dateTime={essay.date}>
                {formatDate(essay.date)}
              </time>
              <h2 style={{ margin: '0.35rem 0 0.5rem' }}>
                <Link href={`/essays/${essay.slug}`} className="kn-essay-title-link">
                  {essay.title}
                </Link>
              </h2>
              <p className="kn-pillar-desc" style={{ fontSize: '0.95rem' }}>
                {essay.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
