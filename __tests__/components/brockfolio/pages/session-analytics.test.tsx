import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { SessionAnalyticsOwnerOnly, SessionAnalyticsPage, topPagesRows } from "@/components/brockfolio/pages/session-analytics";
import { EMPTY_OVERVIEW } from "@/lib/brockfolio/session-analytics";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/brockfolio/store", () => ({ brockfolioDb: vi.fn(), warnOnce: vi.fn() }));
vi.mock("@/components/brockfolio/pages/session-analytics-client", () => ({
  RefreshButton: () => <button type="button">Refresh</button>,
  TopPagesChart: () => <div data-testid="bars" />,
  SlicePie: () => <div data-testid="pie" />,
  SessionRow: ({ session }: { session: { id: number } }) => <div data-testid="row">{session.id}</div>,
  BlockedIPsPanel: () => <div data-testid="blocked" />,
  formatDuration: (s: number) => `${s}s`,
}));

const overview = {
  totalSessions: 3,
  totalPageViews: 9,
  avgSessionDuration: 75,
  avgPagesPerSession: 3,
  topPages: [
    { path: "/brockfolio", visits: 4, avgDuration: 3.4 },
    { path: "/brockfolio/real-estate", visits: 2, avgDuration: 10 },
  ],
  byMode: [{ mode: "owner", count: 2 }, { mode: "partner", count: 1 }, { mode: "other", count: 1 }],
  byBrowser: [{ browser: "Chrome", count: 2 }, { browser: null, count: 1 }, { browser: "Opera", count: 1 }],
};
const session = (id: number) => ({ id, sessionKey: "a".repeat(32), mode: "owner" as const, email: null, ipAddress: null, browser: null, startedAt: 0, endedAt: null, totalPages: 0, totalDurationSec: 0 });

describe("SessionAnalyticsPage", () => {
  it("renders cards, charts, sessions, pagination, site map and the IP panel", () => {
    render(<SessionAnalyticsPage overview={overview} sessions={{ sessions: [session(1), session(2)], total: 45 }} page={1} perPage={20} blocked={[]} now={0} />);
    expect(screen.getByRole("heading", { level: 1, name: "Session Analytics" })).toBeInTheDocument();
    expect(screen.getByText("75s")).toBeInTheDocument();
    expect(screen.getByTestId("bars")).toBeInTheDocument();
    expect(screen.getAllByTestId("pie")).toHaveLength(2);
    expect(screen.getAllByText("Partner: 1")).toHaveLength(2);
    expect(screen.getByText("Unknown: 1")).toBeInTheDocument();
    expect(screen.getAllByTestId("row")).toHaveLength(2);
    expect(screen.getByText("Page 2 of 3")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Previous" })).toHaveAttribute("href", "/brockfolio/session-analytics?page=1");
    expect(screen.getByRole("link", { name: "Next" })).toHaveAttribute("href", "/brockfolio/session-analytics?page=3");
    expect(screen.getByRole("link", { name: "Real Estate" })).toHaveAttribute("href", "/brockfolio/real-estate");
    expect(screen.getByTestId("blocked")).toBeInTheDocument();
  });

  it("disables pagination at the ends and shows the empty states", () => {
    const { unmount } = render(<SessionAnalyticsPage overview={overview} sessions={{ sessions: [session(1)], total: 25 }} page={0} perPage={20} blocked={[]} now={0} />);
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    unmount();
    render(<SessionAnalyticsPage overview={overview} sessions={{ sessions: [session(1)], total: 25 }} page={1} perPage={20} blocked={[]} now={0} />);
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
  });

  it("shows the no-data state", () => {
    render(<SessionAnalyticsPage overview={EMPTY_OVERVIEW} sessions={{ sessions: [], total: 0 }} page={0} perPage={20} blocked={[]} now={0} />);
    expect(screen.getByText("No Sessions Yet")).toBeInTheDocument();
    expect(screen.getByText("No page view data yet")).toBeInTheDocument();
    expect(screen.getAllByText("No data")).toHaveLength(2);
    expect(screen.getAllByText("—").length).toBe(4);
  });

  it("names pages like the app", () => {
    expect(topPagesRows(overview)).toEqual([
      { name: "Intro", visits: 4, avgTime: 3 },
      { name: "real estate", visits: 2, avgTime: 10 },
    ]);
  });

  it("has an owner-only card", () => {
    render(<SessionAnalyticsOwnerOnly />);
    expect(screen.getByText("Owner Access Required")).toBeInTheDocument();
  });
});
