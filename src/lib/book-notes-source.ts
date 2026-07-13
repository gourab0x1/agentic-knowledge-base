import { bookNotes } from 'collections/server';
import { loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { folderIconPlugin } from '@/lib/folder-icon-plugin';

export const bookNotesSource = loader({
  baseUrl: '/book-notes',
  source: bookNotes.toFumadocsSource(),
  plugins: [lucideIconsPlugin(), folderIconPlugin()],
});
