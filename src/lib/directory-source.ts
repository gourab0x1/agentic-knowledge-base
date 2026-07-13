import { directory } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { folderIconPlugin } from '@/lib/folder-icon-plugin';

export const directorySource = loader({
  baseUrl: '/directory',
  source: directory.toFumadocsSource(),
  plugins: [lucideIconsPlugin(), folderIconPlugin()],
});
