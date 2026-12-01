import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { cloneElement, type ReactElement } from "react";
import {
  ActionDetails,
  ActionSelectionProvider,
  ActionWaterfallChart,
  actionBarLabel,
  legendLabel,
  liquidityValue,
  revenueValue,
  ScenarioChart,
  ScenarioDetails,
  ScenarioSelectionProvider,
  scenarioValue,
  SelectableActionCard,
  SelectableScenarioCard,
  shortTick,
  StakeholderRadarChart,
  TimeProjectionChart,
  timeLegendLabel,
  timeValue,
  UniversePieChart,
} from "@/components/brockfolio/pages/reputation-economics-client";

vi.mock("recharts", async (orig) => ({
  ...(await orig<typeof import("recharts")>()),
  ResponsiveContainer: ({ children }: { children: ReactElement<{ width?: number; height?: number }> }) =>
    cloneElement(children, { width: 500, height: 300 }),
}));

describe("charts", () => {
  it("draw with their rows", () => {
    const bars = [
      { name: "Up", fullName: "Up full", value: 5_000_000, fill: "#00FFD1" },
      { name: "Down", fullName: "Down full", value: -2_000_000, fill: "#FF6B6B" },
    ];
    const { container } = render(
      <>
        <ActionWaterfallChart data={bars} />
        <UniversePieChart data={[{ name: "A", value: 10 }, { name: "B", value: 20 }]} />
        <StakeholderRadarChart data={[{ stakeholder: "X", positive: 40, negative: -30 }, { stakeholder: "Y", positive: 20, negative: -50 }, { stakeholder: "Z", positive: 10, negative: -10 }]} />
        <ScenarioChart data={[{ name: "S1", value: 100, probability: 30, fill: "#00FFD1" }]} />
        <TimeProjectionChart data={[{ timeframe: "Now", positive: 0, negative: 0 }, { timeframe: "1 Year", positive: 9, negative: -9 }]} />
      </>,
    );
    expect(container.querySelectorAll(".recharts-surface").length).toBeGreaterThanOrEqual(5);
    expect(actionBarLabel(bars)("Up")).toBe("Up full");
    expect(actionBarLabel(bars)("Nope")).toBe("Nope");
  });

  it("format ticks, tooltips and legends", () => {
    expect(shortTick(2_000_000)).toBe("$2M");
    expect(liquidityValue(-2_000_000)).toEqual(["-$2.0M", "Liquidity Impact"]);
    expect(revenueValue(3000)).toEqual(["$3K", "Revenue Contribution"]);
    expect(scenarioValue(1_000_000, "v", { payload: { probability: 25 } })).toEqual(["+$1.0M (25% probability)", "Net Liquidity"]);
    expect(timeValue(5, "positive")[1]).toBe("Upside Potential");
    expect(timeValue(-5, "negative")[1]).toBe("Downside Exposure");
    render(<>{legendLabel("Leg")}{timeLegendLabel("positive")}{timeLegendLabel("negative")}</>);
    expect(screen.getByText("Leg")).toBeInTheDocument();
    expect(screen.getByText("Upside Potential")).toBeInTheDocument();
  });
});

describe("selections", () => {
  it("open one action at a time, by click and keyboard", () => {
    render(
      <ActionSelectionProvider>
        <SelectableActionCard id="a" polarity="positive">
          <span>card a</span>
          <ActionDetails id="a">
            <span>details a</span>
          </ActionDetails>
        </SelectableActionCard>
        <SelectableActionCard id="b" polarity="negative">
          <span>card b</span>
          <ActionDetails id="b">
            <span>details b</span>
          </ActionDetails>
        </SelectableActionCard>
      </ActionSelectionProvider>,
    );
    fireEvent.click(screen.getByText("card a"));
    expect(screen.getByText("details a")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByText("card b").parentElement!, { key: "Enter" });
    expect(screen.queryByText("details a")).toBeNull();
    expect(screen.getByText("details b")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByText("card b").parentElement!, { key: " " });
    expect(screen.queryByText("details b")).toBeNull();
    fireEvent.keyDown(screen.getByText("card b").parentElement!, { key: "x" });
    expect(screen.queryByText("details b")).toBeNull();
  });

  it("keeps one scenario open, starting with the initial one", () => {
    render(
      <ScenarioSelectionProvider initial="s1">
        <SelectableScenarioCard id="s1">
          <span>one</span>
          <ScenarioDetails id="s1">
            <span>one details</span>
          </ScenarioDetails>
        </SelectableScenarioCard>
        <SelectableScenarioCard id="s2">
          <span>two</span>
          <ScenarioDetails id="s2">
            <span>two details</span>
          </ScenarioDetails>
        </SelectableScenarioCard>
      </ScenarioSelectionProvider>,
    );
    expect(screen.getByText("one details")).toBeInTheDocument();
    fireEvent.click(screen.getByText("two"));
    expect(screen.queryByText("one details")).toBeNull();
    fireEvent.keyDown(screen.getByText("one").parentElement!, { key: "Enter" });
    expect(screen.getByText("one details")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByText("one").parentElement!, { key: "a" });
    expect(screen.getByText("one details")).toBeInTheDocument();
  });

  it("does nothing outside a provider", () => {
    render(
      <>
        <SelectableActionCard id="z" polarity="positive">
          <span>lone</span>
        </SelectableActionCard>
        <SelectableScenarioCard id="q">
          <span>lone2</span>
        </SelectableScenarioCard>
      </>,
    );
    fireEvent.click(screen.getByText("lone"));
    fireEvent.click(screen.getByText("lone2"));
    expect(screen.getByText("lone")).toBeInTheDocument();
  });
});
