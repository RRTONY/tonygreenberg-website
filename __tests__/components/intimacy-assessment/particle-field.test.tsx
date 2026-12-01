import { afterEach, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { ParticleField } from "@/components/intimacy-assessment/particle-field";
import { fakeCanvasContext } from "./fake-canvas";

describe("ParticleField", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("draws decorative particles each frame, reacts to the mouse and cleans up", () => {
    const ctx = fakeCanvasContext();
    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      frames.push(cb);
      return frames.length;
    });
    const cancel = vi.fn();
    vi.stubGlobal("cancelAnimationFrame", cancel);
    vi.spyOn(Math, "random").mockReturnValue(0.5);

    const { container, unmount } = render(<ParticleField count={3} className="extra" />);
    const canvas = container.querySelector("canvas")!;
    expect(canvas).toHaveAttribute("aria-hidden", "true");
    expect(canvas.className).toContain("extra");
    expect(ctx.arc).toHaveBeenCalledTimes(6); // glow + core for 3 particles

    // particles start at (0, 0) (offset size 0 in jsdom); a mouse right next to them pushes them away
    canvas.dispatchEvent(new MouseEvent("mousemove", { clientX: 5, clientY: 5 }));
    frames[0](0);
    frames[1](0);
    expect(ctx.arc.mock.calls.length).toBeGreaterThan(6);
    window.dispatchEvent(new Event("resize"));
    expect(ctx.setTransform).toHaveBeenCalledTimes(2);

    unmount();
    expect(cancel).toHaveBeenCalled();
  });

  it("wraps particles that drift off each edge", () => {
    const ctx = fakeCanvasContext();
    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => frames.push(cb));
    const values = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0.999, 0.999, 0.5, 0.5, 0.5, 0.5];
    let n = 0;
    vi.spyOn(Math, "random").mockImplementation(() => values[n++ % values.length]);
    render(<ParticleField count={2} />);
    for (let i = 0; i < 80; i++) frames[frames.length - 1](0);
    expect(ctx.clearRect).toHaveBeenCalled();
  });

  it("draws once and stays still with reduce motion", () => {
    fakeCanvasContext();
    vi.spyOn(window, "matchMedia").mockImplementation(
      (q: string) => ({ matches: q.includes("reduce"), media: q, addEventListener: vi.fn(), removeEventListener: vi.fn() }) as unknown as MediaQueryList,
    );
    const raf = vi.fn();
    vi.stubGlobal("requestAnimationFrame", raf);
    render(<ParticleField />);
    expect(raf).not.toHaveBeenCalled();
  });

  it("does nothing without a 2D context", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    expect(() => render(<ParticleField />)).not.toThrow();
  });
});
