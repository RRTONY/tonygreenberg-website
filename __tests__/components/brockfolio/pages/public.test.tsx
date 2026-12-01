import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PublicView } from "@/components/brockfolio/pages/public";
import { publicAllocation, publicCopy, publicMapMarkers, publicStatsRow } from "@/lib/content/brockfolio/pages/public";

describe("PublicView", () => {
  it("renders the hero, stats, map, allocation, quote, focus areas and contact from the server data", () => {
    render(<PublicView />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Where money.*learns.*something/);
    expect(screen.getByText(publicCopy.heroTagline)).toBeInTheDocument();
    for (const s of publicStatsRow) expect(screen.getByText(s.label)).toBeInTheDocument();
    expect(screen.getAllByText(publicMapMarkers[0].country).length).toBeGreaterThan(0);
    for (const a of publicAllocation) expect(screen.getByText(a.name)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(publicCopy.quote.slice(0, 30)))).toBeInTheDocument();
    expect(screen.getByText("Governance")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Get in touch/ })).toBeInTheDocument();
    expect(screen.getByText(publicCopy.footerBrand)).toBeInTheDocument();
  });
});
