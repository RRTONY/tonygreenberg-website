import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { pulsePosition, StatusHeatMap, TaskQueue } from "@/components/brockfolio/pages/command-center-client";
import { navigation } from "@tests/helpers/next";

const events = (["emergency", "crisis", "miracle"] as const).map((type, i) => ({
  id: `e${i}`,
  type,
  title: `Title ${type}`,
  description: `Desc ${type}`,
  investment: `Investment number ${i} long name`,
  severity: 5,
  daysActive: 3,
}));

describe("StatusHeatMap", () => {
  it("shows a hover card per event type and goes to the risk page on click", () => {
    render(<StatusHeatMap events={events} />);
    const dots = screen.getAllByTestId("pulse-dot");
    expect(dots).toHaveLength(3);
    for (const [i, dot] of dots.entries()) {
      fireEvent.mouseEnter(dot);
      expect(screen.getByText(`Title ${events[i].type}`)).toBeInTheDocument();
      fireEvent.mouseLeave(dot);
      expect(screen.queryByText(`Title ${events[i].type}`)).toBeNull();
    }
    fireEvent.click(dots[0]);
    expect(navigation.router.push).toHaveBeenCalledWith("/brockfolio/risk");
  });

  it("places dots on a stable grid", () => {
    expect(pulsePosition(3)).toEqual(pulsePosition(3));
    expect(pulsePosition(6).y).toBeGreaterThan(pulsePosition(0).y);
  });
});

describe("TaskQueue", () => {
  const task = (id: string, priority: "critical" | "high" | "medium" | "low", linked?: string) => ({
    id,
    title: `Task ${id}`,
    description: "d",
    linkedInvestment: linked,
    estimatedHours: 2,
    priority,
  });
  it("switches timeframe", () => {
    render(
      <TaskQueue
        tasksByTimeframe={{
          today: [task("a", "critical", "Co"), task("b", "high")],
          this_week: [task("c", "medium")],
          next_month: [task("d", "low")],
          next_year: [],
        }}
      />,
    );
    expect(screen.getByText("Task a")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Week/ }));
    expect(screen.getByText("Task c")).toBeInTheDocument();
    expect(screen.queryByText("Task a")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Month/ }));
    expect(screen.getByText("Task d")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Year/ }));
    expect(screen.queryByText("Task d")).toBeNull();
  });
});
