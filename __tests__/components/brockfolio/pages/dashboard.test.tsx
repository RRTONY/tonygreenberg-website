import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { DashboardPage } from "@/components/brockfolio/pages/dashboard";
import { dashboardBanner, dashboardNews } from "@/lib/content/brockfolio/pages/dashboard";

vi.mock("@/components/brockfolio/pages/dashboard-client", () => ({
  QuoteRotator: () => <div data-testid="quotes" />,
  ReputationTrendChart: () => <div data-testid="chart" />,
}));

describe("DashboardPage", () => {
  it("renders the banner, metrics, roll-ups and news from the server data", () => {
    render(<DashboardPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Brockfolio" })).toBeInTheDocument();
    expect(screen.getByText(dashboardBanner.summary)).toBeInTheDocument();
    for (const r of dashboardBanner.risks) expect(screen.getByText(r.issue)).toBeInTheDocument();
    expect(screen.getByText("Total Portfolio Value")).toBeInTheDocument();
    expect(screen.getByText(dashboardNews.harmful[0].title)).toBeInTheDocument();
    expect(screen.getByText(dashboardNews.beneficial[0].title)).toBeInTheDocument();
    expect(screen.getByTestId("chart")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Explore Full Story/ })).toHaveAttribute("href", "/brockfolio");
  });
});
