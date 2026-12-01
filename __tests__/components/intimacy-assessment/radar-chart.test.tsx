import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { RadarChart } from "@/components/intimacy-assessment/radar-chart";
import { fakeCanvasContext } from "./fake-canvas";

const scores = { attachment: 60, communication: 70, sexual: 50, values: 80, emotionalIntelligence: 90 };

describe("RadarChart", () => {
  it("draws the five labelled scores and describes them for screen readers", () => {
    const ctx = fakeCanvasContext();
    const { container } = render(<RadarChart scores={scores} />);
    const canvas = container.querySelector("canvas")!;
    expect(canvas).toHaveAttribute("role", "img");
    expect(canvas.getAttribute("aria-label")).toContain("Attachment 60");
    expect(canvas.getAttribute("aria-label")).toContain("Emotional IQ 90");
    expect(canvas.className).toContain("size-[300px]");
    expect(ctx.fillText).toHaveBeenCalledWith("Values 80", expect.any(Number), expect.any(Number));
    expect(ctx.fillText).toHaveBeenCalledTimes(5);
  });

  it("does nothing without a 2D context", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    expect(() => render(<RadarChart scores={scores} />)).not.toThrow();
  });
});
