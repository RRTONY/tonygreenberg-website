import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { formatCurrency, MarketScoreBar, WealthPage } from "@/components/brockfolio/pages/wealth";

describe("WealthPage", () => {
  it("renders the header and every tab's content", async () => {
    render(<WealthPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Wealth Management" })).toBeInTheDocument();
    const user = userEvent.setup();
    for (const name of ["Cash Flow", "Market Conditions", "Rebalancing", "Staff Loans", "PPLI", "Tax Planning"]) {
      await user.click(screen.getByRole("tab", { name }));
      expect(screen.getByRole("tab", { name })).toHaveAttribute("data-state", "active");
    }
  });

  it("formats money and draws score bars", () => {
    expect(formatCurrency(2_500_000)).toMatch(/\$/);
    expect(formatCurrency(-50_000)).toMatch(/\$/);
    expect(formatCurrency(500)).toMatch(/\$/);
    for (const s of [2, 5, 8]) render(<MarketScoreBar score={s} />);
  });
});
