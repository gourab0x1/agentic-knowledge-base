import Link from 'next/link';
import { FullSearchTrigger } from 'fumadocs-ui/layouts/shared/slots/search-trigger';
import { ThemeSwitch } from 'fumadocs-ui/layouts/shared/slots/theme-switch';
import { LogoWordmark } from '@/components/logo';
import { CollectionSwitcher } from '@/components/collection-switcher';
import { collectionOptions } from '@/lib/collections';
import { appName } from '@/lib/shared';

/**
 * The one persistent top bar for the entire site - logo, collection
 * switcher, search, and theme toggle, present identically above every
 * layout (DocsLayout's sidebar, HomeLayout's own header, everything).
 * HomeLayout's own header is hidden via CSS (global.css) since this
 * replaces it entirely rather than stacking alongside it. Height is
 * reserved via --fd-banner-height (global.css) so Fumadocs' own internal
 * sticky/height math accounts for it instead of overlapping or
 * overflowing.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 flex h-[3.75rem] shrink-0 items-center gap-3 border-b bg-fd-background/90 backdrop-blur-lg px-4">
      <Link href="/" className="inline-flex shrink-0 items-center gap-2">
        <LogoWordmark className="h-6 w-auto" />
        <span className="sr-only">{appName}</span>
      </Link>
      <CollectionSwitcher options={collectionOptions} />
      <div className="flex-1" />
      <FullSearchTrigger hideIfDisabled className="w-full max-w-[240px] rounded-full ps-2.5 max-sm:hidden" />
      <ThemeSwitch />
    </header>
  );
}
