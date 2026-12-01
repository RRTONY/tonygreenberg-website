import { describe, expect, it } from "vitest";
import { formatShortCurrency, formatSignedCurrency } from "@/components/brockfolio/pages/reputation-economics-format";

describe("reputation economics money format", () => {
  it("signs and scales", () => {
    expect(formatSignedCurrency(1_250_000_000)).toBe("+$1.25B");
    expect(formatSignedCurrency(-4_500_000)).toBe("-$4.5M");
    expect(formatSignedCurrency(45_000)).toBe("+$45K");
    expect(formatSignedCurrency(-12)).toBe("-$12");
  });
  it("shortens without sign", () => {
    expect(formatShortCurrency(-1_250_000_000)).toBe("$1.3B");
    expect(formatShortCurrency(45_000_000)).toBe("$45M");
    expect(formatShortCurrency(300_000)).toBe("$300K");
    expect(formatShortCurrency(9)).toBe("$9");
  });
});
