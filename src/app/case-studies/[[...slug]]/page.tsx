import { caseStudiesSource } from '@/lib/case-studies-source';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { isPublished, isCollectionLandingPage } from '@/lib/publication';
import { getCanonicalUrl } from '@/lib/canonical';
import { buildCollectionJsonLd, toJsonLdScript } from '@/lib/json-ld';
import { getMDXComponents } from '@/components/mdx';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';

export default async function Page(props: PageProps<'/case-studies/[[...slug]]'>) {
  const params = await props.params;
  const page = caseStudiesSource.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const jsonLd = isCollectionLandingPage(params.slug)
    ? buildCollectionJsonLd({ title: page.data.title, description: page.data.description, url: page.url })
    : null;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }} />
      )}
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(caseStudiesSource, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return caseStudiesSource.generateParams();
}

export async function generateMetadata(props: PageProps<'/case-studies/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = caseStudiesSource.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    alternates: { canonical: getCanonicalUrl(page.url) },
    openGraph: { title: page.data.title, description: page.data.description },
    ...(!isCollectionLandingPage(params.slug) &&
      !isPublished(page.data.status) && { robots: { index: false, follow: false } }),
  };
}
