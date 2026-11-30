import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { cloneElement, type ReactElement } from "react";
import { DeclineForm, EsgDistributionChart, EsgScoresChart, MissionQuoteBanner, pieLabel } from "@/components/brockfolio/pages/social-impact-client";

vi.mock("recharts", async (orig) => ({
  ...(await orig<typeof import("recharts")>()),
  ResponsiveContainer: ({ children }: { children: ReactElement<{ width?: number; height?: number }> }) =>
    cloneElement(children, { width: 400, height: 300 }),
}));

const quotes = [
  { quote: "First quote", source: "S1" },
  { quote: "Second quote", source: "S2" },
];

describe("MissionQuoteBanner", () => {
  it("cycles quotes on click and with the keyboard", () => {
    render(<MissionQuoteBanner quotes={quotes} author="A" />);
    const banner = screen.getByRole("button", { name: "Show the next quote" });
    expect(screen.getByText(/First quote/)).toBeInTheDocument();
    fireEvent.click(banner);
    expect(screen.getByText(/Second quote/)).toBeInTheDocument();
    fireEvent.keyDown(banner, { key: "Enter" });
    expect(screen.getByText(/First quote/)).toBeInTheDocument();
    fireEvent.keyDown(banner, { key: " " });
    expect(screen.getByText("S2")).toBeInTheDocument();
    fireEvent.keyDown(banner, { key: "a" });
    expect(screen.getByText("S2")).toBeInTheDocument();
  });

  it("renders nothing without quotes", () => {
    const { container } = render(<MissionQuoteBanner quotes={[]} author="A" />);
    expect(container.textContent).toBe("");
  });
});

describe("ESG charts", () => {
  it("draw their slices and bars", () => {
    const { container } = render(
      <>
        <EsgDistributionChart data={[{ name: "E", value: 2, color: "#000" }, { name: "S", value: 3, color: "#111" }]} />
        <EsgScoresChart data={[{ name: "A", overall: 70 }, { name: "B", overall: 80 }]} />
      </>,
    );
    expect(container.querySelectorAll(".recharts-surface").length).toBe(2);
    expect(pieLabel({ name: "E", value: 2 })).toBe("E: 2");
  });
});

describe("DeclineForm", () => {
  it("picks a deal and a reason and takes notes", async () => {
    render(<DeclineForm deals={[{ id: "d1", companyName: "Acme" }]} reasons={["Too pricey", "Other"]} />);
    const user = userEvent.setup();
    await user.click(screen.getByRole("combobox", { name: "Deal" }));
    await user.click(await screen.findByRole("option", { name: "Acme" }, { timeout: 5000 }));
    expect(screen.getByRole("combobox", { name: "Deal" })).toHaveTextContent("Acme");
    await user.click(screen.getByRole("combobox", { name: "Decline Reason" }));
    await user.click(await screen.findByRole("option", { name: "Other" }, { timeout: 5000 }));
    expect(screen.getByRole("combobox", { name: "Decline Reason" })).toHaveTextContent("Other");
    fireEvent.change(screen.getByLabelText("Notes"), { target: { value: "n" } });
    expect(screen.getByLabelText("Notes")).toHaveValue("n");
  });
});
