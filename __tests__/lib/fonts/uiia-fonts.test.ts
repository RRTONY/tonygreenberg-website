import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";

type LocalFontOpts = { variable: string; src: { path: string }[] };
const { calls } = vi.hoisted(() => ({ calls: [] as LocalFontOpts[] }));

// Own mock, so the test can check each font's real CSS variable name and files.
vi.mock("next/font/local", () => ({
  __esModule: true,
  default: (opts: LocalFontOpts) => {
    calls.push(opts);
    return { className: "x", variable: opts.variable };
  },
}));

import { uiiaFontVariables } from "@/lib/fonts/uiia-fonts";

describe("uiiaFontVariables", () => {
  it("joins the UIIA faces' CSS variables (read by uiia.css)", () => {
    expect(uiiaFontVariables).toBe("--font-uiia-grotesk --font-uiia-plex --font-uiia-mono");
  });

  it("points every face at a self-hosted file that exists in the repo", () => {
    const paths = calls.flatMap((c) => c.src.map((s) => s.path));
    expect(paths).toHaveLength(5);
    for (const p of paths) {
      expect(existsSync(join(process.cwd(), "src/lib/fonts", p))).toBe(true);
    }
  });
});
