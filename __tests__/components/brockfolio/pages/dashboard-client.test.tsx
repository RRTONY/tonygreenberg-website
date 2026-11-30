import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { cloneElement, type ReactElement } from "react";

// jsdom has no layout, so give the chart a fixed size to make it draw its dots.
vi.mock("recharts", async (orig) => ({
  ...(await orig<typeof import("recharts")>()),
  ResponsiveContainer: ({ children }: { children: ReactElement<{ width?: number; height?: number }> }) =>
    cloneElement(children, { width: 400, height: 100 }),
}));
import { QuoteRotator, ReputationTrendChart, shuffleHeroQuotes, trendLabel, trendValue } from "@/components/brockfolio/pages/dashboard-client";

const quotes = [
  { id: "a", quote: "First" },
  { id: "b", quote: "Second" },
  { id: "c", quote: "Third" },
];

describe("shuffleHeroQuotes", () => {
  it("keeps the first quote first and every quote once", () => {
    const out = shuffleHeroQuotes(quotes, 12345);
    expect(out[0].id).toBe("a");
    expect(out.map((q) => q.id).sort()).toEqual(["a", "b", "c"]);
    expect(shuffleHeroQuotes([], 1)).toEqual([]);
  });
});

describe("QuoteRotator", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("starts on the first quote and rotates every 8 seconds, reusing the session seed", () => {
    sessionStorage.setItem("brockfolio_quote_seed", "42");
    render(<QuoteRotator quotes={quotes} author="Author" />);
    expect(screen.getByText(/First/)).toBeInTheDocument();
    expect(screen.getByText("Author")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(8001));
    expect(screen.queryByText(/First/)).toBeNull();
  });

  it("creates a seed when none is saved, and survives storage errors", () => {
    sessionStorage.clear();
    render(<QuoteRotator quotes={quotes} author="A" />);
    act(() => vi.advanceTimersByTime(1));
    expect(sessionStorage.getItem("brockfolio_quote_seed")).not.toBeNull();
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const { container } = render(<QuoteRotator quotes={quotes} author="B" />);
    act(() => vi.advanceTimersByTime(1));
    expect(container.textContent).toContain("B");
  });

  it("renders nothing for an empty list", () => {
    const { container } = render(<QuoteRotator quotes={[]} author="A" />);
    expect(container.textContent).toBe("");
  });
});

describe("ReputationTrendChart", () => {
  it("draws the line with the first and last scores labelled", () => {
    const { container } = render(
      <ReputationTrendChart
        data={[
          { month: "Sep", score: 62, label: "x" },
          { month: "Oct", score: 50, label: "y" },
          { month: "Nov", score: 28, label: "z" },
        ]}
      />,
    );
    expect(container.querySelector(".recharts-area-curve")).not.toBeNull();
    expect(container.textContent).toContain("62");
    expect(container.textContent).toContain("28");
  });

  it("formats the tooltip", () => {
    expect(trendLabel(null, [{ payload: { label: "Feb" } }])).toBe("Feb");
    expect(trendLabel(null, undefined)).toBe("");
    expect(trendValue(28)).toEqual(["28/100", "Score"]);
  });
});
