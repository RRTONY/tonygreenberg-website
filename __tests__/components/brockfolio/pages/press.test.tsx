import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { PressPage } from "@/components/brockfolio/pages/press";
import { pressStats } from "@/lib/content/brockfolio/pages/press";

vi.mock("@/components/brockfolio/pages/press-client", () => ({ PressArticles: () => <div data-testid="list" /> }));

describe("PressPage", () => {
  it("renders the header, stats and the article list", () => {
    render(<PressPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Press & Media Coverage" })).toBeInTheDocument();
    expect(screen.getByText(`Comprehensive analysis of ${pressStats.total} articles with value impact scoring`)).toBeInTheDocument();
    for (const l of ["Total Articles", "Value Creating", "Value Destroying", "Neutral", "Avg Score"]) expect(screen.getByText(l)).toBeInTheDocument();
    expect(screen.getByTestId("list")).toBeInTheDocument();
  });
});
