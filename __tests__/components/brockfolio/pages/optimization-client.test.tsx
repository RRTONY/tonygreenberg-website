import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { cloneElement, type ReactElement } from "react";
import { optimizationDateTick, OptimizationTrendChart } from "@/components/brockfolio/pages/optimization-client";

vi.mock("recharts", async (orig) => ({
  ...(await orig<typeof import("recharts")>()),
  ResponsiveContainer: ({ children }: { children: ReactElement<{ width?: number; height?: number }> }) =>
    cloneElement(children, { width: 400, height: 300 }),
}));

describe("OptimizationTrendChart", () => {
  it("draws the score area and formats dates", () => {
    const data = [
      { date: "2025-01-02", score: 32, documentCompliance: 54, contractOptimization: 12 },
      { date: "2025-01-03", score: 33, documentCompliance: 55, contractOptimization: 13 },
    ];
    const { container } = render(<OptimizationTrendChart data={data} />);
    expect(container.querySelector(".recharts-area-curve")).not.toBeNull();
    expect(optimizationDateTick("2025-01-02")).toBe("01/02");
  });
});
