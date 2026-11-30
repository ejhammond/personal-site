import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import './fonts.css';
import './top-nav.css';
import './app-shell.css';
import { Theme } from '@astryxdesign/core/theme';
import { themes, defaultThemeSlug } from '@/astryx-themes';
import { AppShell } from '@astryxdesign/core/AppShell';
import { TopNav, TopNavHeading, TopNavItem } from '@astryxdesign/core/TopNav';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import ayhotaLogo from '@/images/ayhota-logo.png';
import Image from 'next/image';
import { AccountLink } from './account-link';
import { NavAccountLink } from './nav-account-link';
import { RootProviders } from './root-providers';
import { SpeedInsights } from '@vercel/speed-insights/next';

export const metadata: Metadata = {
  metadataBase: new URL('https://ayhota.com'),
  title: {
    default: 'Ayhota',
    template: '%s | Ayhota',
  },
  description: 'Essays and notes by EJ Hammond — topics vary.',
  applicationName: 'Ayhota',
  openGraph: {
    siteName: 'Ayhota',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
  other: {
    'apple-mobile-web-app-title': 'Ayhota',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* Preload the self-hosted Figtree (see src/app/fonts.css) so it is
          ready before first paint. React 19 hoists this to <head>. */}
      <link
        rel="preload"
        href="/fonts/figtree.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <RootProviders>
        <body>
          <Theme theme={themes[defaultThemeSlug]} mode="system">
            <AppShell
              height="auto"
              topNav={
                <TopNav
                  label="Top navigation"
                  heading={
                    <TopNavHeading
                      logo={
                        <Image
                          src={ayhotaLogo}
                          alt="Ayhota logo"
                          width={48}
                          height={48}
                        />
                      }
                      heading="Ayhota"
                      headingHref="/"
                    />
                  }
                  startContent={
                    <>
                      <TopNavItem label="Articles" href="/articles" />
                      <TopNavItem label="D&D" href="/dnd" />
                      <TopNavItem label="Finance" href="/finance" />
                      <TopNavItem label="Fitness" href="/fitness" />
                    </>
                  }
                  endContent={
                    <Suspense fallback={<AccountLink isLoggedIn={false} />}>
                      <NavAccountLink />
                    </Suspense>
                  }
                />
              }
            >
              {children}
            </AppShell>
          </Theme>
          <SpeedInsights />
        </body>
      </RootProviders>
    </html>
  );
}
