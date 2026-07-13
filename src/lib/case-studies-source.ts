import { caseStudies } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { folderIconPlugin } from '@/lib/folder-icon-plugin';

export const caseStudiesSource = loader({
  baseUrl: '/case-studies',
  source: caseStudies.toFumadocsSource(),
  plugins: [lucideIconsPlugin(), folderIconPlugin()],
});
