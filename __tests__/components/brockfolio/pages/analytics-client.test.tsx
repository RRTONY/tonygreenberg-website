import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { cloneElement, type ReactElement } from "react";
import {
  allocationTip,
  ComplianceTrendChart,
  complianceTip,
  DocumentStatusChart,
  percentTick,
  percentTip,
  ReportSubmissionsChart,
  SectorPieChart,
} from "@/components/brockfolio/pages/analytics-client";

vi.mock("recharts", async (orig) => ({
  ...(await orig<typeof import("recharts")>()),
  ResponsiveContainer: ({ children }: { children: ReactElement<{ width?: number; height?: number }> }) =>
    cloneElement(children, { width: 400, height: 250 }),
}));

describe("analytics charts", () => {
  it("draw from their rows", () => {
    const { container } = render(
      <>
        <ComplianceTrendChart data={[{ month: "A", rate: 60 }, { month: "B", rate: 70 }]} />
        <SectorPieChart data={[{ name: "Tech", value: 60, color: "#000" }, { name: "Other", value: 40, color: "#111" }]} />
        <ReportSubmissionsChart data={[{ month: "A", onTime: 1, late: 2, missing: 3 }]} />
        <DocumentStatusChart data={[{ type: "X", current: 50, outdated: 30, missing: 20 }]} />
      </>,
    );
    expect(container.querySelectorAll(".recharts-surface").length).toBeGreaterThanOrEqual(4);
    expect(container.textContent).toContain("Tech");
  });

  it("format ticks and tooltips", () => {
    expect(percentTick(50)).toBe("50%");
    expect(complianceTip(70)).toEqual(["70%", "Compliance Rate"]);
    expect(allocationTip(20)).toEqual(["20%", "Allocation"]);
    expect(percentTip(5)).toEqual(["5%"]);
  });
});
