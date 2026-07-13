import { playbooks } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { folderIconPlugin } from '@/lib/folder-icon-plugin';

export const playbooksSource = loader({
  baseUrl: '/playbooks',
  source: playbooks.toFumadocsSource(),
  plugins: [lucideIconsPlugin(), folderIconPlugin()],
});
