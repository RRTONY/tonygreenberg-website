import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import Route, { metadata } from "@/app/brockfolio/(gated)/(shell)/press/page";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";

vi.mock("@/lib/brockfolio/access", () => ({ requireBrockfolioAccess: vi.fn() }));
vi.mock("@/components/brockfolio/pages/press", () => ({ PressPage: () => <div data-testid="page" /> }));

describe("/brockfolio/press route", () => {
  it("is private and runs the gate before rendering", async () => {
    expect(metadata.robots).toMatchObject({ index: false });
    expect(String((metadata.title as { absolute: string }).absolute)).toContain("Press & Media");
    const { getByTestId } = render(await Route());
    expect(requireBrockfolioAccess).toHaveBeenCalledWith("/brockfolio/press");
    expect(getByTestId("page")).toBeInTheDocument();
  });

  it("renders nothing when the gate redirects", async () => {
    vi.mocked(requireBrockfolioAccess).mockRejectedValueOnce(new Error("NEXT_REDIRECT:/login"));
    await expect(Route()).rejects.toThrow("NEXT_REDIRECT");
  });
});
