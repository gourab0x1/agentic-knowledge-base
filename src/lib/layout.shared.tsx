import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import {
  BookOpen,
  PenLine,
  ClipboardList,
  LayoutTemplate,
  Bot,
  Briefcase,
  Star,
  BookOpenCheck,
  Library,
  FlaskConical,
  FolderOpenDot,
  SpellCheck,
} from 'lucide-react';
import { LogoWordmark } from '@/components/logo';
import { CollectionSwitcher, type CollectionOption } from '@/components/collection-switcher';
import { appName } from './shared';

const collectionOptions: CollectionOption[] = [
  { url: '/docs', title: 'Knowledge Base', icon: <BookOpen /> },
  { url: '/essays', title: 'Essays', icon: <PenLine /> },
  { url: '/playbooks', title: 'Playbooks', icon: <ClipboardList /> },
  { url: '/templates', title: 'Templates', icon: <LayoutTemplate /> },
  { url: '/ai-skills', title: 'AI Skills', icon: <Bot /> },
  { url: '/case-studies', title: 'Case Studies', icon: <Briefcase /> },
  { url: '/reviews', title: 'Reviews & Comparisons', icon: <Star /> },
  { url: '/book-notes', title: 'Book Notes', icon: <BookOpenCheck /> },
  { url: '/library', title: 'Library', icon: <Library /> },
  { url: '/research', title: 'Research', icon: <FlaskConical /> },
  { url: '/directory', title: 'Directory', icon: <FolderOpenDot /> },
  { url: '/glossary', title: 'Glossary', icon: <SpellCheck /> },
];

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2 text-fd-foreground">
          <LogoWordmark className="h-6 w-auto" />
          <span className="sr-only">{appName}</span>
        </span>
      ),
      children: <CollectionSwitcher options={collectionOptions} />,
    },
    links: [],
  };
}
