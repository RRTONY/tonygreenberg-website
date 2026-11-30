import { describe, expect, it } from "vitest";
import { ia, UIIA_BASE, uiiaNavLinks, uiiaRoutes, uiiaUnlistedRoutes } from "@/lib/content/intimacy-assessment/nav";

describe("UIIA nav", () => {
  it("prefixes app paths with /intimacy-assessment", () => {
    expect(ia("/")).toBe(UIIA_BASE);
    expect(ia("")).toBe("/intimacy-assessment");
    expect(ia("/about")).toBe("/intimacy-assessment/about");
    expect(ia("personas/sarah")).toBe("/intimacy-assessment/personas/sarah");
  });

  it("has the app's four menu links, each a known route", () => {
    expect(uiiaNavLinks.map((l) => l.label)).toEqual(["Home", "Take Assessment", "Example Profiles", "The Science"]);
    for (const link of uiiaNavLinks) expect(uiiaRoutes).toContain(link.href);
  });

  it("keeps /results out of the sitemap", () => {
    expect(uiiaUnlistedRoutes).toEqual(["/results"]);
    expect(uiiaRoutes).toContain("/results");
  });
});
