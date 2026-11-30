import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PortfolioPage } from "@/components/brockfolio/pages/portfolio";
import { portfolioCompanies, portfolioTotals } from "@/lib/content/brockfolio/pages/portfolio";

describe("PortfolioPage", () => {
  it("renders the totals and every company", () => {
    render(<PortfolioPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Portfolio Companies" })).toBeInTheDocument();
    expect(screen.getByText(`$${portfolioTotals.invested.toFixed(1)}M`)).toBeInTheDocument();
    expect(screen.getByText(`${(portfolioTotals.value / portfolioTotals.invested).toFixed(2)}x`)).toBeInTheDocument();
    for (const c of portfolioCompanies) expect(screen.getByText(c.name)).toBeInTheDocument();
  });
});
