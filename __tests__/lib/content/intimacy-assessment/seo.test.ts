import { describe, expect, it } from "vitest";
import { UIIA_HOME_TITLE, UIIA_SEO, uiiaMetadata, uiiaTitle } from "@/lib/content/intimacy-assessment/seo";

describe("UIIA SEO", () => {
  it("uses the app's own title on the home page and '<H1> | UIIA' elsewhere", () => {
    expect(uiiaTitle("Home")).toBe(UIIA_HOME_TITLE);
    expect(uiiaTitle("See what your results look like")).toBe("See what your results look like | UIIA");
  });

  it("builds metadata with canonical, Open Graph and Twitter", () => {
    const meta = uiiaMetadata(UIIA_SEO.home);
    expect(meta.title).toEqual({ absolute: UIIA_HOME_TITLE });
    expect(meta.description).toBe(UIIA_SEO.home.description);
    expect(meta.alternates?.canonical).toBe("/intimacy-assessment");
    expect(meta.openGraph).toMatchObject({ title: "Unified Intimacy Intelligence Assessment", url: "/intimacy-assessment" });
    expect(meta.twitter).toMatchObject({ title: "Unified Intimacy Intelligence Assessment", images: ["/intimacy-assessment/opengraph-image"] });
    expect(meta.openGraph?.images).toEqual([expect.objectContaining({ url: "/intimacy-assessment/opengraph-image", width: 1200 })]);
    expect(meta.robots).toBeUndefined();
  });

  it("marks the results page noindex", () => {
    const meta = uiiaMetadata(UIIA_SEO.results);
    expect(meta.robots).toEqual({ index: false, follow: true });
    expect(meta.openGraph).toMatchObject({ title: "Your Unified Intimacy Profile | UIIA" });
  });

  it("keeps every description within search-snippet length", () => {
    for (const seo of Object.values(UIIA_SEO)) expect(seo.description.length).toBeLessThanOrEqual(160);
  });
});
