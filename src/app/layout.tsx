import type {Metadata, Viewport} from 'next';
import {siteMetadata, siteViewport} from './site-config';
import {Analytics} from '@vercel/analytics/react';
import {Fraunces, Inter} from 'next/font/google';
import {ThemeProvider} from '@/components/theme-provider';
import {LanguageProvider} from '@/components/language-provider';
import {AnalyticsProvider} from '@/components/analytics-provider';

import './globals.css';
import React from 'react';

export const metadata: Metadata = siteMetadata;
export const viewport: Viewport = siteViewport;

/**
 * Vercel sets VERCEL=1 during its builds. Web Analytics and the toolbar only exist
 * there; elsewhere (local `next start`, CI) /_vercel/insights/script.js would 404
 * and log console errors.
 */
const onVercel = process.env.VERCEL === '1';

// Fraunces (a serif with character) for headings, Inter only for running text.
// Both are variable fonts exposed as CSS variables; tailwind.config.js maps them to
// font-display and font-sans.
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} font-sans`}
      suppressHydrationWarning
    >
      <body className="bg-background">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
        <AnalyticsProvider />
        {onVercel ? (
          <>
            <Analytics />
            {/* Plain inline script (CSP allows inline): next/script would add its client code to every page. */}
            <script
              id="remove-vercel-toolbar"
              dangerouslySetInnerHTML={{
                __html: `
                    (function() {
                      function removeToolbar() {
                        var selectors = ['vercel-live-feedback', 'vercel-toolbar', '#vercel-live-feedback', '[data-vercel-toolbar]'];
                        selectors.forEach(function(sel) {
                          var el = document.querySelector(sel);
                          if (el) el.remove();
                        });
                      }
                      removeToolbar();
                      var observer = new MutationObserver(removeToolbar);
                      observer.observe(document.documentElement, { childList: true, subtree: true });
                    })();
                  `,
              }}
            />
          </>
        ) : null}
      </body>
    </html>
  );
}
