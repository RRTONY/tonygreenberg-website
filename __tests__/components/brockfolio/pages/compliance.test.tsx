import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CompliancePage, complianceVariant } from "@/components/brockfolio/pages/compliance";
import { rateCircleClass } from "@/components/brockfolio/pages/compliance-table";
import { MetricCard } from "@/components/brockfolio/pages/metric-card";
import { complianceCompanies } from "@/lib/content/brockfolio/pages/compliance";

describe("CompliancePage", () => {
  it("renders the metrics, the company table and the document collection", () => {
    render(<CompliancePage />);
    expect(screen.getByRole("heading", { level: 1, name: "Compliance Overview" })).toBeInTheDocument();
    expect(screen.getByText("Overall Compliance")).toBeInTheDocument();
    expect(screen.getAllByText(complianceCompanies[0].name).length).toBeGreaterThan(0);
  });

  it("picks the right variants and colors", () => {
    expect(complianceVariant(90)).toBe("success");
    expect(complianceVariant(70)).toBe("warning");
    expect(complianceVariant(40)).toBe("critical");
    for (const v of [95, 75, 50]) expect(rateCircleClass(v)).toBeTruthy();
  });

  it("renders a metric card in every variant, with and without change", () => {
    for (const variant of ["default", "success", "warning", "critical"] as const) {
      render(<MetricCard label={`L-${variant}`} value="1" variant={variant} change={variant === "critical" ? -3 : 3} changeLabel="x" />);
      expect(screen.getByText(`L-${variant}`)).toBeInTheDocument();
    }
    render(<MetricCard label="plain" value="2" change={0} icon={<span>i</span>} />);
    expect(screen.getByText("plain")).toBeInTheDocument();
  });
});
