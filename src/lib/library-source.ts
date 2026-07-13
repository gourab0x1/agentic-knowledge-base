import { library } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { folderIconPlugin } from '@/lib/folder-icon-plugin';

export const librarySource = loader({
  baseUrl: '/library',
  source: library.toFumadocsSource(),
  plugins: [lucideIconsPlugin(), folderIconPlugin()],
});
