import { reviews } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { folderIconPlugin } from '@/lib/folder-icon-plugin';

export const reviewsSource = loader({
  baseUrl: '/reviews',
  source: reviews.toFumadocsSource(),
  plugins: [lucideIconsPlugin(), folderIconPlugin()],
});
