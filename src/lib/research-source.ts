import { research } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { folderIconPlugin } from '@/lib/folder-icon-plugin';

export const researchSource = loader({
  baseUrl: '/research',
  source: research.toFumadocsSource(),
  plugins: [lucideIconsPlugin(), folderIconPlugin()],
});
