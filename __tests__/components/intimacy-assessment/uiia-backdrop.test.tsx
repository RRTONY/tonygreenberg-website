import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { UiiaBackdrop } from "@/components/intimacy-assessment/uiia-backdrop";

describe("UiiaBackdrop", () => {
  it("draws nothing while a picture slot is empty", () => {
    expect(render(<UiiaBackdrop image={null} className="opacity-40" />).container).toBeEmptyDOMElement();
  });

  it("draws a decorative cover picture at the section's opacity", () => {
    const { container } = render(
      <UiiaBackdrop image={{ src: "https://cdn.sanity.io/x.jpg", width: 10, height: 10, alt: "x" }} className="opacity-40" priority />,
    );
    const img = container.querySelector("img")!;
    expect(img).toHaveAttribute("src", "https://cdn.sanity.io/x.jpg");
    expect(img).toHaveAttribute("alt", "");
    expect(img.className).toContain("opacity-40");
    expect(img.className).toContain("object-cover");
  });
});
