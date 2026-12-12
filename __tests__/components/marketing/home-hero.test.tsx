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

  it("leads with the thesis and the work, not an inquiry", () => {
    render(<HomeHero essayCount={312} />);
    expect(screen.getByText("A system should give people more room to think, choose, and act. Too often, it does the opposite.")).toBeInTheDocument();
    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/living-declaration",
      "/humanos",
      "#essays-archive",
    ]);
    expect(screen.getByRole("link", { name: "Read the Declaration" })).toBe(links[0]);
    expect(screen.getByRole("link", { name: "Human OS 2.0" })).toBe(links[1]);
    expect(screen.getByRole("link", { name: "Browse 312 essays" })).toBe(links[2]);
  });

  it("keeps the original Sanity hero image and removes the waitlist from the hero", () => {
    render(<HomeHero essayCount={1} />);
    expect(screen.queryByRole("button", { name: /waitlist/i })).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Kintsugi bowl/ }).getAttribute("src")).toContain("4b0c5b229fd4f51c9134a30943d369cadbceab70");
  });
});
