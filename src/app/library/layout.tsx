import { librarySource } from '@/lib/library-source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/library'>) {
  return (
    <DocsLayout tree={librarySource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
