import { directorySource } from '@/lib/directory-source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/directory'>) {
  return (
    <DocsLayout tree={directorySource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
