import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { cloneElement, type ReactElement } from "react";
import { getBrockfolioSessionPages, listBrockfolioBlockedIps, unblockBrockfolioIp } from "@/app/brockfolio/actions";
import {
  BlockedIPsPanel,
  formatDuration,
  formatTime,
  RefreshButton,
  SessionRow,
  SlicePie,
  timeAgo,
  TopPagesChart,
  topPagesTooltip,
} from "@/components/brockfolio/pages/session-analytics-client";
import { navigation } from "@tests/helpers/next";

vi.mock("@/app/brockfolio/actions", () => ({
  getBrockfolioSessionPages: vi.fn(),
  listBrockfolioBlockedIps: vi.fn(),
  unblockBrockfolioIp: vi.fn(),
}));
vi.mock("recharts", async (orig) => ({
  ...(await orig<typeof import("recharts")>()),
  ResponsiveContainer: ({ children }: { children: ReactElement<{ width?: number; height?: number }> }) =>
    cloneElement(children, { width: 400, height: 200 }),
}));

const base = { id: 1, sessionKey: "a".repeat(32), mode: "owner" as const, email: "o@x.com", ipAddress: "1.2.3.4", browser: "Chrome", startedAt: 0, endedAt: null, totalPages: 3, totalDurationSec: 0 };

describe("formatters", () => {
  it("format durations, times and ages like the app", () => {
    expect(formatDuration(42)).toBe("42s");
    expect(formatDuration(125)).toBe("2m 5s");
    expect(formatDuration(3720)).toBe("1h 2m");
    expect(formatTime(0)).toMatch(/\d/);
    const now = 10 * 86400000;
    expect(timeAgo(now - 1000, now)).toBe("just now");
    expect(timeAgo(now - 5 * 60000, now)).toBe("5m ago");
    expect(timeAgo(now - 3 * 3600000, now)).toBe("3h ago");
    expect(timeAgo(now - 2 * 86400000, now)).toBe("2d ago");
    expect(topPagesTooltip(4, "visits")).toEqual(["4 visits", "Visits"]);
    expect(topPagesTooltip(9, "avgTime")).toEqual(["9s avg", "Avg Time"]);
  });
});

describe("charts", () => {
  it("draw bars and slices", () => {
    const { container } = render(
      <>
        <TopPagesChart data={[{ name: "Intro", visits: 3, avgTime: 2 }]} />
        <SlicePie data={[{ name: "Owner", value: 2, color: "#00e5ff" }]} />
      </>,
    );
    expect(container.querySelector(".recharts-bar")).not.toBeNull();
    expect(container.querySelector(".recharts-pie")).not.toBeNull();
  });
});

describe("RefreshButton", () => {
  it("refreshes the server data", () => {
    render(<RefreshButton />);
    fireEvent.click(screen.getByRole("button", { name: /Refresh/ }));
    expect(navigation.router.refresh).toHaveBeenCalled();
  });
});

describe("SessionRow", () => {
  it("loads the navigation path once when opened", async () => {
    vi.mocked(getBrockfolioSessionPages).mockResolvedValue([
      { id: 1, path: "/brockfolio", page_title: "Intro", entered_at: 0, left_at: 5, duration_sec: 0, scroll_depth: 40 },
      { id: 2, path: "/brockfolio/wealth", page_title: null, entered_at: 1, left_at: null, duration_sec: 0, scroll_depth: 0 },
      { id: 3, path: "/brockfolio/tax", page_title: "Tax", entered_at: 2, left_at: 9, duration_sec: 70, scroll_depth: null },
    ]);
    render(<SessionRow session={base} now={60000} />);
    expect(screen.getByText("LIVE")).toBeInTheDocument();
    expect(screen.getByText("ongoing")).toBeInTheDocument();
    const toggle = screen.getByRole("button");
    fireEvent.click(toggle);
    expect(await screen.findByText("/brockfolio/tax")).toBeInTheDocument();
    expect(screen.getByText(/< 1s/)).toBeInTheDocument();
    expect(screen.getByText("still viewing")).toBeInTheDocument();
    expect(screen.getByText("1m 10s")).toBeInTheDocument();
    expect(screen.getByText("40% scrolled")).toBeInTheDocument();
    fireEvent.click(toggle);
    fireEvent.click(toggle);
    expect(getBrockfolioSessionPages).toHaveBeenCalledTimes(1);
  });

  it("shows an ended partner session with no pages", async () => {
    vi.mocked(getBrockfolioSessionPages).mockResolvedValue([]);
    render(<SessionRow session={{ ...base, mode: "partner", email: null, browser: null, ipAddress: null, endedAt: 5, totalDurationSec: 30 }} now={0} />);
    expect(screen.getByText("30s")).toBeInTheDocument();
    expect(screen.getByText("Unknown")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button"));
    expect(await screen.findByText("No page views recorded")).toBeInTheDocument();
  });

  it("shows a dash for an ended session without a duration", () => {
    render(<SessionRow session={{ ...base, endedAt: 5 }} now={0} />);
    expect(screen.getAllByText("—").length).toBeGreaterThan(0);
  });
});

describe("BlockedIPsPanel", () => {
  it("unblocks an IP and reloads the list", async () => {
    vi.mocked(unblockBrockfolioIp).mockResolvedValue({ ok: true });
    vi.mocked(listBrockfolioBlockedIps).mockResolvedValue([]);
    render(
      <BlockedIPsPanel
        initial={[
          { ip: "9.9.9.9", attempts: 5, blockedAt: Date.now(), lastAttemptAt: null },
          { ip: "8.8.8.8", attempts: 6, blockedAt: null, lastAttemptAt: null },
        ]}
      />,
    );
    expect(screen.getByText("2 blocked IPs")).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: /Unblock/ })[0]);
    await waitFor(() => expect(screen.getByText("No blocked IPs yet.")).toBeInTheDocument());
    expect(unblockBrockfolioIp).toHaveBeenCalledWith("9.9.9.9");
  });

  it("uses the singular for one IP", () => {
    render(<BlockedIPsPanel initial={[{ ip: "1.1.1.1", attempts: 5, blockedAt: null, lastAttemptAt: null }]} />);
    expect(screen.getByText("1 blocked IP")).toBeInTheDocument();
  });
});
