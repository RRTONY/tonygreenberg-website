import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { formatImpactCurrency, ImpactPage } from "@/components/brockfolio/pages/impact";

vi.mock("@/components/brockfolio/pages/impact-spider-chart", () => ({ ImpactSpiderChart: () => <div data-testid="spider" /> }));
vi.mock("@/components/brockfolio/pages/portfolio-table", () => ({ PortfolioTable: () => <div data-testid="table" /> }));

describe("ImpactPage", () => {
  it("renders the header, chart and table", () => {
    render(<ImpactPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Impact Intelligence" })).toBeInTheDocument();
    expect(screen.getAllByTestId("spider").length).toBeGreaterThan(0);
    expect(screen.getByTestId("table")).toBeInTheDocument();
  });

  it("formats currency like the app", () => {
    expect(formatImpactCurrency(2_500_000)).toBe("$2.5M");
    expect(formatImpactCurrency(250_000)).toBe("$250K");
  });
});
