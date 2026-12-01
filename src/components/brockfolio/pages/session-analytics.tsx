import Link from "next/link";
import { Activity, Ban, Clock, Eye, Layers, User, type LucideIcon } from "lucide-react";
import type { BlockedIp } from "@/app/brockfolio/actions";
import type { BrockfolioOverview, BrockfolioSessionsPage } from "@/lib/brockfolio/session-analytics";
import { cn } from "@/lib/utils";
import { bf } from "../nav";
import { Button } from "../ui";
import { BlockedIPsPanel, formatDuration, RefreshButton, SessionRow, SlicePie, TopPagesChart } from "./session-analytics-client";

// The Manus app's Session Analytics page (client/src/pages/SessionAnalytics.tsx), owner only. The
// sessions and overview are read on the server (src/lib/brockfolio/session-analytics.ts) after the
// gate confirmed the owner; Refresh re-runs that read (router.refresh), pagination is ?page=N.
// Changes: the "IP Rate Limiting" card now describes what the table does here (wrong share-link
// passwords, 5 per IP; the app capped the shared partner password at 2 sessions per IP, which named
// accounts replaced). Site map links go to the /brockfolio pages. Loading placeholders are gone
// because the data arrives with the page.

const MODE_COLORS: Record<string, string> = { owner: "#00e5ff", partner: "#a855f7" };
const BROWSER_COLORS: Record<string, string> = {
  Chrome: "#4285F4",
  Firefox: "#FF7139",
  Safari: "#006CFF",
  Edge: "#0078D7",
  Unknown: "#6B7280",
};

const SITE_MAP: { section: string; color: string; pages: { name: string; path: string }[] }[] = [
  {
    section: "Overview",
    color: "text-cyan-400",
    pages: [
      { name: "Intro Gate", path: "/" },
      { name: "Portfolio Overview", path: "/dashboard" },
      { name: "Command Center", path: "/command" },
    ],
  },
  {
    section: "Intelligence",
    color: "text-violet-400",
    pages: [
      { name: "Reputation", path: "/reputation" },
      { name: "Reputation Economics", path: "/reputation-economics" },
      { name: "Risk Assessment", path: "/risk" },
      { name: "Press & Media", path: "/press" },
    ],
  },
  {
    section: "Portfolio",
    color: "text-emerald-400",
    pages: [
      { name: "Portfolio Detail", path: "/portfolio" },
      { name: "Investment Lifecycle", path: "/investment-life" },
      { name: "Real Estate", path: "/real-estate" },
      { name: "Benchmarks", path: "/benchmarks" },
      { name: "Optimization", path: "/optimization" },
    ],
  },
  {
    section: "Impact",
    color: "text-amber-400",
    pages: [
      { name: "Impact Dashboard", path: "/impact" },
      { name: "Impact Measurement", path: "/impact-measurement" },
      { name: "Value Impact", path: "/value-impact" },
      { name: "Social Impact", path: "/social-impact" },
    ],
  },
  {
    section: "Finance",
    color: "text-rose-400",
    pages: [
      { name: "Wealth Overview", path: "/wealth" },
      { name: "Tax Management", path: "/tax" },
      { name: "DAF Management", path: "/daf" },
    ],
  },
  {
    section: "Operations",
    color: "text-sky-400",
    pages: [
      { name: "Deadlines", path: "/deadlines" },
      { name: "Compliance", path: "/compliance" },
      { name: "Documents", path: "/documents" },
      { name: "Reports", path: "/reports" },
    ],
  },
  {
    section: "Admin",
    color: "text-white/70",
    pages: [
      { name: "Analytics", path: "/analytics" },
      { name: "Session Analytics", path: "/session-analytics" },
      { name: "Data Entry", path: "/add" },
      { name: "Methodology", path: "/methodology" },
      { name: "Settings", path: "/settings" },
    ],
  },
];

const CARD_COLORS = ["text-cyan-400", "text-violet-400", "text-emerald-400", "text-amber-400"];

function Legend({ items, className }: { items: { name: string; value: number; color: string }[]; className?: string }) {
  return (
    <div className={cn("mt-2 flex justify-center", className)}>
      {items.map((m, i) => (
        <div key={`${m.name}-${i}`} className="flex items-center gap-1.5 text-xs">
          <div className="size-2 rounded-full" style={{ backgroundColor: m.color }} />
          <span className="text-white/60">
            {m.name}: {m.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function PieCard({ title, data, legendClass }: { title: string; data: { name: string; value: number; color: string }[]; legendClass: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <h3 className="mb-3 text-sm font-semibold tracking-wider text-white/70 uppercase">{title}</h3>
      {data.length > 0 ? (
        <div className="h-28">
          <SlicePie data={data} />
        </div>
      ) : (
        <div className="flex h-28 items-center justify-center text-sm text-white/40">No data</div>
      )}
      <Legend items={data} className={legendClass} />
    </div>
  );
}

export function topPagesRows(overview: BrockfolioOverview) {
  return overview.topPages.slice(0, 10).map((p) => ({
    name: p.path === "/brockfolio" ? "Intro" : p.path.replace("/brockfolio/", "").replace(/-/g, " "),
    visits: p.visits,
    avgTime: Math.round(p.avgDuration),
  }));
}

export function SessionAnalyticsPage({
  overview,
  sessions,
  page,
  perPage,
  blocked,
  now,
}: {
  overview: BrockfolioOverview;
  sessions: BrockfolioSessionsPage;
  page: number;
  perPage: number;
  blocked: BlockedIp[];
  now: number;
}) {
  const topPages = topPagesRows(overview);
  const modeData = overview.byMode.map((m) => ({
    name: m.mode === "owner" ? "Owner" : "Partner",
    value: m.count,
    color: MODE_COLORS[m.mode] ?? "#6B7280",
  }));
  const browserData = overview.byBrowser.map((b) => ({
    name: b.browser || "Unknown",
    value: b.count,
    color: BROWSER_COLORS[b.browser || "Unknown"] ?? "#6B7280",
  }));
  const cards: { label: string; value: string | number; icon: LucideIcon }[] = [
    { label: "Total Sessions", value: overview.totalSessions || "—", icon: User },
    { label: "Total Page Views", value: overview.totalPageViews || "—", icon: Eye },
    { label: "Avg Session Duration", value: overview.avgSessionDuration ? formatDuration(overview.avgSessionDuration) : "—", icon: Clock },
    { label: "Avg Pages / Session", value: overview.avgPagesPerSession || "—", icon: Layers },
  ];
  const pageCount = Math.ceil(sessions.total / perPage);

  return (
    <div className="space-y-8">
      <div className="animate-in duration-500 fade-in slide-in-from-top-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-white">Session Analytics</h1>
            <p className="mt-2 text-white/60">Track every visitor session — pages viewed, time spent, and navigation paths</p>
          </div>
          <RefreshButton />
        </div>
      </div>

      <div className="grid animate-in grid-cols-1 gap-4 delay-100 fill-mode-both fade-in slide-in-from-bottom-5 md:grid-cols-4">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs tracking-wider text-white/50 uppercase">{card.label}</span>
                <Icon aria-hidden="true" className={cn("size-5 opacity-60", CARD_COLORS[i])} />
              </div>
              <div className={cn("text-3xl font-bold", CARD_COLORS[i])}>{card.value}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="animate-in rounded-xl border border-white/10 bg-white/5 p-6 delay-200 fill-mode-both fade-in slide-in-from-bottom-5 lg:col-span-2">
          <h3 className="mb-4 font-serif text-lg font-semibold text-white">Most Visited Pages</h3>
          {topPages.length > 0 ? (
            <div className="h-64">
              <TopPagesChart data={topPages} />
            </div>
          ) : (
            <div className="flex h-64 items-center justify-center text-white/40">No page view data yet</div>
          )}
        </div>
        <div className="animate-in space-y-6 delay-300 fill-mode-both fade-in slide-in-from-bottom-5">
          <PieCard title="By Access Mode" data={modeData} legendClass="gap-4" />
          <PieCard title="By Browser" data={browserData} legendClass="flex-wrap gap-3" />
        </div>
      </div>

      <div className="animate-in delay-400 fill-mode-both fade-in slide-in-from-bottom-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-white">Recent Sessions</h2>
          <span className="text-sm text-white/40">{sessions.total} total sessions</span>
        </div>

        {sessions.sessions.length > 0 ? (
          <div className="space-y-3">
            {sessions.sessions.map((s) => (
              <SessionRow key={s.id} session={s} now={now} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-white/10 bg-white/5 p-12 text-center">
            <Activity aria-hidden="true" className="mx-auto mb-4 size-12 text-white/20" />
            <h3 className="text-lg font-semibold text-white/60">No Sessions Yet</h3>
            <p className="mx-auto mt-2 max-w-md text-white/40">
              Session tracking is now active. When visitors access the platform, their page views and navigation paths will appear here.
            </p>
          </div>
        )}

        {sessions.total > perPage && (
          <div className="mt-6 flex justify-center gap-3">
            {page > 0 ? (
              <Button asChild variant="outline" size="sm" className="border-white/20 text-white/70">
                <Link href={`${bf("/session-analytics")}?page=${page}`}>Previous</Link>
              </Button>
            ) : (
              <Button variant="outline" size="sm" disabled className="border-white/20 text-white/70">
                Previous
              </Button>
            )}
            <span className="flex items-center text-sm text-white/50">
              Page {page + 1} of {pageCount}
            </span>
            {page + 1 < pageCount ? (
              <Button asChild variant="outline" size="sm" className="border-white/20 text-white/70">
                <Link href={`${bf("/session-analytics")}?page=${page + 2}`}>Next</Link>
              </Button>
            ) : (
              <Button variant="outline" size="sm" disabled className="border-white/20 text-white/70">
                Next
              </Button>
            )}
          </div>
        )}
      </div>

      <div className="animate-in rounded-xl border border-white/10 bg-white/5 p-6 delay-500 fill-mode-both fade-in slide-in-from-bottom-5">
        <h2 className="mb-4 font-serif text-xl font-semibold text-white">Site Map</h2>
        <p className="mb-6 text-sm text-white/50">All 26 pages in the Brockfolio platform, organized by section.</p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {SITE_MAP.map((group) => (
            <div key={group.section}>
              <h4 className={cn("mb-3 text-xs font-bold tracking-wider uppercase", group.color)}>{group.section}</h4>
              <div className="space-y-1.5">
                {group.pages.map((p) => (
                  <Link
                    key={p.path}
                    href={bf(p.path)}
                    className="block rounded px-2 py-1 text-sm text-white/60 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {p.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="animate-in rounded-xl border border-red-500/20 bg-white/5 p-6 delay-600 fill-mode-both fade-in slide-in-from-bottom-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-red-500/20">
            <Ban aria-hidden="true" className="size-5 text-red-400" />
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-white">IP Rate Limiting</h2>
            <p className="text-sm text-white/50">5 wrong share-link passwords block an IP. Blocked IPs shown below.</p>
          </div>
        </div>
        <BlockedIPsPanel initial={blocked} />
      </div>
    </div>
  );
}

/** Shown to a partner: Session Analytics is owner only. */
export function SessionAnalyticsOwnerOnly() {
  return (
    <div className="flex h-96 items-center justify-center">
      <div className="text-center">
        <Activity aria-hidden="true" className="mx-auto mb-4 size-12 text-white/20" />
        <h1 className="text-xl font-semibold text-white/60">Owner Access Required</h1>
        <p className="mt-2 text-white/40">Session analytics is only available to the owner.</p>
      </div>
    </div>
  );
}
