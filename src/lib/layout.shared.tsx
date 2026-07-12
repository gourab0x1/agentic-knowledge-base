import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { LogoWordmark } from '@/components/logo';
import { appName } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2 text-fd-foreground">
          <LogoWordmark className="h-6 w-auto" />
          <span className="sr-only">{appName}</span>
        </span>
      ),
    },
    links: [
      {
        text: 'Docs',
        url: '/docs',
      },
      {
        text: 'Essays',
        url: '/essays',
      },
    ],
  };
}
