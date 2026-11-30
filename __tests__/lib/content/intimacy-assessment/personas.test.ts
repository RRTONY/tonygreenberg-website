import { describe, expect, it } from "vitest";
import { getPersona, personaInitials, personas } from "@/lib/content/intimacy-assessment/personas";
import { SIGNAL } from "@/lib/content/intimacy-assessment/palette";

describe("UIIA personas", () => {
  it("has the app's three fictional personas with unique ids and complete data", () => {
    expect(personas.map((p) => p.id)).toEqual(["sarah", "marcus", "jordan"]);
    for (const p of personas) {
      expect(SIGNAL[p.color]).toBeDefined();
      expect(p.tagline.length).toBeGreaterThan(10);
      expect(p.growthEdges).toHaveLength(3);
      for (const score of Object.values(p.scores)) expect(score).toBeGreaterThanOrEqual(0);
    }
  });

  it("finds a persona by id and makes initials", () => {
    expect(getPersona("marcus")?.name).toBe("Marcus Taylor");
    expect(getPersona("nobody")).toBeUndefined();
    expect(personaInitials("Jordan Rivera")).toBe("JR");
  });
});
