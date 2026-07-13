import { aiSkillsSource } from '@/lib/ai-skills-source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/ai-skills'>) {
  return (
    <DocsLayout tree={aiSkillsSource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
