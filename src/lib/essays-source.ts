import { essays } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';

export const essaysSource = loader({
  baseUrl: '/essays',
  source: essays.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});
