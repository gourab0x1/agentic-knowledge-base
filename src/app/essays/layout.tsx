import { essaysSource } from '@/lib/essays-source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/essays'>) {
  return (
    <DocsLayout tree={essaysSource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
