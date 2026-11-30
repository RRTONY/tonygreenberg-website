import { describe, expect, it, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { navigation } from "@tests/helpers/next";
import { UiiaNav } from "@/components/intimacy-assessment/uiia-nav";

describe("UiiaNav", () => {
  beforeEach(() => {
    navigation.pathname = "/intimacy-assessment/about";
  });

  it("shows the four section links with the current page marked", () => {
    render(<UiiaNav />);
    const science = screen.getAllByRole("link", { name: "The Science" })[0];
    expect(science).toHaveAttribute("href", "/intimacy-assessment/about");
    expect(science).toHaveAttribute("aria-current", "page");
    expect(screen.getAllByRole("link", { name: "Home" })[0]).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: "UIIA" })).toHaveAttribute("href", "/intimacy-assessment");
    expect(screen.getByRole("link", { name: "TonyGreenberg.com" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "ImpactSoul" })).toHaveAttribute("href", "https://impactsoul.is");
  });

  it("opens and closes the phone menu, and closes it when the page changes", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<UiiaNav />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("link", { name: "ImpactSoul.is" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getAllByRole("link", { name: "Take Assessment" })[1]);
    expect(screen.queryByRole("link", { name: "ImpactSoul.is" })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open menu" }));
    await user.click(screen.getByRole("button", { name: "Close menu" }));
    expect(screen.queryByRole("link", { name: "ImpactSoul.is" })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open menu" }));
    navigation.pathname = "/intimacy-assessment";
    rerender(<UiiaNav />);
    expect(screen.queryByRole("link", { name: "ImpactSoul.is" })).not.toBeInTheDocument();
  });
});
