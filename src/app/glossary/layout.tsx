import { glossarySource } from '@/lib/glossary-source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/glossary'>) {
  return (
    <DocsLayout tree={glossarySource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
