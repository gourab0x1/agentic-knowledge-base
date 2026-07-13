import { templatesSource } from '@/lib/templates-source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/templates'>) {
  return (
    <DocsLayout tree={templatesSource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
