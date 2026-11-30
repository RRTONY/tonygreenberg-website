import { describe, expect, it } from "vitest";
import { uiiaImages } from "@/lib/content/intimacy-assessment/images";

describe("UIIA images", () => {
  it("has the four picture slots and no Manus URL", () => {
    expect(Object.keys(uiiaImages)).toEqual(["hero", "personas", "assessment", "results"]);
    expect(JSON.stringify(uiiaImages)).not.toMatch(/manuscdn|manus-storage|\/api\/img\//);
  });
});
