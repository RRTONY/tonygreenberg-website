import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  formatOptimizationCurrency,
  formatTargetValue,
  OptimizationPage,
  statusStyle,
} from "@/components/brockfolio/pages/optimization";
import { optimizationCategories, valueShiftTargets } from "@/lib/content/brockfolio/optimization-data";

vi.mock("@/components/brockfolio/pages/optimization-client", () => ({ OptimizationTrendChart: () => <div data-testid="chart" /> }));

describe("OptimizationPage", () => {
  it("renders the meter, categories, trend and value-shift tabs", async () => {
    render(<OptimizationPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Optimization Dashboard" })).toBeInTheDocument();
    expect(screen.getByText("Projected Savings")).toBeInTheDocument();
    expect(screen.getByText(optimizationCategories[0].name)).toBeInTheDocument();
    const user = userEvent.setup();
    await user.click(screen.getByRole("tab", { name: "Daily Trends" }));
    expect(screen.getByTestId("chart")).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "Value Shift Targets" }));
    expect(screen.getByText(valueShiftTargets[0].category)).toBeInTheDocument();
  });

  it("formats money, targets and statuses like the app", () => {
    expect(formatOptimizationCurrency(2_500_000)).toBe("$2.5M");
    expect(formatOptimizationCurrency(25_000)).toBe("$25K");
    expect(formatOptimizationCurrency(250)).toBe("$250");
    expect(formatTargetValue("Expense Ratio", 12)).toBe("12%");
    expect(formatTargetValue("Annual Savings", 2_000_000)).toBe("$2.0M");
    for (const st of ["completed", "in-progress", "blocked", "not-started", "other"]) expect(statusStyle(st).pill).toBeTruthy();
  });
});
