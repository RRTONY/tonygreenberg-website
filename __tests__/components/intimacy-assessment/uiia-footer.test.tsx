import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { UiiaFooter } from "@/components/intimacy-assessment/uiia-footer";

describe("UiiaFooter", () => {
  it("home: mark, February 2026 version and the long disclaimer", () => {
    const { container } = render(<UiiaFooter variant="home" />);
    expect(screen.getByText("v2.0 — February 2026")).toBeInTheDocument();
    expect(screen.getByText(/but a tool for self-awareness and growth/)).toBeInTheDocument();
    expect(container.querySelector("svg")).not.toBeNull();
    expect(screen.getByRole("link", { name: "Tony Greenberg" })).toHaveAttribute("href", "/");
  });

  it("standard: v2.0 and the short disclaimer", () => {
    const { container } = render(<UiiaFooter variant="standard" />);
    expect(screen.getByText("v2.0")).toBeInTheDocument();
    expect(screen.getByText(/It is not a substitute for professional mental health support\.$/)).toBeInTheDocument();
    expect(container.querySelector("svg")).toBeNull();
  });

  it("personas: v1.0 and no disclaimer", () => {
    render(<UiiaFooter variant="personas" />);
    expect(screen.getByText("v1.0")).toBeInTheDocument();
    expect(screen.queryByText(/self-discovery ecosystem/)).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "ImpactSoul.is" })).toHaveAttribute("target", "_blank");
  });
});
