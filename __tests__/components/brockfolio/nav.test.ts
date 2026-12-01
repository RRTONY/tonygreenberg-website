import { describe, expect, it } from "vitest";
import { appPath, bf, navGroupsFor, OWNER_ONLY_PATHS } from "@/components/brockfolio/nav";

describe("brockfolio nav", () => {
  it("prefixes and strips the /brockfolio base", () => {
    expect(bf("/")).toBe("/brockfolio");
    expect(bf("/wealth")).toBe("/brockfolio/wealth");
    expect(appPath("/brockfolio/wealth")).toBe("/wealth");
    expect(appPath("/brockfolio")).toBe("/");
    expect(appPath("/other")).toBe("/other");
  });

  it("hides owner-only pages from partners", () => {
    const hrefs = (role: "owner" | "partner") => navGroupsFor(role).flatMap((g) => g.items.map((i) => i.href));
    for (const p of OWNER_ONLY_PATHS) {
      expect(hrefs("owner")).toContain(p);
      expect(hrefs("partner")).not.toContain(p);
    }
    expect(hrefs("partner")).toContain("/settings");
  });
});
