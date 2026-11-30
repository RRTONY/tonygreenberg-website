import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import Route, { metadata } from "@/app/brockfolio/(gated)/(shell)/add/page";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";

vi.mock("@/lib/brockfolio/access", () => ({ requireBrockfolioAccess: vi.fn() }));
vi.mock("@/components/brockfolio/pages/add", () => ({
  AddDataPage: () => <div data-testid="page" />,
  AddDataOwnerOnly: () => <div data-testid="owner-only" />,
}));

const viewer = (role: "owner" | "partner") => ({ userId: "u", email: "e", role, signedInAt: "", expiresAt: 0 });

describe("/brockfolio/add route", () => {
  it("shows the forms to the owner", async () => {
    vi.mocked(requireBrockfolioAccess).mockResolvedValue(viewer("owner"));
    expect(metadata.robots).toMatchObject({ index: false });
    const { getByTestId } = render(await Route());
    expect(requireBrockfolioAccess).toHaveBeenCalledWith("/brockfolio/add");
    expect(getByTestId("page")).toBeInTheDocument();
  });

  it("shows partners the owner-only card", async () => {
    vi.mocked(requireBrockfolioAccess).mockResolvedValue(viewer("partner"));
    const { getByTestId } = render(await Route());
    expect(getByTestId("owner-only")).toBeInTheDocument();
  });

  it("renders nothing when the gate redirects", async () => {
    vi.mocked(requireBrockfolioAccess).mockRejectedValueOnce(new Error("NEXT_REDIRECT:/login"));
    await expect(Route()).rejects.toThrow("NEXT_REDIRECT");
  });
});
