// @vitest-environment node
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import sitemap from "@/app/sitemap";
import { client } from "@/lib/sanity/client";
import { allPostSlugsQuery } from "@/lib/sanity/queries";
import { POST_REDIRECTS } from "@/lib/content/post-redirects";
import { BREWSOUL_COFFEES } from "@/lib/content/brewsoul-coffees";
import { CHARITIES } from "@/lib/content/charity-data";

const ROOT = path.resolve(import.meta.dirname, "../..");
const APP = path.join(ROOT, "src/app");
const SITE = "https://tonygreenberg.com";

// Every page.tsx in src/app, keyed by URL path (route groups dropped).
function pageFiles(dir = APP, out = new Map<string, string>()) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) pageFiles(full, out);
    else if (name === "page.tsx") {
      const route = "/" + path.relative(APP, dir).split(path.sep).filter((s) => !/^\(.*\)$/.test(s)).join("/");
      out.set(route === "/" ? "/" : route.replace(/\/$/, ""), full);
    }
  }
  return out;
}

const REDIRECT_PREFIX = Object.keys(POST_REDIRECTS)[0];

function withData(categories: unknown[] = []) {
  vi.mocked(client.fetch).mockImplementation((async (query: string) =>
    query === allPostSlugsQuery
      ? [
          { slug: "five-cups", _updatedAt: "2026-10-01" },
          { slug: "you-are-the-moat", _updatedAt: "2026-10-01" },
          ...(REDIRECT_PREFIX ? [{ slug: REDIRECT_PREFIX, _updatedAt: "2026-10-01" }] : []),
        ]
      : categories) as never);
}

describe("sitemap.xml", () => {
  it("lists only absolute https URLs on this site, with no duplicates", async () => {
    withData([{ slug: { current: "business" }, postCount: 10 }]);
    const urls = (await sitemap()).map((e) => e.url);
    for (const u of urls) expect(u.startsWith(SITE)).toBe(true);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls[0]).toBe(SITE);
  });

  it("leaves out password-protected and redirecting posts", async () => {
    withData();
    const urls = (await sitemap()).map((e) => e.url);
    expect(urls).toContain(`${SITE}/blog/five-cups`);
    expect(urls).not.toContain(`${SITE}/blog/you-are-the-moat`);
    if (REDIRECT_PREFIX) expect(urls).not.toContain(`${SITE}/blog/${REDIRECT_PREFIX}`);
  });

  it("leaves out thin (noindex) categories", async () => {
    withData([
      { slug: { current: "business" }, postCount: 10 },
      { slug: { current: "tiny" }, postCount: 1 },
    ]);
    const urls = (await sitemap()).map((e) => e.url);
    expect(urls).toContain(`${SITE}/blog/category/business`);
    expect(urls).not.toContain(`${SITE}/blog/category/tiny`);
  });

  it("includes every coffee and charity page", async () => {
    withData();
    const urls = new Set((await sitemap()).map((e) => e.url));
    for (const c of BREWSOUL_COFFEES) expect(urls.has(`${SITE}/brewsoul/coffee/${encodeURIComponent(c.id)}`)).toBe(true);
    for (const c of CHARITIES) expect(urls.has(`${SITE}/charity-scorecard/${c.slug}`)).toBe(true);
  });

  it("every fixed page listed exists, isn't noindex, and isn't a redirect", async () => {
    withData();
    const pages = pageFiles();
    const config = readFileSync(path.join(ROOT, "next.config.ts"), "utf8");
    const redirected = new Set([...config.matchAll(/source:\s*"(\/[^":*]*)"/g)].map((m) => m[1]));
    const fixed = (await sitemap())
      .map((e) => e.url.slice(SITE.length) || "/")
      .filter((p) => p !== "/" && !/^\/(blog\/|blog\/category\/|brewsoul\/(coffee|cities)\/|charity-scorecard\/|aqueous\/water\/|sake\/bottle\/|intimacy-assessment\/personas\/)./.test(p));
    const problems: string[] = [];
    for (const route of fixed) {
      const file = pages.get(route);
      if (!file) {
        problems.push(`${route}: no page.tsx`);
        continue;
      }
      const src = readFileSync(file, "utf8");
      if (/index:\s*false/.test(src)) problems.push(`${route}: noindex`);
      if (/^\s*(permanentRedirect|redirect)\(/m.test(src)) problems.push(`${route}: redirects`);
      if (redirected.has(route)) problems.push(`${route}: redirected in next.config.ts`);
    }
    expect(problems).toEqual([]);
  });

  it("lists each Aqueous water page once, for a real water, plus the Aqueous pages (not the dashboard or checkout return)", async () => {
    withData();
    const { bottledWaters } = await import("@/lib/content/aqueous/water-data");
    const urls = (await sitemap()).map((e) => e.url.slice(SITE.length));
    const waterPages = urls.filter((u) => u.startsWith("/aqueous/water/"));
    expect(waterPages.sort()).toEqual(bottledWaters.map((w) => `/aqueous/water/${w.id}`).sort());
    expect(urls).toContain("/aqueous");
    expect(urls).toContain("/aqueous/tap-water");
    expect(urls).not.toContain("/aqueous/dashboard");
    expect(urls).not.toContain("/aqueous/payment/success");
  });

  it("lists the Intimacy Assessment pages and its three example profiles, not the visitor's own results", async () => {
    withData();
    const urls = (await sitemap()).map((e) => e.url.slice(SITE.length));
    for (const u of ["/intimacy-assessment", "/intimacy-assessment/about", "/intimacy-assessment/assessment", "/intimacy-assessment/personas"]) {
      expect(urls).toContain(u);
    }
    expect(urls.filter((u) => u.startsWith("/intimacy-assessment/personas/")).sort()).toEqual(
      ["/intimacy-assessment/personas/jordan", "/intimacy-assessment/personas/marcus", "/intimacy-assessment/personas/sarah"],
    );
    expect(urls).not.toContain("/intimacy-assessment/results");
  });

  it("lists each Sake bottle page once, for a real sake, plus the Sake pages (not the visitor's own lists or the Terms duplicates)", async () => {
    withData();
    const { qprSakeDatabase } = await import("@/lib/content/sake/qpr-data");
    const urls = (await sitemap()).map((e) => e.url.slice(SITE.length));
    const bottlePages = urls.filter((u) => u.startsWith("/sake/bottle/"));
    expect(bottlePages.sort()).toEqual(qprSakeDatabase.map((s) => `/sake/bottle/${s.id}`).sort());
    expect(urls).toContain("/sake");
    expect(urls).toContain("/sake/rice");
    expect(urls).toContain("/sake/terms");
    for (const hidden of ["/sake/favorites", "/sake/my-reviews", "/sake/privacy", "/sake/dmca"]) expect(urls).not.toContain(hidden);
  });

  it("leaves out the account pages, Studio and member-only pages", async () => {
    withData();
    const urls = (await sitemap()).map((e) => e.url.slice(SITE.length));
    for (const p of ["/login", "/signup", "/forgot-password", "/reset-password", "/studio", "/my-highlights", "/my-impact", "/pri-research", "/oauth/authorize"]) {
      expect(urls).not.toContain(p);
    }
  });

  it("skips a Sanity category with no slug instead of crashing the sitemap", async () => {
    withData([{ slug: null, postCount: 10 }]);
    await expect(sitemap()).resolves.toBeInstanceOf(Array);
    expect((await sitemap()).some((e) => /\/blog\/category\/(undefined|null)?$/.test(e.url))).toBe(false);
  });

  it("lists every LiquidSun page except the checkout return and the hidden Speakeasy", async () => {
    withData();
    const urls = (await sitemap()).map((e) => e.url);
    for (const p of ["", "/altar", "/quadrant", "/tasting-journal", "/premium", "/partner"]) {
      expect(urls).toContain(`${SITE}/liquid-sun${p}`);
    }
    expect(urls).not.toContain(`${SITE}/liquid-sun/premium/success`);
    expect(urls).not.toContain(`${SITE}/liquid-sun/speakeasy`);
  });

  it("has only ASCII, percent-encoded URLs (e.g. tarrazu%C3%BA, not a raw accent)", async () => {
    withData();
    const urls = (await sitemap()).map((e) => e.url);
    for (const u of urls) expect(u).toMatch(/^[\x21-\x7e]+$/);
    expect(urls).toContain(`${SITE}/brewsoul/coffee/sw-roasting-costa-rica-tarraz%C3%BA`);
  });

  it("every dynamic sitemap URL maps to a route folder and a real slug in its data", async () => {
    withData();
    const pages = pageFiles();
    const { qprSakeDatabase } = await import("@/lib/content/sake/qpr-data");
    const { personas } = await import("@/lib/content/intimacy-assessment/personas");
    const { bottledWaters } = await import("@/lib/content/aqueous/water-data");
    const { CITIES } = await import("@/lib/content/brewsoul-cities");
    const groups: [string, string, string[]][] = [
      ["/sake/bottle/", "/sake/bottle/[id]", qprSakeDatabase.map((s) => s.id)],
      ["/intimacy-assessment/personas/", "/intimacy-assessment/personas/[id]", personas.map((p) => p.id)],
      ["/aqueous/water/", "/aqueous/water/[id]", bottledWaters.map((w) => w.id)],
      ["/brewsoul/coffee/", "/brewsoul/coffee/[id]", BREWSOUL_COFFEES.map((c) => c.id)],
      ["/brewsoul/cities/", "/brewsoul/cities/[slug]", CITIES.map((c) => c.slug)],
      ["/charity-scorecard/", "/charity-scorecard/[slug]", CHARITIES.map((c) => c.slug)],
    ];
    const urls = (await sitemap()).map((e) => e.url.slice(SITE.length));
    const problems: string[] = [];
    for (const [prefix, route, slugs] of groups) {
      if (!pages.has(route)) problems.push(`${route}: no page.tsx`);
      const known = new Set(slugs);
      for (const u of urls.filter((x) => x.startsWith(prefix))) {
        if (!known.has(decodeURIComponent(u.slice(prefix.length)))) problems.push(`${u}: no matching slug`);
      }
    }
    expect(problems).toEqual([]);
  });
});
