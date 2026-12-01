import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { toast } from "sonner";
import { RiskPage, riskColor, riskLabel } from "@/components/brockfolio/pages/risk";
import { riskCategories, riskLockedSections, riskOverall, riskSummary } from "@/lib/content/brockfolio/pages/risk";

vi.mock("sonner", () => ({ toast: { info: vi.fn() } }));

describe("RiskPage", () => {
  it("renders the score, gauges, locked sections and summary", () => {
    render(<RiskPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Risk Assessment" })).toBeInTheDocument();
    expect(screen.getByText(riskOverall.summary)).toBeInTheDocument();
    for (const c of riskCategories) expect(screen.getByText(c.label)).toBeInTheDocument();
    for (const s of riskLockedSections) expect(screen.getByText(s.title)).toBeInTheDocument();
    for (const s of riskSummary) expect(screen.getByText(s.value)).toBeInTheDocument();
    expect(screen.getByText("Reputational").closest("a")).toHaveAttribute("href", "/brockfolio/reputation");
  });

  it("shows the app's notices on the teaser buttons", () => {
    render(<RiskPage />);
    fireEvent.click(screen.getByRole("button", { name: /Full Report/ }));
    expect(toast.info).toHaveBeenCalledWith("Full report available after engagement");
    fireEvent.click(screen.getAllByRole("button", { name: /Unlock/ })[0]);
    expect(toast.info).toHaveBeenCalledWith("Full access available after engagement");
  });

  it("bands scores like the app", () => {
    expect([riskColor(2), riskLabel(2)]).toEqual(["text-emerald-500", "Low"]);
    expect([riskColor(5), riskLabel(5)]).toEqual(["text-amber-500", "Moderate"]);
    expect([riskColor(8), riskLabel(8)]).toEqual(["text-rose-500", "High"]);
  });
});
