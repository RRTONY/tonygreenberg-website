import { describe, expect, it, vi } from "vitest";

// Own mock, so the test can check each font's real options (variable name,
// preload) rather than the shared fake's generic values. The faces are
// self-hosted with next/font/local (see src/lib/fonts/files), in call order.
const calls = vi.hoisted(() => [] as { variable: string; preload?: boolean }[]);
vi.mock("next/font/local", () => ({
  __esModule: true,
  default: (opts: { variable: string; preload?: boolean }) => {
    calls.push(opts);
    return { className: "x", variable: opts.variable };
  },
}));

import { pageFontVariables } from "@/lib/fonts/page-fonts";

describe("pageFontVariables", () => {
  it("joins the three page fonts' CSS variable classes", () => {
    expect(pageFontVariables).toBe("--font-fraunces-face --font-space-grotesk --font-cormorant-face");
  });

  it("none of the page fonts are preloaded on every page", () => {
    expect(calls.map((c) => c.preload)).toEqual([false, false, false]);
  });
});
