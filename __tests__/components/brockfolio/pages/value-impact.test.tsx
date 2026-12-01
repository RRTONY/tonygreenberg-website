import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  AttributionBadge,
  ChangeIndicator,
  formatCurrency,
  formatPercent,
  StatusBadge,
  ValueImpactPage,
} from "@/components/brockfolio/pages/value-impact";
import { contractTerminations, savingsRecords, valueImpactHero } from "@/lib/content/brockfolio/pages/value-impact";

vi.mock("@/components/brockfolio/pages/value-impact-client", () => ({
  WinRateChart: () => <div data-testid="chart" />,
  CumulativeSavingsChart: () => <div data-testid="chart" />,
  SavingsByCategoryChart: () => <div data-testid="chart" />,
  PortfolioValueChart: () => <div data-testid="chart" />,
  SpendChart: () => <div data-testid="chart" />,
  AllocationChart: () => <div data-testid="chart" />,
}));

describe("ValueImpactPage", () => {
  it("renders the hero, records and every tab", async () => {
    render(<ValueImpactPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Value Impact Dashboard" })).toBeInTheDocument();
    expect(screen.getByText(valueImpactHero.portfolioValue)).toBeInTheDocument();
    expect(screen.getByText(savingsRecords[0].description)).toBeInTheDocument();
    const user = userEvent.setup();
    await user.click(screen.getByRole("tab", { name: "Baseline Proof Points" }));
    expect(screen.getByRole("heading", { name: "Baseline Proof Points" })).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "Contract Terminations" }));
    expect(screen.getByText(contractTerminations[0].vendorName)).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "2-Year Trends" }));
    expect(screen.getByText("24-Month Portfolio Value")).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: "Pricing Model" }));
    expect(screen.getByRole("tab", { name: "Pricing Model" })).toHaveAttribute("data-state", "active");
  });

  it("formats and badges like the app", () => {
    expect(formatCurrency(2_500_000)).toBe("$2.5M");
    expect(formatCurrency(-45_000)).toBe("$-45K");
    expect(formatCurrency(500)).toBe("$500");
    expect(formatPercent(3.456)).toBe("+3.46%");
    expect(formatPercent(-1)).toBe("-1.00%");
    const { container } = render(
      <>
        <ChangeIndicator value={-5000} percent={-2} />
        <StatusBadge status="Unknown" />
        <AttributionBadge attribution="Unknown" />
      </>,
    );
    expect(container.textContent).toContain("$5K (-2.00%)");
    expect(screen.getAllByText("Unknown")).toHaveLength(2);
  });
});
