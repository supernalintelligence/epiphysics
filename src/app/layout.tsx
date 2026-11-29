// src/app/layout.tsx
import './globals.css';
import 'katex/dist/katex.min.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import { Providers } from '@/app/providers';
import { getCachedSections } from '@/lib/content';
import { getRootPagesConfig } from '@/lib/content/pages-config';
import PageLayout from '@/components/PageLayout';
import { Metadata } from 'next';
import { Analytics } from '@/components/Analytics';
import { loadSiteConfig } from '@/lib/server/config';
import { PersonSchema, WebSiteSchema } from '@/components/seo';
import TTSInit from '@/components/TTSInitializer';
import SiteResume from '@/components/SiteResume';
import { orderPrimarySections, PRIMARY_SECTION_IDS } from '@/config/navigation';



export const metadata: Metadata = {
  metadataBase: new URL(loadSiteConfig().site.url),
  alternates: {
    types: {
      'application/rss+xml': '/api/feed',
      'application/atom+xml': '/api/feed?format=atom',
      'application/json': '/api/feed?format=json',
    },
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sections = await getCachedSections();
  const pagesConfig = await getRootPagesConfig();
  const config = loadSiteConfig();

  const formattedSections = sections.map(section => ({
    id: section.id,
    title: section.name
  }));

  // docs/.pages is not in the server bundle, so dynamic pages see null here.
  // Fall back to the same list in code so every page shows the same tabs.
  const orderedSections = orderPrimarySections(formattedSections, pagesConfig?.nav ?? PRIMARY_SECTION_IDS);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
        <PersonSchema />
        <WebSiteSchema />
      </head>
      <body className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100" suppressHydrationWarning>
        <Analytics />
        <div style={{ fontFamily: "Inter, sans-serif" }}>
          <Providers>
            <PageLayout sections={orderedSections} config={config}>
              {children}
            </PageLayout>
          </Providers>
        </div>
        <TTSInit />
        <SiteResume />
      </body>
    </html>
  );
}
