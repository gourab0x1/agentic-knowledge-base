import { essaysSource } from '@/lib/essays-source';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { isPublished } from '@/lib/publication';
import { getCanonicalUrl } from '@/lib/canonical';
import { getMDXComponents } from '@/components/mdx';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';

export default async function Page(props: PageProps<'/essays/[[...slug]]'>) {
  const params = await props.params;
  const page = essaysSource.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(essaysSource, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return essaysSource.generateParams();
}

export async function generateMetadata(props: PageProps<'/essays/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = essaysSource.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    alternates: { canonical: getCanonicalUrl(page.url) },
    ...(!isPublished(page.data.status) && { robots: { index: false, follow: false } }),
  };
}
