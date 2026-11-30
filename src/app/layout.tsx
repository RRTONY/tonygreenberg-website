import type { Metadata } from "next";
import { preconnect } from "react-dom";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme-provider";
import { LazyToaster } from "@/components/lazy-toaster";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhereNext } from "@/components/where-next";
import { SiteChrome } from "@/components/site-chrome";
import { NavProgressBar } from "@/components/nav-progress-bar";
import { GoogleAnalytics } from "@/components/google-analytics";
import { GaEvents } from "@/components/ga-events";
import { getWebsiteJsonLd, getPersonJsonLd } from "@/lib/structured-data";
import { DEFAULT_DESCRIPTION, defaultOpenGraph, defaultTwitter } from "@/lib/seo-defaults";
import { sanityFetch } from "@/lib/sanity/client";
import { postCountQuery } from "@/lib/sanity/queries";
import "./globals.css";

const playfairDisplay = localFont({
  // Playfair Display, self-hosted (Google's latin files)
  src: [
    { path: "../lib/fonts/files/playfair-display/playfair-display-latin-normal-400-900.woff2", weight: "400 900", style: "normal" },
  ],
  variable: "--font-display",
});

const dmMono = localFont({
  // DM Mono, self-hosted (Google's latin files)
  src: [
    { path: "../lib/fonts/files/dm-mono/dm-mono-latin-normal-400.woff2", weight: "400", style: "normal" },
    { path: "../lib/fonts/files/dm-mono/dm-mono-latin-normal-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono",
});

const sourceSans3 = localFont({
  // Source Sans 3, self-hosted (Google's latin files)
  src: [
    { path: "../lib/fonts/files/source-sans-3/source-sans-3-latin-normal-200-900.woff2", weight: "200 900", style: "normal" },
  ],
  variable: "--font-body",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tonygreenberg.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tony Greenberg | Strategist, Author & CEO of RampRate",
    template: "%s | Tony Greenberg",
  },
  description: DEFAULT_DESCRIPTION,
  // Shared fallbacks for every page (image included); see seo-defaults.ts.
  openGraph: defaultOpenGraph,
  twitter: defaultTwitter,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Every content image comes straight from Sanity's CDN (src/lib/images/image-loader.ts); open
  // that connection while the HTML is still arriving so the hero photo starts sooner.
  preconnect("https://cdn.sanity.io");
  const [websiteJsonLd, personJsonLd, essayCount] = await Promise.all([
    getWebsiteJsonLd(),
    getPersonJsonLd(),
    sanityFetch<number>({ query: postCountQuery, tags: ["post"] }),
  ]);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfairDisplay.variable} ${dmMono.variable} ${sourceSans3.variable} h-full antialiased`}
    >
      {/* suppressHydrationWarning: a browser extension (ClickUp, seen in the
          wild here) injects a class onto <body> before React hydrates —
          this is a client-only DOM mutation from outside the app, not a
          real server/client markup mismatch, so it's safe to suppress here
          specifically (unlike suppressing it broadly across the tree). */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {/* Light by default and not tied to the OS setting, matching legacy's
            ThemeContext (`defaultTheme="light"`, no system detection) and the
            live site. The toggle still switches and remembers the choice. */}
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <NavProgressBar />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-9999 focus:rounded focus:bg-brand-gold focus:px-4 focus:py-2 focus:text-sm focus:text-white"
          >
            Skip to main content
          </a>
          <SiteChrome>
            <SiteHeader essayCount={essayCount} />
          </SiteChrome>
          <main id="main-content" role="main" className="flex-1">
            {children}
          </main>
          <SiteChrome>
            <WhereNext />
            <SiteFooter />
          </SiteChrome>
          <LazyToaster />
        </ThemeProvider>
        <GoogleAnalytics />
        <GaEvents />
      </body>
    </html>
  );
}
