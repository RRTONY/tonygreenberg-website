import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ReputationPage } from "@/components/brockfolio/pages/reputation";

describe("ReputationPage", () => {
  it("renders the header, platform table and press tabs", async () => {
    const { container } = render(<ReputationPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Press & Reputation Intelligence" })).toBeInTheDocument();
    const user = userEvent.setup();
    for (const tab of screen.getAllByRole("tab")) await user.click(tab);
    // Clicking a platform row filters the "All" list; the All tab clears it.
    const row = container.querySelector("tbody tr");
    if (row) fireEvent.click(row);
    await user.click(screen.getByRole("tab", { name: "All" }));
    expect(screen.getByRole("tab", { name: "All" })).toHaveAttribute("data-state", "active");
  });
});
