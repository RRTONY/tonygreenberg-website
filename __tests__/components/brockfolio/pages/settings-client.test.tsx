import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";
import { createBrockfolioShareLink, listBrockfolioShareLinks, revokeBrockfolioShareLink, type ShareLinkSummary } from "@/app/brockfolio/actions";
import { ShareLinksCard, shareLinkStatus } from "@/components/brockfolio/pages/settings-client";

vi.mock("@/app/brockfolio/actions", () => ({
  createBrockfolioShareLink: vi.fn(),
  listBrockfolioShareLinks: vi.fn(),
  revokeBrockfolioShareLink: vi.fn(),
}));
vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));

const future = new Date(Date.now() + 5 * 86400000).toISOString();
const link = (over: Partial<ShareLinkSummary> = {}): ShareLinkSummary => ({
  id: 1,
  token: "t",
  label: "For Ann",
  maxViews: 6,
  currentViews: 1,
  expiresAt: future,
  isActive: true,
  createdAt: future,
  ...over,
});

function fill(password: string) {
  fireEvent.change(screen.getByLabelText("Password"), { target: { value: password } });
  fireEvent.change(screen.getByLabelText("Label (optional)"), { target: { value: "Bob" } });
  fireEvent.click(screen.getByRole("button", { name: /Create link/ }));
}

describe("shareLinkStatus", () => {
  it("labels active, revoked, expired and used-up links", () => {
    const now = Date.now();
    expect(shareLinkStatus(link(), now).label).toBe("Active");
    expect(shareLinkStatus(link({ isActive: false }), now).label).toBe("Revoked");
    expect(shareLinkStatus(link({ expiresAt: new Date(now - 1000).toISOString() }), now).label).toBe("Expired");
    expect(shareLinkStatus(link({ currentViews: 6 }), now).label).toBe("Used up");
  });
});

describe("ShareLinksCard", () => {
  beforeEach(() => {
    vi.mocked(listBrockfolioShareLinks).mockResolvedValue([link(), link({ id: 2, label: null })]);
  });

  it("shows the empty state", () => {
    render(<ShareLinksCard initialLinks={[]} />);
    expect(screen.getByText("No share links yet.")).toBeInTheDocument();
  });

  it("creates a link, shows it and copies it", async () => {
    vi.mocked(createBrockfolioShareLink).mockResolvedValue({ ok: true, token: "abc", path: "/brockfolio/share/abc" });
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    render(<ShareLinksCard initialLinks={[]} />);
    fill("secret");
    await screen.findByText(/\/brockfolio\/share\/abc$/);
    expect(createBrockfolioShareLink).toHaveBeenCalledWith({ password: "secret", maxViews: 6, expiresInDays: 7, label: "Bob" });
    await screen.findByText("For Ann");
    expect(screen.getByText("Untitled link")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Copy/ }));
    await screen.findByText("Copied");
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("/brockfolio/share/abc"));
  });

  it("shows the server's error, and a copy failure", async () => {
    vi.mocked(createBrockfolioShareLink).mockResolvedValueOnce({ ok: false, error: "Use a password of at least 4 characters." });
    render(<ShareLinksCard initialLinks={[]} />);
    fill("x");
    expect(await screen.findByRole("alert")).toHaveTextContent("at least 4");

    vi.mocked(createBrockfolioShareLink).mockResolvedValueOnce({ ok: true, token: "t2", path: "/brockfolio/share/t2" });
    Object.assign(navigator, { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("no")) } });
    fill("secret");
    await screen.findByText(/share\/t2$/);
    fireEvent.click(screen.getByRole("button", { name: /Copy/ }));
    await waitFor(() => expect(toast.error).toHaveBeenCalled());
  });

  it("revokes a link and reports a failed revoke", async () => {
    vi.mocked(revokeBrockfolioShareLink).mockResolvedValueOnce({ ok: true }).mockResolvedValueOnce({ ok: false });
    vi.mocked(listBrockfolioShareLinks).mockResolvedValue([link({ isActive: false })]);
    render(<ShareLinksCard initialLinks={[link(), link({ id: 3, label: "Other" })]} />);
    fireEvent.click(screen.getByRole("button", { name: "Revoke For Ann" }));
    await screen.findByText("Revoked");
    expect(revokeBrockfolioShareLink).toHaveBeenCalledWith(1);

    render(<ShareLinksCard initialLinks={[link({ id: 9, label: "Z" })]} />);
    fireEvent.click(screen.getByRole("button", { name: "Revoke Z" }));
    await waitFor(() => expect(toast.error).toHaveBeenCalledWith("Couldn't revoke that link."));
  });
});
