import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { cloneElement, type ReactElement } from "react";
import {
  BalanceTrendChart,
  dafMoney,
  GrantPieChart,
  moneyFormatter,
  MonthlyActivityChart,
  monthTick,
  monthYearTick,
} from "@/components/brockfolio/pages/daf-client";

// jsdom has no layout, so give the charts a fixed size to make them draw.
vi.mock("recharts", async (orig) => ({
  ...(await orig<typeof import("recharts")>()),
  ResponsiveContainer: ({ children }: { children: ReactElement<{ width?: number; height?: number }> }) =>
    cloneElement(children, { width: 400, height: 300 }),
}));

const months = [
  { month: "2025-07", totalBalance: 15_200_000, contributions: 500_000, grants: 300_000 },
  { month: "2025-08", totalBalance: 15_580_000, contributions: 0, grants: 200_000 },
];

describe("DAF charts", () => {
  it("formats money, months and tooltips like the app", () => {
    expect(dafMoney(2_500_000_000)).toBe("$2.50B");
    expect(dafMoney(15_200_000)).toBe("$15.2M");
    expect(dafMoney(500_000)).toBe("$500K");
    expect(dafMoney(500)).toBe("$500");
    expect(monthYearTick("2025-07")).toBe("Jul '25");
    expect(monthTick("2025-12")).toBe("Dec");
    expect(moneyFormatter(1_000_000)).toBe("$1.0M");
  });

  it("draws the pie, area and bar charts", () => {
    const { container } = render(
      <>
        <GrantPieChart data={[{ name: "Education", value: 100, color: "#3B82F6" }, { name: "Arts", value: 50, color: "#A855F7" }]} />
        <BalanceTrendChart data={months} />
        <MonthlyActivityChart data={months} />
      </>,
    );
    expect(container.querySelector(".recharts-pie")).not.toBeNull();
    expect(container.querySelector(".recharts-area")).not.toBeNull();
    expect(container.querySelectorAll(".recharts-bar").length).toBe(2);
  });
});
