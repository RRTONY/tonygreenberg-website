import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ReportsPage } from "@/components/brockfolio/pages/reports";
import { reports } from "@/lib/content/brockfolio/pages/reports";

describe("ReportsPage", () => {
  it("renders the counts, the template card and every report", () => {
    const { container } = render(<ReportsPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Report Collection" })).toBeInTheDocument();
    expect(screen.getByText("Monthly Investor Update Template")).toBeInTheDocument();
    for (const r of reports) expect(screen.getByText(r.company)).toBeInTheDocument();
    expect(container.querySelectorAll("tbody tr")).toHaveLength(reports.length);
    // Received 4, pending 1, overdue 1 (counted from the data).
    const received = reports.filter((r) => r.status === "received").length;
    expect(screen.getByText(String(received))).toBeInTheDocument();
    expect(screen.getAllByText("—").length).toBe(reports.filter((r) => !r.submittedDate).length);
  });
});
