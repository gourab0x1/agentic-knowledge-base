import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import { Inter, Manrope } from 'next/font/google';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
import { buildSiteJsonLd, toJsonLdScript } from '@/lib/json-ld';

const inter = Inter({
  subsets: ['latin'],
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-heading',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://kynetiq-resources.vercel.app'),
  title: {
    default: 'Kynetiq Labs Knowledge Base',
    template: '%s | Kynetiq Labs',
  },
  description:
    'A free, open documentation library for AI-native marketing, GTM, SEO, GEO, and AEO - organized as a knowledge graph, not a blog.',
  icons: {
    icon: '/favicon.svg',
  },
};

const siteJsonLd = buildSiteJsonLd();

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${inter.className} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(siteJsonLd) }} />
        <RootProvider search={{ options: { api: '/resources/api/search' } }}>
          <SiteHeader />
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
