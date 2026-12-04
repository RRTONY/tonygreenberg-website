import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { UiiaHome } from "@/components/intimacy-assessment/pages/home";

describe("UiiaHome", () => {
  it("renders the app's hero, sections and links", () => {
    const { container } = render(<UiiaHome />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Map the invisible architecture of your intimacy");
    expect(screen.getByText("Five domains. One integrated map.")).toBeInTheDocument();
    expect(screen.getByText("Erotic Alignment")).toBeInTheDocument();
    expect(screen.getByText("Three steps to self-knowledge")).toBeInTheDocument();
    expect(screen.getByText("UIIA (This Framework)")).toBeInTheDocument();
    expect(screen.getByText("Professional Sexologist")).toBeInTheDocument();
    expect(screen.getByText("Dr. Helen Fisher")).toBeInTheDocument();
    expect(screen.getByText("Ready to chart your territory?")).toBeInTheDocument();
    for (const link of screen.getAllByRole("link", { name: /Start the Free Assessment/ })) {
      expect(link).toHaveAttribute("href", "/intimacy-assessment/assessment");
    }
    expect(screen.getByRole("link", { name: /Explore Example Profiles/ })).toHaveAttribute("href", "/intimacy-assessment/personas");
    expect(screen.getByText("v2.0 — February 2026")).toBeInTheDocument();
    expect(container.querySelector("canvas")).not.toBeNull();
  });
});
