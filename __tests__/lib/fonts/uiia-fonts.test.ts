import { describe, expect, it, vi } from "vitest";

// Own mock, so the test can check each font's real CSS variable name.
vi.mock("next/font/google", () => {
  const make = () => (opts: { variable: string }) => ({ className: "x", variable: opts.variable });
  return { Space_Grotesk: make(), IBM_Plex_Sans: make(), Space_Mono: make() };
});

import { uiiaFontVariables } from "@/lib/fonts/uiia-fonts";

describe("uiiaFontVariables", () => {
  it("joins the UIIA faces' CSS variables (read by uiia.css)", () => {
    expect(uiiaFontVariables).toBe("--font-uiia-grotesk --font-uiia-plex --font-uiia-mono");
  });
});
