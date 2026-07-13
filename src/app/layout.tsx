import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import { Inter, Manrope } from 'next/font/google';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
import { buildSiteJsonLd, toJsonLdScript } from '@/lib/json-ld';
import { siteUrl } from '@/lib/shared';
import { GoogleTagManager } from '@next/third-parties/google';

const GTM_ID = 'GTM-WBKRHNQN';

const inter = Inter({
  subsets: ['latin'],
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-heading',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <GoogleTagManager gtmId={GTM_ID} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(siteJsonLd) }} />
        <RootProvider search={{ options: { api: '/resources/api/search' } }}>
          <SiteHeader />
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
