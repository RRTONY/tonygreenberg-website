import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { PortfolioCompanies } from "@/components/brockfolio/pages/portfolio-client";

const base = {
  sector: "Tech",
  investmentDate: "Jan 2020",
  investmentAmount: "$1M",
  currentValue: "$2M",
  complianceScore: 80,
  lastReport: "Jan 1",
};
const companies = [
  { ...base, id: "1", name: "Alpha Co", returnMultiple: 2, status: "active" as const },
  { ...base, id: "2", name: "Beta Co", returnMultiple: 0.5, status: "watch" as const },
  { ...base, id: "3", name: "Gamma Co", returnMultiple: 1, status: "exit-ready" as const },
];

describe("PortfolioCompanies", () => {
  it("filters by name and switches between grid and list", () => {
    render(<PortfolioCompanies companies={companies} />);
    expect(screen.getByText("Active")).toBeInTheDocument();
    expect(screen.getByText("Watch")).toBeInTheDocument();
    expect(screen.getByText("Exit Ready")).toBeInTheDocument();
    expect(screen.getByText("0.50x")).toHaveClass("text-red-600");
    fireEvent.change(screen.getByLabelText("Search companies"), { target: { value: "beta" } });
    expect(screen.queryByText("Alpha Co")).toBeNull();
    expect(screen.getByText("Beta Co")).toBeInTheDocument();
    const grid = screen.getByTestId("company-grid");
    expect(grid.className).toContain("md:grid-cols-2");
    fireEvent.click(screen.getByLabelText("List view"));
    expect(grid.className).not.toContain("md:grid-cols-2");
    fireEvent.click(screen.getByLabelText("Grid view"));
    expect(grid.className).toContain("md:grid-cols-2");
  });
});
