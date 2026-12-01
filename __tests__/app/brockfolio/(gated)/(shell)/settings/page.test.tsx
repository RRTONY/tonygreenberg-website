import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import Route, { metadata } from "@/app/brockfolio/(gated)/(shell)/settings/page";
import { listBrockfolioShareLinks } from "@/app/brockfolio/actions";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";

vi.mock("@/lib/brockfolio/access", () => ({ requireBrockfolioAccess: vi.fn() }));
vi.mock("@/app/brockfolio/actions", () => ({ listBrockfolioShareLinks: vi.fn() }));
vi.mock("@/components/brockfolio/pages/settings", () => ({
  SettingsPage: ({ role, shareLinks }: { role: string; shareLinks: unknown[] }) => (
    <div data-testid="page">
      {role}:{shareLinks.length}
    </div>
  ),
}));

const viewer = (role: "owner" | "partner") => ({ userId: "u", email: "e", role, signedInAt: "", expiresAt: 0 });

describe("/brockfolio/settings route", () => {
  it("gives the owner the share links", async () => {
    vi.mocked(requireBrockfolioAccess).mockResolvedValue(viewer("owner"));
    vi.mocked(listBrockfolioShareLinks).mockResolvedValue([{ id: 1 } as never]);
    expect(metadata.robots).toMatchObject({ index: false });
    const { getByTestId } = render(await Route());
    expect(requireBrockfolioAccess).toHaveBeenCalledWith("/brockfolio/settings");
    expect(getByTestId("page").textContent).toBe("owner:1");
  });

  it("never reads share links for a partner", async () => {
    vi.mocked(requireBrockfolioAccess).mockResolvedValue(viewer("partner"));
    const { getByTestId } = render(await Route());
    expect(listBrockfolioShareLinks).not.toHaveBeenCalled();
    expect(getByTestId("page").textContent).toBe("partner:0");
  });

  it("renders nothing when the gate redirects", async () => {
    vi.mocked(requireBrockfolioAccess).mockRejectedValueOnce(new Error("NEXT_REDIRECT:/login"));
    await expect(Route()).rejects.toThrow("NEXT_REDIRECT");
  });
});
