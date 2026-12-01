import { beforeEach, describe, expect, it, vi } from "vitest";
import { brockfolioDb, warnOnce } from "@/lib/brockfolio/store";
import {
  EMPTY_OVERVIEW,
  getBrockfolioOverview,
  listBrockfolioSessions,
  pageIndex,
  requestTime,
  summarizeBrockfolioOverview,
} from "@/lib/brockfolio/session-analytics";

vi.mock("@/lib/brockfolio/store", () => ({ brockfolioDb: vi.fn(), warnOnce: vi.fn() }));

/** A chainable fake of the Supabase query builder that resolves to `result`. */
function query(result: unknown) {
  const q: Record<string, unknown> = {};
  for (const m of ["select", "order", "range", "limit"]) q[m] = vi.fn(() => q);
  q.then = (resolve: (v: unknown) => unknown) => Promise.resolve(result).then(resolve);
  return q;
}
function fakeDb(results: Record<string, unknown>) {
  return { from: vi.fn((table: string) => query(results[table])) } as never;
}

describe("pageIndex / requestTime", () => {
  it("turns ?page into a zero-based index and rejects junk", () => {
    expect(pageIndex("3")).toBe(2);
    expect(pageIndex(["2", "9"])).toBe(1);
    for (const bad of [undefined, "0", "-1", "x", "1.5", "99999"]) expect(pageIndex(bad)).toBe(0);
    expect(Math.abs(requestTime() - Date.now())).toBeLessThan(1000);
  });
});

describe("summarizeBrockfolioOverview", () => {
  it("averages sessions, ranks pages and counts modes and browsers", () => {
    const o = summarizeBrockfolioOverview(
      [
        { mode: "owner", browser: "Chrome", total_pages: 4, total_duration_sec: 100 },
        { mode: "partner", browser: null, total_pages: 1, total_duration_sec: 21 },
        { mode: "owner", browser: "Chrome", total_pages: 2, total_duration_sec: 0 },
      ],
      [
        { path: "/brockfolio/wealth", duration_sec: 10 },
        { path: "/brockfolio/wealth", duration_sec: 20 },
        { path: "/brockfolio", duration_sec: 5 },
      ],
      { sessions: 3, views: 3 },
    );
    expect(o.avgSessionDuration).toBe(40);
    expect(o.avgPagesPerSession).toBe(2.3);
    expect(o.topPages[0]).toEqual({ path: "/brockfolio/wealth", visits: 2, avgDuration: 15 });
    expect(o.byMode).toEqual([{ mode: "owner", count: 2 }, { mode: "partner", count: 1 }]);
    expect(o.byBrowser).toEqual([{ browser: "Chrome", count: 2 }, { browser: null, count: 1 }]);
    expect(summarizeBrockfolioOverview([], [], { sessions: 0, views: 0 }).avgPagesPerSession).toBe(0);
  });
});

describe("database reads", () => {
  beforeEach(() => vi.mocked(brockfolioDb).mockReturnValue(null));

  it("return empty results without a database", async () => {
    expect(await listBrockfolioSessions(0)).toEqual({ sessions: [], total: 0 });
    expect(await getBrockfolioOverview()).toBe(EMPTY_OVERVIEW);
  });

  it("map session rows", async () => {
    vi.mocked(brockfolioDb).mockReturnValue(
      fakeDb({
        brockfolio_visitor_sessions: {
          data: [
            { id: 1, session_key: "a".repeat(32), mode: "owner", email: "o@x", ip_address: "1.1.1.1", browser: "Chrome", started_at: "100", ended_at: null, total_pages: 2, total_duration_sec: 30 },
            { id: 2, session_key: "b".repeat(32), mode: "partner", email: null, ip_address: null, browser: null, started_at: 50, ended_at: "60", total_pages: 0, total_duration_sec: 0 },
          ],
          error: null,
          count: 2,
        },
      }),
    );
    const res = await listBrockfolioSessions(-1);
    expect(res.total).toBe(2);
    expect(res.sessions[0]).toMatchObject({ sessionKey: "a".repeat(32), startedAt: 100, endedAt: null });
    expect(res.sessions[1].endedAt).toBe(60);
  });

  it("aggregate the overview and survive errors", async () => {
    vi.mocked(brockfolioDb).mockReturnValue(
      fakeDb({
        brockfolio_visitor_sessions: { data: [{ mode: "owner", browser: "Safari", total_pages: 3, total_duration_sec: 60 }], error: null, count: 1 },
        brockfolio_page_views: { data: [{ path: "/brockfolio", duration_sec: 4 }], error: null, count: 1 },
      }),
    );
    const o = await getBrockfolioOverview();
    expect(o.totalSessions).toBe(1);
    expect(o.topPages).toHaveLength(1);

    vi.mocked(brockfolioDb).mockReturnValue(
      fakeDb({
        brockfolio_visitor_sessions: { data: null, error: { message: "no table" }, count: null },
        brockfolio_page_views: { data: null, error: null, count: null },
      }),
    );
    expect(await getBrockfolioOverview()).toBe(EMPTY_OVERVIEW);
    expect(await listBrockfolioSessions(0)).toEqual({ sessions: [], total: 0 });
    expect(warnOnce).toHaveBeenCalled();
  });
});
