import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { AnalyticsPage } from "@/components/brockfolio/pages/analytics";

vi.mock("@/components/brockfolio/pages/analytics-client", () => ({
  ComplianceTrendChart: () => <div data-testid="c1" />,
  SectorPieChart: () => <div data-testid="c2" />,
  ReportSubmissionsChart: () => <div data-testid="c3" />,
  DocumentStatusChart: () => <div data-testid="c4" />,
}));

describe("AnalyticsPage", () => {
  it("renders the header and the four chart cards", () => {
    render(<AnalyticsPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Portfolio Analytics" })).toBeInTheDocument();
    for (const t of ["Compliance Rate Trend", "Portfolio by Sector", "Report Submissions", "Document Status by Type"])
      expect(screen.getByText(t)).toBeInTheDocument();
    for (const id of ["c1", "c2", "c3", "c4"]) expect(screen.getByTestId(id)).toBeInTheDocument();
  });
});
