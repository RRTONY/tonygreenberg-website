import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { HomeHero } from "@/components/marketing/home-hero";

describe("HomeHero", () => {
  it("has exactly one H1 and the real headline", () => {
    render(<HomeHero essayCount={300} />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Tony Greenberg: Strategist, Author & Systems Thinker");
    expect(screen.getByText(/I expose broken systems./)).toBeInTheDocument();
    expect(screen.getByText("Then I build what comes next.")).toBeInTheDocument();
  });

  it("shows the essay count and the main links", () => {
    render(<HomeHero essayCount={312} />);
    expect(screen.getByText(/312 ESSAYS/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explore Assessments" })).toHaveAttribute("href", "/find-my");
    expect(screen.getByRole("link", { name: "READ" })).toHaveAttribute("href", "#essays-archive");
    expect(screen.getByRole("link", { name: "DIAGNOSE" })).toHaveAttribute("href", "/find-my");
    expect(screen.getByRole("link", { name: "Tell me what you’re building" })).toHaveAttribute("href", "/engage");
  });

  it("keeps the original Sanity hero image and removes the waitlist from the hero", () => {
    render(<HomeHero essayCount={1} />);
    expect(screen.queryByRole("button", { name: /waitlist/i })).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Kintsugi bowl/ }).getAttribute("src")).toContain("4b0c5b229fd4f51c9134a30943d369cadbceab70");
  });
});
