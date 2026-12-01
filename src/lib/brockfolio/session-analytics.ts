import "server-only";
import { brockfolioDb, warnOnce } from "./store";

// Session Analytics reads (the Manus app's analyticsRouter.getSessions / getOverview), for the
// owner-only /brockfolio/session-analytics page. The page calls these only after
// requireBrockfolioAccess() returned the owner. Without the 0012 migration (or Supabase) they return
// empty results, and the page shows its "No Sessions Yet" state, as the app did with no data.

export type BrockfolioSessionRow = {
  id: number;
  sessionKey: string;
  mode: "owner" | "partner";
  email: string | null;
  ipAddress: string | null;
  browser: string | null;
  startedAt: number;
  endedAt: number | null;
  totalPages: number;
  totalDurationSec: number;
};

export type BrockfolioSessionsPage = { sessions: BrockfolioSessionRow[]; total: number };

export type BrockfolioOverview = {
  totalSessions: number;
  totalPageViews: number;
  avgSessionDuration: number;
  avgPagesPerSession: number;
  topPages: { path: string; visits: number; avgDuration: number }[];
  byMode: { mode: string; count: number }[];
  byBrowser: { browser: string | null; count: number }[];
};

export const SESSIONS_PER_PAGE = 20;
// How many rows the overview aggregates (Supabase has no GROUP BY through the client).
const OVERVIEW_ROW_LIMIT = 10000;

/** "?page=3" → 2 (zero-based); anything else → 0. */
export function pageIndex(raw: string | string[] | undefined): number {
  const n = Number(Array.isArray(raw) ? raw[0] : raw);
  return Number.isInteger(n) && n >= 1 && n <= 10000 ? n - 1 : 0;
}

/** Request time for "5m ago" labels (read in the route, outside render). */
export function requestTime(): number {
  return Date.now();
}

export const EMPTY_OVERVIEW: BrockfolioOverview = {
  totalSessions: 0,
  totalPageViews: 0,
  avgSessionDuration: 0,
  avgPagesPerSession: 0,
  topPages: [],
  byMode: [],
  byBrowser: [],
};

type SessionDbRow = {
  id: number;
  session_key: string;
  mode: "owner" | "partner";
  email: string | null;
  ip_address: string | null;
  browser: string | null;
  started_at: number;
  ended_at: number | null;
  total_pages: number;
  total_duration_sec: number;
};

export async function listBrockfolioSessions(page: number): Promise<BrockfolioSessionsPage> {
  const db = brockfolioDb();
  if (!db) return { sessions: [], total: 0 };
  const from = Math.max(0, page) * SESSIONS_PER_PAGE;
  const { data, error, count } = await db
    .from("brockfolio_visitor_sessions")
    .select("id, session_key, mode, email, ip_address, browser, started_at, ended_at, total_pages, total_duration_sec", {
      count: "exact",
    })
    .order("started_at", { ascending: false })
    .range(from, from + SESSIONS_PER_PAGE - 1);
  if (error) {
    warnOnce("list sessions", error);
    return { sessions: [], total: 0 };
  }
  return {
    total: count ?? 0,
    sessions: ((data ?? []) as SessionDbRow[]).map((r) => ({
      id: r.id,
      sessionKey: r.session_key,
      mode: r.mode,
      email: r.email,
      ipAddress: r.ip_address,
      browser: r.browser,
      startedAt: Number(r.started_at),
      endedAt: r.ended_at == null ? null : Number(r.ended_at),
      totalPages: r.total_pages,
      totalDurationSec: r.total_duration_sec,
    })),
  };
}

/** Pure aggregation, kept apart so it can be tested without a database. */
export function summarizeBrockfolioOverview(
  sessions: { mode: string; browser: string | null; total_pages: number; total_duration_sec: number }[],
  views: { path: string; duration_sec: number }[],
  totals: { sessions: number; views: number },
): BrockfolioOverview {
  const n = sessions.length;
  const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
  const countBy = <K extends string | null>(keys: K[]) => {
    const m = new Map<K, number>();
    for (const k of keys) m.set(k, (m.get(k) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  };
  const byPath = new Map<string, number[]>();
  for (const v of views) byPath.set(v.path, [...(byPath.get(v.path) ?? []), v.duration_sec]);
  return {
    totalSessions: totals.sessions,
    totalPageViews: totals.views,
    avgSessionDuration: Math.round(avg(sessions.map((s) => s.total_duration_sec))),
    avgPagesPerSession: n ? Math.round(avg(sessions.map((s) => s.total_pages)) * 10) / 10 : 0,
    topPages: [...byPath.entries()]
      .map(([path, durations]) => ({ path, visits: durations.length, avgDuration: avg(durations) }))
      .sort((a, b) => b.visits - a.visits),
    byMode: countBy(sessions.map((s) => s.mode)).map(([mode, count]) => ({ mode: mode as string, count })),
    byBrowser: countBy(sessions.map((s) => s.browser)).map(([browser, count]) => ({ browser, count })),
  };
}

export async function getBrockfolioOverview(): Promise<BrockfolioOverview> {
  const db = brockfolioDb();
  if (!db) return EMPTY_OVERVIEW;
  const [sessions, views] = await Promise.all([
    db
      .from("brockfolio_visitor_sessions")
      .select("mode, browser, total_pages, total_duration_sec", { count: "exact" })
      .order("started_at", { ascending: false })
      .limit(OVERVIEW_ROW_LIMIT),
    db
      .from("brockfolio_page_views")
      .select("path, duration_sec", { count: "exact" })
      .order("entered_at", { ascending: false })
      .limit(OVERVIEW_ROW_LIMIT),
  ]);
  if (sessions.error || views.error) {
    warnOnce("session overview", sessions.error ?? views.error);
    return EMPTY_OVERVIEW;
  }
  return summarizeBrockfolioOverview(sessions.data ?? [], views.data ?? [], {
    sessions: sessions.count ?? 0,
    views: views.count ?? 0,
  });
}
