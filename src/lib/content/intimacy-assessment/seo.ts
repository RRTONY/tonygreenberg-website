import type { Metadata } from "next";
import { defaultOpenGraph, defaultTwitter, seoMetadata } from "@/lib/seo-defaults";
import { ia } from "@/lib/content/intimacy-assessment/nav";

// Page metadata for /intimacy-assessment/*, same pattern as the other Manus ports (SoulSmoke, Aqueous, Sake).
// The UIIA app had one title and description for the whole site (client/index.html) and nothing per page.
// Here the home page keeps the app's own title and share copy word for word; every other page is titled
// with its own H1 and described with its own intro line (porting rule: never invented copy). The share
// image is the section's own card, drawn by src/app/intimacy-assessment/opengraph-image.tsx; it's named
// here because a page's own openGraph/twitter images win over the file convention (checked in the built HTML).

export const UIIA_NAME = "Unified Intimacy Intelligence Assessment";
export const UIIA_SHORT = "UIIA";
/** client/index.html <title>. */
export const UIIA_HOME_TITLE = "Unified Intimacy Intelligence Assessment | Tony Greenberg";
/** client/index.html meta description (also the JSON-LD description). */
export const UIIA_APP_DESCRIPTION =
  "A 10-minute scientific framework synthesizing 40+ years of relationship research into a single assessment revealing your attachment patterns, sexual blueprint, communication style, and partnership compatibility. Created by Tony Greenberg.";
/** client/index.html og:description, short enough for a search snippet. */
export const UIIA_SHARE_DESCRIPTION =
  "Map the invisible architecture of your intimacy. 15 questions, 10 minutes, decades of science distilled into actionable self-knowledge.";

/** The section's share card (opengraph-image.tsx, 1200x630, built static), for Open Graph and X. */
export const UIIA_OG_IMAGE = {
  url: "/intimacy-assessment/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Unified Intimacy Intelligence Assessment: Map the invisible architecture of your intimacy",
};

export type UiiaSeo = {
  /** The app's path ("/" for the UIIA home, "/personas/sarah"). */
  path: string;
  /** The page's own H1 ("Home" becomes the app's site title). */
  title: string;
  description: string;
  /** The visitor's own results page: not for search. */
  noindex?: boolean;
};

/** The <title>: "<H1> | UIIA", or the app's own site title on the home page. */
export function uiiaTitle(title: string) {
  return title === "Home" ? UIIA_HOME_TITLE : `${title} | ${UIIA_SHORT}`;
}

export function uiiaMetadata({ path, title, description, noindex }: UiiaSeo): Metadata {
  const url = ia(path);
  const fullTitle = uiiaTitle(title);
  const shareTitle = title === "Home" ? UIIA_NAME : fullTitle;
  return seoMetadata({
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    authors: [{ name: "Tony Greenberg", url: "https://tonygreenberg.com" }],
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      ...defaultOpenGraph,
      siteName: "Tony Greenberg — Self-Discovery Tools",
      locale: "en_US",
      title: shareTitle,
      description,
      url,
      images: [UIIA_OG_IMAGE],
    },
    twitter: { ...defaultTwitter, title: shareTitle, description, images: [UIIA_OG_IMAGE.url] },
  });
}

/** Each page's SEO copy, from the page itself (H1 + intro), or the app's index.html for the home page. */
export const UIIA_SEO = {
  home: { path: "/", title: "Home", description: UIIA_SHARE_DESCRIPTION },
  about: {
    path: "/about",
    title: "Built on 40+ years of peer-reviewed relationship research",
    description:
      "Built on 40+ years of peer-reviewed relationship research. Every question maps to published research. Every score has a citation.",
  },
  assessment: {
    path: "/assessment",
    title: "Charting Your Intimacy Terrain",
    description:
      "You're about to answer 15 questions across 5 domains. There are no right or wrong answers — only honest ones.",
  },
  personas: {
    path: "/personas",
    title: "See what your results look like",
    description:
      "Explore three complete assessment profiles for diverse personas. Each demonstrates the depth of insight the UIIA provides across all five domains.",
  },
  results: {
    path: "/results",
    title: "Your Unified Intimacy Profile",
    description:
      "Below is your personalized assessment across all five domains. Each section reveals patterns, strengths, and growth opportunities unique to you.",
    noindex: true,
  },
} satisfies Record<string, UiiaSeo>;
