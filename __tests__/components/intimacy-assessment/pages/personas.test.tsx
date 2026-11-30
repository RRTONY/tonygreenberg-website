import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UiiaPersonas } from "@/components/intimacy-assessment/pages/personas";

describe("UiiaPersonas", () => {
  it("shows Sarah first and switches persona on click", async () => {
    const { container } = render(<UiiaPersonas />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("See what your results look like");
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Sarah Chen");
    expect(screen.getByText("The 20-Minute Rule", { exact: false })).toBeInTheDocument();
    expect(container.textContent).not.toContain("Support the research");

    await userEvent.setup().click(screen.getByRole("button", { name: /Marcus Taylor/ }));
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Marcus Taylor");
    expect(screen.getByRole("button", { name: /Marcus Taylor/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Exploring non-monogamy")).toBeInTheDocument();
    expect(screen.getByText("v1.0")).toBeInTheDocument();
  });

  it("opens on the persona from the address (/personas/jordan)", () => {
    render(<UiiaPersonas initialId="jordan" />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Jordan Rivera");
  });

  it("falls back to the first persona for an unknown id", () => {
    render(<UiiaPersonas initialId="nobody" />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Sarah Chen");
  });
});
