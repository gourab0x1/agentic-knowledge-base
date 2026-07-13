import { researchSource } from '@/lib/research-source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/research'>) {
  return (
    <DocsLayout tree={researchSource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
