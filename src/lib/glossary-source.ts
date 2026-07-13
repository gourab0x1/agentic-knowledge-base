import { glossary } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { folderIconPlugin } from '@/lib/folder-icon-plugin';

export const glossarySource = loader({
  baseUrl: '/glossary',
  source: glossary.toFumadocsSource(),
  plugins: [lucideIconsPlugin(), folderIconPlugin()],
});
