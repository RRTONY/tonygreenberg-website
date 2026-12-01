import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

// Own mock, so the test sees each face's real options (files, variable name).
const calls = vi.hoisted(() => [] as { src: { path: string; weight: string }[]; variable: string; display: string }[]);
vi.mock("next/font/local", () => ({
  __esModule: true,
  default: (opts: (typeof calls)[number]) => {
    calls.push(opts);
    return { className: "x", variable: opts.variable };
  },
}));

import { brockfolioFontVariables } from "@/lib/fonts/brockfolio-fonts";

describe("brockfolio fonts", () => {
  it("keeps the four CSS variables the Brockfolio styles use", () => {
    expect(brockfolioFontVariables).toBe("--font-bf-inter --font-bf-display --font-bf-serif --font-bf-mono");
  });

  it("loads self-hosted files that exist, with swap", () => {
    expect(calls).toHaveLength(4);
    for (const c of calls) {
      expect(c.display).toBe("swap");
      for (const s of c.src) expect(existsSync(path.resolve("src/lib/fonts", s.path))).toBe(true);
    }
  });
});
