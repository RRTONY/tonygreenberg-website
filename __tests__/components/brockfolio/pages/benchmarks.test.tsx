import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BenchmarksPage, formatBenchmarkCurrency, formatIndicator } from "@/components/brockfolio/pages/benchmarks";
import { formatPercent, getReturnColor } from "@/components/brockfolio/pages/benchmarks-format";
import { benchmarks } from "@/lib/content/brockfolio/benchmark-data";

describe("BenchmarksPage", () => {
  it("renders and switches timeframes", async () => {
    render(<BenchmarksPage />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    const user = userEvent.setup();
    for (const label of ["YTD", "3 Years", "5 Years", "10 Years", "1 Year"]) {
      const btn = screen.queryByRole("button", { name: label });
      if (btn) {
        await user.click(btn);
        expect(btn).toHaveAttribute("aria-pressed", "true");
      }
    }
  });

  it("formats values like the app", () => {
    expect(formatBenchmarkCurrency(2_500_000_000)).toMatch(/\$/);
    expect(formatBenchmarkCurrency(2_500_000)).toMatch(/\$/);
    expect(formatBenchmarkCurrency(2_500)).toMatch(/\$/);
    expect(formatBenchmarkCurrency(25)).toMatch(/\$/);
    for (const b of benchmarks) expect(typeof formatIndicator(b)).toBe("string");
    expect(formatPercent(5)).toBe("+5.0%");
    expect(formatPercent(-2)).toBe("-2.0%");
    for (const v of [25, 12, 5, 0, -5, -15]) expect(getReturnColor(v)).toMatch(/text-/);
  });
});
