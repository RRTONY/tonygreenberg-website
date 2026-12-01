import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { SettingsPage } from "@/components/brockfolio/pages/settings";

vi.mock("@/components/brockfolio/pages/settings-client", () => ({ ShareLinksCard: () => <div data-testid="share" /> }));

describe("SettingsPage", () => {
  it("renders the app's sections and the share card for the owner", () => {
    render(<SettingsPage role="owner" shareLinks={[]} />);
    expect(screen.getByRole("heading", { level: 1, name: "Settings" })).toBeInTheDocument();
    for (const h of ["Profile", "Organization", "Notifications", "Escalation Settings", "Security"])
      expect(screen.getByRole("heading", { name: h })).toBeInTheDocument();
    expect(screen.getByLabelText("Full Name")).toHaveValue("SIE Admin");
    expect(screen.getByRole("switch", { name: "Report Submissions" })).toHaveAttribute("data-state", "unchecked");
    expect(screen.getByTestId("share")).toBeInTheDocument();
  });

  it("hides the share card from partners", () => {
    render(<SettingsPage role="partner" shareLinks={[]} />);
    expect(screen.queryByTestId("share")).toBeNull();
  });
});
