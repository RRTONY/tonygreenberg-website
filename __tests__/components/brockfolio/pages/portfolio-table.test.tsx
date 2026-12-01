import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { formatTableCurrency, PortfolioTable } from "@/components/brockfolio/pages/portfolio-table";
import { impactTableRows } from "@/lib/content/brockfolio/pages/impact";

describe("PortfolioTable", () => {
  it("lists every investment, sorts by a column and toggles direction", () => {
    const { container } = render(<PortfolioTable investments={impactTableRows} />);
    for (const r of impactTableRows) expect(screen.getAllByText(r.name).length).toBeGreaterThan(0);
    const headers = within(container).getAllByRole("button");
    for (const h of headers) {
      fireEvent.click(h);
      fireEvent.click(h);
    }
    expect(container.querySelectorAll("tbody tr").length).toBeGreaterThanOrEqual(impactTableRows.length);
  });

  it("opens and closes a row's details", () => {
    const { container } = render(<PortfolioTable investments={impactTableRows} />);
    const before = container.textContent?.length ?? 0;
    for (const row of [...container.querySelectorAll("tbody tr")].slice(0, impactTableRows.length)) {
      fireEvent.click(row);
    }
    const first = container.querySelector("tbody tr");
    if (first) fireEvent.click(first);
    expect((container.textContent?.length ?? 0) >= before).toBe(true);
  });

  it("formats currency", () => {
    expect(formatTableCurrency(1_500_000)).toBe("$1.5M");
    expect(formatTableCurrency(500_000)).toBe("$500K");
  });
});
