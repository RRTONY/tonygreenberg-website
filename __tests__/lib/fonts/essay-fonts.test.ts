import { describe, expect, it, vi } from "vitest";

type Opts = { variable: string; preload?: boolean; display?: string; src: { style: string }[] };
// The four essay faces are self-hosted with next/font/local, called in this order:
// Libre Baskerville, Cormorant Garamond, IM Fell English, Fraunces.
const calls = vi.hoisted(() => [] as Opts[]);
vi.mock("next/font/local", () => ({
  __esModule: true,
  default: (opts: Opts) => {
    calls.push(opts);
    return { className: "x", variable: opts.variable };
  },
}));

import { essayFontVariables } from "@/lib/fonts/essay-fonts";

describe("essayFontVariables", () => {
  it("lists the four essay font variables in order", () => {
    expect(essayFontVariables).toBe("--font-libre-baskerville --font-cormorant-face --font-im-fell --font-fraunces-face");
  });

  it("only the body and hero faces are preloaded", () => {
    const [libre, cormorant, fell, fraunces] = calls;
    expect(libre).not.toHaveProperty("preload");
    expect(fraunces).not.toHaveProperty("preload");
    expect(cormorant).toMatchObject({ preload: false });
    expect(cormorant.src.map((s) => s.style)).toEqual(["italic"]);
    expect(fell).toMatchObject({ preload: false, display: "swap" });
  });
});
