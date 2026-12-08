import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import EngagePage, { metadata } from "@/app/engage/page";

describe("/engage", () => {
  it("has its own title, description and canonical", () => {
    expect(metadata.title).toBe("The Gate — Engagement Audit");
    expect(metadata.description).toMatch(/Seven out of ten inquiries don't qualify/);
    expect(metadata.alternates?.canonical).toBe("/engage");
  });

  it("renders one H1 and invites a short introduction", () => {
    render(<EngagePage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Tell me what you’re building.");
    expect(screen.getByText(/what’s stuck and what you’ve already tried/)).toBeInTheDocument();
  });

  it("offers the existing inbox with three prompts and no booking bypass", () => {
    render(<EngagePage />);
    const href = screen.getByRole("link", { name: "Email me" }).getAttribute("href") ?? "";
    expect(href).toMatch(/^mailto:tony@impactsoul\.is\?/);
    const query = new URLSearchParams(href.split("?")[1]);
    expect(query.get("subject")).toBe("Business inquiry");
    expect(query.get("body")).toBe("What I’m building:\r\n\r\nWhat’s stuck:\r\n\r\nWhat I’ve already tried:\r\n");
    expect(screen.queryByRole("link", { name: /book a strategy session/i })).not.toBeInTheDocument();
  });

  it("includes the engagement audit with its process and start button", () => {
    const { container } = render(<EngagePage />);
    expect(screen.getByRole("heading", { level: 2, name: "The Engagement Audit" })).toBeInTheDocument();
    expect(container).toHaveTextContent("Pass the audit → Calendly link unlocks");
    expect(screen.getByRole("button", { name: "Begin the Audit" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Take the engagement audit" })).toHaveAttribute("href", "#engagement-audit");
    expect(document.getElementById("engagement-audit")).toContainElement(screen.getByRole("heading", { name: "The Engagement Audit" }));
  });

  it("links to the related advisory pages", () => {
    render(<EngagePage />);
    expect(screen.getByRole("link", { name: /How I'd Approach Your Problem/ })).toHaveAttribute("href", "/framework");
    expect(screen.getByRole("link", { name: /The Amplifier/ })).toHaveAttribute("href", "/amplifier");
    expect(screen.getByRole("link", { name: /The Diamond Cut/ })).toHaveAttribute("href", "/diamond-cut");
  });
});
