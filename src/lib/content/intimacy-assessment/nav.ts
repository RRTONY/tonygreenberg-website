// The Unified Intimacy Intelligence Assessment (UIIA) menu and route list, ported from the UIIA Manus app's
// client/src/components/Navigation.tsx and client/src/App.tsx (source export, 2026-12-01). The app lived at
// the root of its own Manus domain (intimacyassess-tcir3hon.manus.space); here every page sits under
// /intimacy-assessment, so `ia()` adds the prefix.

export const UIIA_BASE = "/intimacy-assessment";

/** "/about" -> "/intimacy-assessment/about", "/" -> "/intimacy-assessment". */
export function ia(path: string) {
  if (path === "/" || path === "") return UIIA_BASE;
  return `${UIIA_BASE}${path.startsWith("/") ? path : `/${path}`}`;
}

export type UiiaNavLink = { href: string; label: string };

/** The app's menu (Navigation.tsx `navLinks`), app paths. */
export const uiiaNavLinks: UiiaNavLink[] = [
  { href: "/", label: "Home" },
  { href: "/assessment", label: "Take Assessment" },
  { href: "/personas", label: "Example Profiles" },
  { href: "/about", label: "The Science" },
];

/** Every static UIIA route (App.tsx router minus /404 and /personas/:id), for the sitemap and tests. */
export const uiiaRoutes = ["/", "/about", "/assessment", "/personas", "/results"] as const;

/** Left out of the sitemap: /results only shows the visitor's own answers from this browser tab. */
export const uiiaUnlistedRoutes = ["/results"] as const;
