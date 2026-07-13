'use client';

import { useMemo, useState, type ReactNode } from 'react';
import { usePathname } from 'fumadocs-core/framework';
import Link from 'fumadocs-core/link';
import { Popover, PopoverContent, PopoverTrigger } from 'fumadocs-ui/components/ui/popover';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface CollectionOption {
  url: string;
  title: string;
  description?: string;
  icon: ReactNode;
}

function isActive(url: string, pathname: string) {
  return pathname === url || pathname.startsWith(`${url}/`);
}

export function CollectionSwitcher({ options }: { options: CollectionOption[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const selected = useMemo(
    () => options.findLast((item) => isActive(item.url, pathname)),
    [options, pathname],
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className="flex min-w-0 max-w-full items-center gap-2 rounded-lg px-2.5 py-1.5 border bg-fd-secondary/50 text-start text-fd-secondary-foreground transition-colors hover:bg-fd-accent data-open:bg-fd-accent data-open:text-fd-accent-foreground"
      >
        <span className="size-4 shrink-0 text-fd-muted-foreground [&_svg]:size-4">
          {selected?.icon}
        </span>
        <span className="min-w-0 flex-1 truncate whitespace-nowrap text-sm font-medium">
          {selected?.title ?? 'Browse'}
        </span>
        <ChevronsUpDown className="shrink-0 ms-0.5 size-3.5 text-fd-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="flex flex-col gap-1 w-72 p-1 fd-scroll-container max-h-[70vh] overflow-y-auto"
      >
        {options.map((item) => {
          const active = selected?.url === item.url;
          return (
            <Link
              key={item.url}
              href={item.url}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-fd-accent hover:text-fd-accent-foreground"
            >
              <span className="size-5 shrink-0 text-fd-muted-foreground [&_svg]:size-4">
                {item.icon}
              </span>
              <span className="flex-1">
                <span className="block text-sm font-medium leading-none">{item.title}</span>
                {item.description ? (
                  <span className="block text-[0.8125rem] text-fd-muted-foreground mt-1">
                    {item.description}
                  </span>
                ) : null}
              </span>
              <Check className={cn('shrink-0 ms-auto size-3.5 text-fd-primary', !active && 'invisible')} />
            </Link>
          );
        })}
      </PopoverContent>
    </Popover>
  );
}
