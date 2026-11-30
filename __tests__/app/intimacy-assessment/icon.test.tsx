// @vitest-environment node
import { describe, expect, it } from "vitest";
import Icon, { size, contentType } from "@/app/intimacy-assessment/icon";

describe("/intimacy-assessment favicon", () => {
  it("draws a 32x32 PNG", async () => {
    expect(size).toEqual({ width: 32, height: 32 });
    expect(contentType).toBe("image/png");
    const res = Icon();
    const bytes = new Uint8Array(await res.arrayBuffer());
    expect([...bytes.slice(0, 4)]).toEqual([0x89, 0x50, 0x4e, 0x47]);
  });
});
