import { aiSkills } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { folderIconPlugin } from '@/lib/folder-icon-plugin';

export const aiSkillsSource = loader({
  baseUrl: '/ai-skills',
  source: aiSkills.toFumadocsSource(),
  plugins: [lucideIconsPlugin(), folderIconPlugin()],
});
