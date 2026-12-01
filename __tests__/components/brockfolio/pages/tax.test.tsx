import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { complexityClass, docStatusClass, TaxPage, timingClass } from "@/components/brockfolio/pages/tax";
import { agiReductionTechniques, documentPollingData, getOverdueDocuments, taxStrategies } from "@/lib/content/brockfolio/tax-management";

describe("TaxPage", () => {
  it("renders the summary, filters strategies by category and shows every tab", async () => {
    render(<TaxPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("AGI Optimization");
    expect(screen.getByText(String(taxStrategies.length))).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 }).length).toBe(taxStrategies.length);

    const user = userEvent.setup();
    const charitable = taxStrategies.filter((s) => s.category === "Charitable").length;
    await user.click(screen.getByRole("button", { name: "Charitable" }));
    expect(screen.getAllByRole("heading", { level: 3 }).length).toBe(charitable);
    await user.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getAllByRole("heading", { level: 3 }).length).toBe(taxStrategies.length);

    await user.click(screen.getByRole("tab", { name: /AGI Reduction/ }));
    expect(screen.getByText(agiReductionTechniques[0].name)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Document Polling/ }));
    expect(screen.getByText(documentPollingData[0].investmentName, { selector: "h3" })).toBeInTheDocument();
    if (getOverdueDocuments().length) expect(screen.getByText("Overdue Documents Requiring Escalation")).toBeInTheDocument();
  });

  it("maps complexity, timing and document status to the app's colors", () => {
    expect(complexityClass("Low")).toContain("emerald");
    expect(complexityClass("Medium")).toContain("amber");
    expect(complexityClass("High")).toContain("rose");
    expect(timingClass("Year-End")).toContain("amber");
    expect(timingClass("Ongoing")).toContain("emerald");
    expect(timingClass("Anytime")).toContain("5670A3");
    for (const s of ["Received", "Overdue", "Requested", "N/A", "Pending"] as const) expect(docStatusClass(s)).toBeTruthy();
  });
});
