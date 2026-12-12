import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import HumanUptimePage, { metadata } from "@/app/human-uptime/page";

describe("/human-uptime", () => {
  it("has its own title, description and canonical", () => {
    expect(metadata.title).toBe("Human Uptime | Data Center Human Infrastructure");
    expect(metadata.description).toMatch(/workforce, community, ratepayer, water, safety and governance/);
    expect(metadata.alternates?.canonical).toBe("/human-uptime");
  });

  it("renders one H1 and the core service promise", () => {
    const { container } = render(<HumanUptimePage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Your servers may be ready.s*Are the humans?/,
    );
    expect(container).toHaveTextContent("This is not an ESG sidecar.");
    expect(container).toHaveTextContent("Evidence before theater.");
  });

  it("shows three engagement levels without displaying prices", () => {
    const { container } = render(<HumanUptimePage />);
    const engagements = container.querySelector("#engagements");
    expect(engagements).not.toBeNull();
    expect(engagements).toHaveTextContent("Signal Check");
    expect(engagements).toHaveTextContent("Field Program");
    expect(engagements).toHaveTextContent("Portfolio Office");
    expect(engagements).not.toHaveTextContent("$");
  });

  it("shows three use cases with trigger, intervention and business result", () => {
    render(<HumanUptimePage />);
    const useCases = screen.getByRole("heading", { name: "Three use cases" }).closest("section");
    expect(useCases).not.toBeNull();
    expect(within(useCases as HTMLElement).getAllByText("Trigger")).toHaveLength(3);
    expect(within(useCases as HTMLElement).getAllByText("Intervention")).toHaveLength(3);
    expect(within(useCases as HTMLElement).getAllByText("Business result")).toHaveLength(3);
  });

  it("routes both service calls to action to the engagement gate", () => {
    render(<HumanUptimePage />);
    expect(screen.getByRole("link", { name: /Run the Human Uptime Scan/ })).toHaveAttribute("href", "/engage");
    expect(screen.getByRole("link", { name: /Start the Human Uptime Scan/ })).toHaveAttribute("href", "/engage");
  });

  it("shows documented former-client proof with a qualification", () => {
    render(<HumanUptimePage />);
    const proof = screen.getByRole("region", { name: "Selected former RampRate clients" });
    expect(proof).toHaveTextContent("Microsoft");
    expect(proof).toHaveTextContent("Disney");
    expect(proof).toHaveTextContent("Goldman Sachs");
    expect(proof).toHaveTextContent("Nike");
    expect(proof).toHaveTextContent("Intel");
    expect(proof).toHaveTextContent("Sony");
    expect(proof).toHaveTextContent("JPMorgan Chase");
    expect(proof).toHaveTextContent("PayPal");
    expect(proof).toHaveTextContent("Past work does not imply endorsement");
  });
});
