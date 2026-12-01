import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DafPage, statusBadge } from "@/components/brockfolio/pages/daf";
import { contributionStrategies, dafAccounts, grantHistory } from "@/lib/content/brockfolio/daf-data";

vi.mock("@/components/brockfolio/pages/daf-client", () => ({
  GrantPieChart: () => <div data-testid="pie" />,
  BalanceTrendChart: () => <div data-testid="trend" />,
  MonthlyActivityChart: () => <div data-testid="bars" />,
}));

describe("DafPage", () => {
  it("renders the stats and every tab's content", async () => {
    render(<DafPage />);
    expect(screen.getByRole("heading", { level: 1, name: "DAF Management" })).toBeInTheDocument();
    expect(screen.getByText(dafAccounts[0].name)).toBeInTheDocument();
    const user = userEvent.setup();

    await user.click(screen.getByRole("tab", { name: "Tax Strategies" }));
    expect(screen.getByText(contributionStrategies[0].name)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Tax Impact" }));
    expect(screen.getByText("Without DAF Strategy")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Grant History" }));
    expect(screen.getByText(grantHistory[0].recipientName)).toBeInTheDocument();
    expect(screen.getByTestId("pie")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Balance Trends" }));
    expect(screen.getByTestId("trend")).toBeInTheDocument();
    expect(screen.getByTestId("bars")).toBeInTheDocument();
  });

  it("falls back to a neutral badge for an unknown status", () => {
    expect(statusBadge("mystery")).toContain("text-white/40");
    expect(statusBadge("active")).toContain("text-emerald-400");
  });
});
