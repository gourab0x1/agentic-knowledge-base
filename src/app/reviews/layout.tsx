import { reviewsSource } from '@/lib/reviews-source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/reviews'>) {
  return (
    <DocsLayout tree={reviewsSource.getPageTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
