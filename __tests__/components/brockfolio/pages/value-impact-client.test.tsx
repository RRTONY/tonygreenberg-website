import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { cloneElement, type ReactElement } from "react";
import {
  allocationTooltip,
  AllocationChart,
  CumulativeSavingsChart,
  kTick,
  kTooltip,
  mTick,
  percentTick,
  PortfolioValueChart,
  portfolioTooltip,
  SavingsByCategoryChart,
  SpendChart,
  spendTooltip,
  WinRateChart,
  winRateTooltip,
} from "@/components/brockfolio/pages/value-impact-client";

vi.mock("recharts", async (orig) => ({
  ...(await orig<typeof import("recharts")>()),
  ResponsiveContainer: ({ children }: { children: ReactElement<{ width?: number; height?: number }> }) =>
    cloneElement(children, { width: 600, height: 300 }),
}));

const rows = [1, 2, 3].map((i) => ({
  name: `M${i}`,
  portfolioValue: 100 + i,
  cumulativeSavings: 10 * i,
  savingsRealized: i,
  ramprateAllocation: i / 2,
  baselineSpend: 50,
  actualSpend: 40,
}));

describe("value impact charts", () => {
  it("draws every chart", () => {
    const { container } = render(
      <>
        <WinRateChart data={[{ month: "a", winRate: 70, wins: 1, losses: 1 }, { month: "b", winRate: 80, wins: 2, losses: 1 }]} />
        <CumulativeSavingsChart data={rows} />
        <SavingsByCategoryChart data={[{ category: "A", amount: 5 }]} />
        <PortfolioValueChart data={rows} />
        <SpendChart data={rows} />
        <AllocationChart data={rows} feeLabel="Fee" />
      </>,
    );
    expect(container.querySelectorAll(".recharts-surface").length).toBeGreaterThanOrEqual(6);
  });

  it("formats ticks and tooltips", () => {
    expect(percentTick(80)).toBe("80%");
    expect(kTick(5)).toBe("$5K");
    expect(mTick(5)).toBe("$5M");
    expect(winRateTooltip(80, "winRate")).toEqual(["80%", "Win Rate"]);
    expect(winRateTooltip(2, "wins")).toEqual(["2", "Wins"]);
    expect(winRateTooltip(1, "losses")).toEqual(["1", "Losses"]);
    expect(kTooltip("Savings")(12.4)).toEqual(["$12K", "Savings"]);
    expect(portfolioTooltip(101.26)).toEqual(["$101.3M", "Portfolio Value"]);
    expect(spendTooltip(5, "baselineSpend")).toEqual(["$5K", "Baseline"]);
    expect(spendTooltip(5, "actualSpend")).toEqual(["$5K", "Actual"]);
    expect(allocationTooltip("Fee")(5, "savingsRealized")).toEqual(["$5K", "Savings Realized"]);
    expect(allocationTooltip("Fee")(5, "ramprateAllocation")).toEqual(["$5K", "Fee"]);
  });
});
