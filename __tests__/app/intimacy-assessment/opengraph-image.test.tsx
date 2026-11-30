// @vitest-environment node
import { describe, expect, it } from "vitest";
import OgImage, { alt, size, contentType } from "@/app/intimacy-assessment/opengraph-image";

describe("/intimacy-assessment share image", () => {
  it("draws a 1200x630 PNG with the app's headline as alt text", async () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe("image/png");
    expect(alt).toContain("Map the invisible architecture of your intimacy");
    const bytes = new Uint8Array(await OgImage().arrayBuffer());
    expect([...bytes.slice(0, 4)]).toEqual([0x89, 0x50, 0x4e, 0x47]);
  });
});
