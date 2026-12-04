import { describe, expect, it } from "vitest";
import { checkQrTarget, clampQrSize, makeQrPng, QR_DEFAULT_PX, QR_MAX_PX, QR_MIN_PX } from "@/lib/admin/qr-code";

const pngWidth = (b: Buffer) => b.readUInt32BE(16);

describe("checkQrTarget", () => {
  it("accepts https links only, and not absurdly long ones", () => {
    expect(checkQrTarget(" https://tonygreenberg.com/thanksdoing ")).toEqual({ ok: true, url: "https://tonygreenberg.com/thanksdoing" });
    expect(checkQrTarget("http://tonygreenberg.com").ok).toBe(false);
    expect(checkQrTarget("tonygreenberg.com").ok).toBe(false);
    expect(checkQrTarget("").ok).toBe(false);
    expect(checkQrTarget(`https://x.com/${"a".repeat(1100)}`).ok).toBe(false);
  });
});

describe("clampQrSize", () => {
  it("defaults and keeps the size in range", () => {
    expect(clampQrSize(undefined)).toBe(QR_DEFAULT_PX);
    expect(clampQrSize("abc")).toBe(QR_DEFAULT_PX);
    expect(clampQrSize(50)).toBe(QR_MIN_PX);
    expect(clampQrSize(99999)).toBe(QR_MAX_PX);
    expect(clampQrSize(812.4)).toBe(812);
  });
});

describe("makeQrPng", () => {
  it("draws a real PNG of the requested width", async () => {
    const png = await makeQrPng("https://tonygreenberg.com/thanksdoing", 600);
    expect(png.subarray(1, 4).toString("latin1")).toBe("PNG");
    expect(pngWidth(png)).toBe(600);
  });
});
