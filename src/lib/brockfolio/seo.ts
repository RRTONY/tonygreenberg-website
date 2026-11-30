import type { Metadata } from "next";

// Every /brockfolio page is private: never indexed, followed, archived, cached as a snippet or shared
// with a preview. No canonical, no Open Graph image, not in the sitemap, site search or llms.txt, and
// robots.txt disallows /brockfolio. The response header X-Robots-Tag (next.config.ts) says the same
// for crawlers that never read the HTML. Titles follow the Manus app's ("Brockfolio - Portfolio
// Intelligence"), with the page's own name first.
export const BROCKFOLIO_ROBOTS: Metadata["robots"] = {
  index: false,
  follow: false,
  nocache: true,
  noarchive: true,
  nosnippet: true,
  noimageindex: true,
  googleBot: { index: false, follow: false, noarchive: true, nosnippet: true, noimageindex: true },
};

export function brockfolioMetadata(pageTitle?: string): Metadata {
  return {
    title: { absolute: pageTitle ? `${pageTitle} | Brockfolio` : "Brockfolio - Portfolio Intelligence" },
    description: "Private portfolio dashboard.",
    robots: BROCKFOLIO_ROBOTS,
    openGraph: null,
    twitter: null,
    alternates: { canonical: null },
    referrer: "no-referrer",
  };
}
