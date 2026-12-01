import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { CommandCenterPage } from "@/components/brockfolio/pages/command-center";
import { commandHelp } from "@/lib/content/brockfolio/pages/command-center";

vi.mock("@/components/brockfolio/pages/command-center-client", () => ({
  StatusHeatMap: () => <div data-testid="heatmap" />,
  TaskQueue: () => <div data-testid="queue" />,
}));

describe("CommandCenterPage", () => {
  it("renders the header, both islands and the Brock help section", () => {
    render(<CommandCenterPage />);
    expect(screen.getByRole("heading", { level: 1, name: /What needs your/ })).toBeInTheDocument();
    expect(screen.getByTestId("heatmap")).toBeInTheDocument();
    expect(screen.getByTestId("queue")).toBeInTheDocument();
    expect(screen.getByText("Where Brock Creates Value")).toBeInTheDocument();
    for (const t of commandHelp.highLeverage) expect(screen.getAllByText(t.title).length).toBeGreaterThan(0);
    for (const t of commandHelp.caution) expect(screen.getAllByText(t.description).length).toBeGreaterThan(0);
    expect(screen.getByText("Proceed with Caution")).toBeInTheDocument();
  });
});
