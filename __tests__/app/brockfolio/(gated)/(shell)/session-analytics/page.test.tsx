import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import Route, { metadata } from "@/app/brockfolio/(gated)/(shell)/session-analytics/page";
import { listBrockfolioBlockedIps } from "@/app/brockfolio/actions";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { getBrockfolioOverview, listBrockfolioSessions } from "@/lib/brockfolio/session-analytics";

vi.mock("next/server", () => ({ connection: vi.fn() }));
vi.mock("@/lib/brockfolio/access", () => ({ requireBrockfolioAccess: vi.fn() }));
vi.mock("@/app/brockfolio/actions", () => ({ listBrockfolioBlockedIps: vi.fn() }));
vi.mock("@/lib/brockfolio/session-analytics", () => ({
  getBrockfolioOverview: vi.fn(),
  listBrockfolioSessions: vi.fn(),
  pageIndex: (raw: string | undefined) => (raw ? Number(raw) - 1 : 0),
  requestTime: () => 123,
  SESSIONS_PER_PAGE: 20,
}));
vi.mock("@/components/brockfolio/pages/session-analytics", () => ({
  SessionAnalyticsPage: ({ page, now }: { page: number; now: number }) => (
    <div data-testid="page">
      {page}:{now}
    </div>
  ),
  SessionAnalyticsOwnerOnly: () => <div data-testid="owner-only" />,
}));

const viewer = (role: "owner" | "partner") => ({ userId: "u", email: "e", role, signedInAt: "", expiresAt: 0 });

describe("/brockfolio/session-analytics route", () => {
  it("reads sessions for the owner, with the requested page", async () => {
    vi.mocked(requireBrockfolioAccess).mockResolvedValue(viewer("owner"));
    const { getByTestId } = render(await Route({ searchParams: Promise.resolve({ page: "2" }), params: Promise.resolve({}) }));
    expect(metadata.robots).toMatchObject({ index: false });
    expect(requireBrockfolioAccess).toHaveBeenCalledWith("/brockfolio/session-analytics");
    expect(listBrockfolioSessions).toHaveBeenCalledWith(1);
    expect(getBrockfolioOverview).toHaveBeenCalled();
    expect(listBrockfolioBlockedIps).toHaveBeenCalled();
    expect(getByTestId("page").textContent).toBe("1:123");
  });

  it("shows partners the owner-only card and reads nothing", async () => {
    vi.mocked(requireBrockfolioAccess).mockResolvedValue(viewer("partner"));
    const { getByTestId } = render(await Route({ searchParams: Promise.resolve({}), params: Promise.resolve({}) }));
    expect(getByTestId("owner-only")).toBeInTheDocument();
    expect(listBrockfolioSessions).not.toHaveBeenCalled();
  });

  it("renders nothing when the gate redirects", async () => {
    vi.mocked(requireBrockfolioAccess).mockRejectedValueOnce(new Error("NEXT_REDIRECT:/login"));
    await expect(Route({ searchParams: Promise.resolve({}), params: Promise.resolve({}) })).rejects.toThrow("NEXT_REDIRECT");
  });
});
