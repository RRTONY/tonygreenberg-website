import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { cloneElement, type ReactElement } from "react";
import { ImpactSpiderChart, spiderValue } from "@/components/brockfolio/pages/impact-spider-chart";

vi.mock("recharts", async (orig) => ({
  ...(await orig<typeof import("recharts")>()),
  ResponsiveContainer: ({ children }: { children: ReactElement<{ width?: number; height?: number }> }) =>
    cloneElement(children, { width: 400, height: 300 }),
}));

describe("ImpactSpiderChart", () => {
  it("draws the radar with its title", () => {
    const data = [
      { dimension: "A", value: 80, fullMark: 100 },
      { dimension: "B", value: 60, fullMark: 100 },
      { dimension: "C", value: 40, fullMark: 100 },
    ];
    const { container, getByText } = render(<ImpactSpiderChart data={data} title="T" subtitle="S" />);
    expect(getByText("T")).toBeInTheDocument();
    expect(container.querySelector(".recharts-radar")).not.toBeNull();
    expect(spiderValue(80)).toEqual(["80%", "Score"]);
  });
});
