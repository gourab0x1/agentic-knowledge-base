import { caseStudiesSource } from '@/lib/case-studies-source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/case-studies'>) {
  return (
    <DocsLayout tree={caseStudiesSource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
