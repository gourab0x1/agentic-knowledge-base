import { templates } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { folderIconPlugin } from '@/lib/folder-icon-plugin';

export const templatesSource = loader({
  baseUrl: '/templates',
  source: templates.toFumadocsSource(),
  plugins: [lucideIconsPlugin(), folderIconPlugin()],
});
