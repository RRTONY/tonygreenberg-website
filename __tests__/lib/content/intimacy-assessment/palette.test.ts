import { describe, expect, it } from "vitest";
import { SIGNAL, signal } from "@/lib/content/intimacy-assessment/palette";
import { PART_COLORS } from "@/lib/content/intimacy-assessment/assessment-data";

describe("UIIA palette", () => {
  it("has full literal classes for every part color", () => {
    for (const hex of Object.values(PART_COLORS)) {
      const c = signal(hex);
      expect(c.text).toBe(`text-[${hex}]`);
      expect(c.selected).toBe(`border-[${hex}] bg-[${hex}10]`);
      expect(c.button).toContain(`bg-[${hex}]`);
    }
    expect(Object.keys(SIGNAL)).toHaveLength(5);
  });

  it("falls back to cyan for an unknown color", () => {
    expect(signal("#123456")).toBe(SIGNAL["#00F0FF"]);
  });
});
