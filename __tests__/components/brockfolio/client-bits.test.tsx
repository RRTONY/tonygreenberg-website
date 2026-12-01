import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { AnimatedCounter, ClickableCard } from "@/components/brockfolio/client-bits";
import { navigation } from "@tests/helpers/next";

describe("AnimatedCounter", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("counts up to the value with prefix, suffix and decimals", () => {
    render(<AnimatedCounter value={12.4} decimals={1} prefix="$" suffix="M" />);
    expect(screen.getByText("$0.0M")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.queryByText("$12.4M")).toBeNull();
    act(() => vi.advanceTimersByTime(1500));
    expect(screen.getByText("$12.4M")).toBeInTheDocument();
  });

  it("counts whole numbers", () => {
    render(<AnimatedCounter value={500} />);
    act(() => vi.advanceTimersByTime(3000));
    expect(screen.getByText("500")).toBeInTheDocument();
  });
});

describe("ClickableCard", () => {
  it("navigates on click", () => {
    render(<ClickableCard href="/brockfolio/x">card</ClickableCard>);
    fireEvent.click(screen.getByText("card"));
    expect(navigation.router.push).toHaveBeenCalledWith("/brockfolio/x");
  });
});
