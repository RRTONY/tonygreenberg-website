import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PublicPrivacyShell, privacyLabel } from "@/components/brockfolio/pages/public-client";

const initial = {
  showImpactMetrics: true,
  showInvestmentTypes: true,
  showSectorDistribution: true,
  showGeographicMap: false,
  showESGRatings: true,
  showPeopleAffected: true,
  showCarbonCredits: true,
  showInvestmentCriteria: true,
  showMissionStatement: true,
  showTeamInfo: false,
  showContactForm: true,
};

const sections = {
  showImpactMetrics: <p>impact section</p>,
  showGeographicMap: <p>map section</p>,
  showInvestmentTypes: <p>types section</p>,
  showMissionStatement: <p>mission section</p>,
  showESGRatings: <p>esg section</p>,
  showContactForm: <p>contact section</p>,
};

function setup() {
  return render(
    <PublicPrivacyShell brand="BRAND" initial={initial} hero={<p>hero</p>} sections={sections} footer={<p>footer</p>} />,
  );
}

describe("privacyLabel", () => {
  it("turns a setting key into the app's label", () => {
    expect(privacyLabel("showImpactMetrics")).toBe("Impact Metrics");
    expect(privacyLabel("showESGRatings")).toBe("E S G Ratings");
  });
});

describe("PublicPrivacyShell", () => {
  it("shows only the sections switched on", () => {
    setup();
    expect(screen.getByText("BRAND")).toBeInTheDocument();
    expect(screen.getByText("impact section")).toBeInTheDocument();
    expect(screen.queryByText("map section")).toBeNull();
    expect(screen.getByText("hero")).toBeInTheDocument();
    expect(screen.getByText("footer")).toBeInTheDocument();
  });

  it("unlocks the visibility settings and toggles sections", async () => {
    const user = userEvent.setup();
    setup();
    expect(screen.queryByRole("button", { name: "Visibility settings" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "Show settings" }));
    await user.click(screen.getByRole("button", { name: "Visibility settings" }));
    expect(screen.getByText("Control what the world sees")).toBeInTheDocument();
    await user.click(screen.getByRole("switch", { name: "Impact Metrics" }));
    await user.click(screen.getByRole("switch", { name: "Geographic Map" }));
    expect(screen.queryByText("impact section")).toBeNull();
    expect(screen.getByText("map section")).toBeInTheDocument();
  });

  it("blocks copying", () => {
    setup();
    const event = new Event("copy", { cancelable: true });
    fireEvent(document, event);
    expect(event.defaultPrevented).toBe(true);
  });
});
