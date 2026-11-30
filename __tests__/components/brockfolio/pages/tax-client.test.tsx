import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { TaxCategoryFilter, TaxCategoryItem, TaxCategoryProvider } from "@/components/brockfolio/pages/tax-client";

describe("tax category filter", () => {
  it("filters items and marks the active button", () => {
    render(
      <TaxCategoryProvider>
        <TaxCategoryFilter categories={["All", "Deferral", "Unknown"]} />
        <TaxCategoryItem category="Deferral">
          <span>deferral card</span>
        </TaxCategoryItem>
        <TaxCategoryItem category="Charitable">
          <span>charity card</span>
        </TaxCategoryItem>
      </TaxCategoryProvider>,
    );
    expect(screen.getByText("charity card")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Deferral" }));
    expect(screen.getByRole("button", { name: "Deferral" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.queryByText("charity card")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Unknown" }));
    expect(screen.queryByText("deferral card")).toBeNull();
  });

  it("shows everything outside a provider", () => {
    render(
      <TaxCategoryItem category="X">
        <span>loose</span>
      </TaxCategoryItem>,
    );
    expect(screen.getByText("loose")).toBeInTheDocument();
  });
});
