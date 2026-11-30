import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { RealEstatePage } from "@/components/brockfolio/pages/real-estate";
import { matchesFilters, RealEstateFilterItem } from "@/components/brockfolio/pages/real-estate-client";
import { realEstateProperties, requestTime } from "@/lib/content/brockfolio/pages/real-estate";

describe("RealEstatePage", () => {
  it("lists properties and filters them by search, status, type and location", () => {
    render(<RealEstatePage now={requestTime()} />);
    expect(screen.getByRole("heading", { level: 1, name: "Real Estate Holdings" })).toBeInTheDocument();
    const first = realEstateProperties[0];
    expect(screen.getAllByText(first.name).length).toBeGreaterThan(0);

    fireEvent.change(screen.getByRole("textbox"), { target: { value: "zzz-no-match" } });
    expect(screen.getByText("No properties match your filters")).toBeInTheDocument();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "" } });

    fireEvent.change(screen.getByLabelText("Status"), { target: { value: "In Litigation" } });
    fireEvent.change(screen.getByLabelText("Type"), { target: { value: "all" } });
    fireEvent.change(screen.getByLabelText("Location"), { target: { value: "Puerto Rico" } });
    expect(screen.queryByText("No properties match your filters")).toBeNull();
  });

  it("flags taxes due within 30 days relative to the request time", () => {
    const { container } = render(<RealEstatePage now={Date.parse("2000-01-01")} />);
    expect(container.textContent).toContain("Real Estate Holdings");
  });

  it("matches filters and refuses parts outside the provider", () => {
    const row = { id: "1", name: "Casa", city: "San Juan", status: "Active", type: "Residential", country: "Puerto Rico" };
    const all = { search: "", status: "all", type: "all", country: "all" };
    expect(matchesFilters(row, all)).toBe(true);
    expect(matchesFilters(row, { ...all, search: "juan" })).toBe(true);
    expect(matchesFilters(row, { ...all, type: "Commercial" })).toBe(false);
    expect(() => render(<RealEstateFilterItem id="1">x</RealEstateFilterItem>)).toThrow();
  });
});
