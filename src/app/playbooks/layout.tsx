import { playbooksSource } from '@/lib/playbooks-source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/playbooks'>) {
  return (
    <DocsLayout tree={playbooksSource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
