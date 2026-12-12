import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { ClientProofBand } from "@/components/marketing/client-proof-band";

describe("ClientProofBand", () => {
  it("renders eight documented former clients and links to the full record", () => {
    render(<ClientProofBand />);
    const band = screen.getByRole("region", { name: "Selected former RampRate clients" });
    const names = [
      "Microsoft",
      "Disney",
      "Goldman Sachs",
      "Nike",
      "Intel",
      "Sony",
      "JPMorgan Chase",
      "PayPal",
    ];
    for (const name of names) expect(within(band).getByText(name)).toBeInTheDocument();
    expect(within(band).getByRole("link", { name: /See the client record/ })).toHaveAttribute("href", "/clients");
  });

  it("uses the dark treatment by default", () => {
    render(<ClientProofBand />);
    expect(screen.getByRole("region", { name: "Selected former RampRate clients" })).toHaveClass("bg-[#0A0A10]");
  });

  it("supports the light treatment", () => {
    render(<ClientProofBand tone="light" />);
    expect(screen.getByRole("region", { name: "Selected former RampRate clients" })).toHaveClass("bg-secondary/40");
  });
});
