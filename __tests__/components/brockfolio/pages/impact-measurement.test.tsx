import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ImpactMeasurementPage } from "@/components/brockfolio/pages/impact-measurement";
import { impactFrameworks } from "@/lib/content/brockfolio/impact-frameworks";

describe("ImpactMeasurementPage", () => {
  it("renders the frameworks and opens and closes a card", () => {
    render(<ImpactMeasurementPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Impact Measurement" })).toBeInTheDocument();
    expect(screen.getByText("Framework Comparison")).toBeInTheDocument();
    const toggles = screen.getAllByRole("button", { expanded: false });
    expect(toggles.length).toBe(impactFrameworks.length);
    for (const t of toggles) {
      fireEvent.click(t);
      expect(t).toHaveAttribute("aria-expanded", "true");
    }
    fireEvent.click(toggles.at(-1)!);
    expect(toggles.at(-1)).toHaveAttribute("aria-expanded", "false");
  });
});
