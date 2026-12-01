import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ReputationEconomicsPage } from "@/components/brockfolio/pages/reputation-economics";
import { engagementUniverse, liquidityScenarios, negativeActions, positiveActions } from "@/lib/content/brockfolio/pages/reputation-economics";

vi.mock("@/components/brockfolio/pages/reputation-economics-client", async (orig) => ({
  ...(await orig<typeof import("@/components/brockfolio/pages/reputation-economics-client")>()),
  ActionWaterfallChart: () => <div data-testid="waterfall" />,
  UniversePieChart: () => <div data-testid="pie" />,
  StakeholderRadarChart: () => <div data-testid="radar" />,
  ScenarioChart: () => <div data-testid="scenario-chart" />,
  TimeProjectionChart: () => <div data-testid="time-chart" />,
}));

describe("ReputationEconomicsPage", () => {
  it("renders the metrics, opens action cards, and walks every tab", async () => {
    const user = userEvent.setup();
    render(<ReputationEconomicsPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Reputation Economics" })).toBeInTheDocument();
    expect(screen.getByTestId("waterfall")).toBeInTheDocument();

    // Open a positive card, then a negative one (closes the first), then close it.
    await user.click(screen.getByText(positiveActions[0].name));
    expect(screen.getByText("If Proceed")).toBeInTheDocument();
    await user.click(screen.getByText(negativeActions[0].name));
    expect(screen.queryByText("If Proceed")).toBeNull();
    expect(screen.getByText("If It Happens")).toBeInTheDocument();
    await user.click(screen.getByText(negativeActions[0].name));
    expect(screen.queryByText("If It Happens")).toBeNull();

    await user.click(screen.getByRole("tab", { name: /Engagement Universe/ }));
    for (const g of engagementUniverse) expect(screen.getByText(g.category)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Scenario Modeling/ }));
    expect(screen.getAllByText("Actions in this scenario:")).toHaveLength(1);
    for (const s of liquidityScenarios.slice(1)) await user.click(screen.getByText(s.name));

    await user.click(screen.getByRole("tab", { name: /Time Projections/ }));
    expect(screen.getByText("The Compounding Truth")).toBeInTheDocument();
  });
});
