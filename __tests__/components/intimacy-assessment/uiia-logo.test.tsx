import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { UiiaFooterMark, UiiaNavMark } from "@/components/intimacy-assessment/uiia-logo";

describe("UIIA marks", () => {
  it("draws the decorative nav and footer marks", () => {
    const nav = render(<UiiaNavMark />).container.querySelector("svg")!;
    expect(nav).toHaveAttribute("aria-hidden", "true");
    expect(nav.querySelectorAll("circle")).toHaveLength(6);
    expect(nav.querySelectorAll("animate")).toHaveLength(2);
    expect(render(<UiiaFooterMark />).container.querySelectorAll("circle")).toHaveLength(3);
  });
});
