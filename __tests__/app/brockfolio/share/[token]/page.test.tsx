import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Route, { metadata } from "@/app/brockfolio/share/[token]/page";
import { resolveShareView } from "@/lib/brockfolio/share";

vi.mock("next/server", () => ({ connection: vi.fn(async () => undefined) }));
vi.mock("@/lib/brockfolio/share", () => ({ resolveShareView: vi.fn() }));
vi.mock("@/components/brockfolio/pages/public", () => ({ PublicView: () => <div data-testid="public-view" /> }));
vi.mock("@/components/brockfolio/share-unlock-form", () => ({ ShareUnlockForm: () => <form data-testid="unlock" /> }));

const TOKEN = "a".repeat(32);
const renderRoute = async () => render(await Route({ params: Promise.resolve({ token: TOKEN }) } as PageProps<"/brockfolio/share/[token]">));

describe("/brockfolio/share/[token]", () => {
  beforeEach(() => vi.mocked(resolveShareView).mockReset());

  it("is private", () => {
    expect(metadata.robots).toMatchObject({ index: false });
  });

  it("shows the Public View only once the link is unlocked", async () => {
    vi.mocked(resolveShareView).mockResolvedValue({ state: "open", viewsRemaining: 3 });
    await renderRoute();
    expect(resolveShareView).toHaveBeenCalledWith(TOKEN);
    expect(screen.getByTestId("public-view")).toBeInTheDocument();
    expect(screen.getByText(/3 views remaining/)).toBeInTheDocument();
  });

  it("asks for the password (and shows no data) while locked", async () => {
    vi.mocked(resolveShareView).mockResolvedValue({ state: "locked", viewsRemaining: 2, expiresAt: "2026-12-10T00:00:00Z" });
    await renderRoute();
    expect(screen.getByTestId("unlock")).toBeInTheDocument();
    expect(screen.queryByTestId("public-view")).toBeNull();
  });

  it.each([
    [{ state: "expired", expiresAt: "2026-11-01T00:00:00Z" }, "Link Expired"],
    [{ state: "expired" }, "Link Expired"],
    [{ state: "exhausted", maxViews: 5 }, "Access Limit Reached"],
    [{ state: "exhausted" }, "Access Limit Reached"],
    [{ state: "revoked" }, "Link Not Found"],
    [{ state: "not-found" }, "Link Not Found"],
  ] as const)("shows a message and no data for %o", async (view, heading) => {
    vi.mocked(resolveShareView).mockResolvedValue(view as never);
    await renderRoute();
    expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    expect(screen.queryByTestId("public-view")).toBeNull();
  });
});
