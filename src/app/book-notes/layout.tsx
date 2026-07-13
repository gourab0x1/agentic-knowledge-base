import { bookNotesSource } from '@/lib/book-notes-source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/book-notes'>) {
  return (
    <DocsLayout tree={bookNotesSource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
