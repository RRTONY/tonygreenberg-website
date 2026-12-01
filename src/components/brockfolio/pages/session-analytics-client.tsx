"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Ban, ChevronDown, ChevronUp, Clock, Globe, Layers, Loader2, Monitor, MousePointerClick, RefreshCw, ShieldOff } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  getBrockfolioSessionPages,
  listBrockfolioBlockedIps,
  unblockBrockfolioIp,
  type BlockedIp,
  type BrockfolioPageViewRow,
} from "@/app/brockfolio/actions";
import type { BrockfolioSessionRow } from "@/lib/brockfolio/session-analytics";
import { cn } from "@/lib/utils";
import { Button } from "../ui";

// Session Analytics' browser pieces (the app's SessionRow, charts, Refresh and BlockedIPsPanel).
// Sessions and the overview come from the server page as props; a row's page list and the blocked-IP
// list are fetched through owner-checked server actions (actions.ts).

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins < 60) return `${mins}m ${secs}s`;
  const hrs = Math.floor(mins / 60);
  return `${hrs}h ${mins % 60}m`;
}

export function formatTime(ms: number): string {
  return new Date(ms).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
}

export function timeAgo(ms: number, now: number): string {
  const mins = Math.floor((now - ms) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

const TOOLTIP_STYLE = { backgroundColor: "#1a1a2e", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "8px", color: "#fff" };

export const topPagesTooltip = (value: unknown, name: unknown): [string, string] => [
  name === "visits" ? `${value} visits` : `${value}s avg`,
  name === "visits" ? "Visits" : "Avg Time",
];

export function RefreshButton() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <Button
      variant="outline"
      onClick={() => startTransition(() => router.refresh())}
      disabled={pending}
      className="border-white/20 text-white/70 hover:bg-white/10"
    >
      {pending ? <Loader2 aria-hidden="true" className="mr-2 size-4 animate-spin" /> : <RefreshCw aria-hidden="true" className="mr-2 size-4" />}
      Refresh
    </Button>
  );
}

export function TopPagesChart({ data }: { data: { name: string; visits: number; avgTime: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical" margin={{ left: 80 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
        <XAxis type="number" stroke="rgba(255,255,255,0.3)" fontSize={11} />
        <YAxis type="category" dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={11} width={75} tick={{ fill: "rgba(255,255,255,0.6)" }} />
        <Tooltip contentStyle={TOOLTIP_STYLE} formatter={topPagesTooltip} />
        <Bar dataKey="visits" fill="#00e5ff" radius={[0, 4, 4, 0]} opacity={0.8} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function SlicePie({ data }: { data: { name: string; value: number; color: string }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={25} outerRadius={45} dataKey="value">
          {data.map((entry, i) => (
            <Cell key={`${entry.name}-${i}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip contentStyle={TOOLTIP_STYLE} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function SessionRow({ session, now }: { session: BrockfolioSessionRow; now: number }) {
  const [expanded, setExpanded] = useState(false);
  const [pages, setPages] = useState<BrockfolioPageViewRow[] | null>(null);
  const [loading, startLoading] = useTransition();
  const isActive = !session.endedAt;

  const toggle = () => {
    const next = !expanded;
    setExpanded(next);
    if (next && pages === null) startLoading(async () => setPages(await getBrockfolioSessionPages(session.sessionKey)));
  };

  return (
    <div className="overflow-hidden rounded-lg border border-white/10">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={expanded}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-white/5"
      >
        <div className="flex min-w-0 items-center gap-4">
          <div className={cn("size-3 shrink-0 rounded-full", isActive ? "animate-pulse bg-emerald-400" : "bg-white/20")} />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "rounded px-2 py-0.5 text-xs font-bold tracking-wider uppercase",
                  session.mode === "owner" ? "bg-cyan-500/20 text-cyan-400" : "bg-violet-500/20 text-violet-400",
                )}
              >
                {session.mode}
              </span>
              <span className="text-sm text-white/70">{formatTime(session.startedAt)}</span>
              {isActive && <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-400">LIVE</span>}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-white/50">
              {session.email && <span className="truncate">{session.email}</span>}
              <span className="flex items-center gap-1">
                <Monitor aria-hidden="true" className="size-3" />
                {session.browser || "Unknown"}
              </span>
              <span className="flex items-center gap-1">
                <Globe aria-hidden="true" className="size-3" />
                {session.ipAddress || "—"}
              </span>
              <span className="flex items-center gap-1">
                <Layers aria-hidden="true" className="size-3" />
                {session.totalPages} pages
              </span>
              <span className="flex items-center gap-1">
                <Clock aria-hidden="true" className="size-3" />
                {session.totalDurationSec > 0 ? formatDuration(session.totalDurationSec) : isActive ? "ongoing" : "—"}
              </span>
            </div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="text-xs text-white/40">{timeAgo(session.startedAt, now)}</span>
          {expanded ? <ChevronUp aria-hidden="true" className="size-4 text-white/40" /> : <ChevronDown aria-hidden="true" className="size-4 text-white/40" />}
        </div>
      </button>

      {expanded && (
        <div className="animate-in border-t border-white/10 px-5 pb-4 duration-200 fade-in slide-in-from-top-1">
          <div className="mt-3 mb-2 text-xs tracking-wider text-white/40 uppercase">Navigation Path</div>
          {loading || pages === null ? (
            <div className="flex items-center gap-2 py-2 text-sm text-white/50">
              <Loader2 aria-label="Loading pages" className="size-4 animate-spin" />
            </div>
          ) : pages.length > 0 ? (
            <div className="space-y-1">
              {pages.map((pv, idx) => (
                <div key={pv.id} className="flex items-center gap-3 rounded bg-white/5 px-3 py-2">
                  <span className="w-6 text-right font-mono text-xs text-white/30">{idx + 1}.</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-white">{pv.page_title || pv.path}</span>
                      <span className="font-mono text-xs break-all text-white/30">{pv.path}</span>
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-3 text-xs text-white/40">
                      <span>{formatTime(Number(pv.entered_at))}</span>
                      <span className="flex items-center gap-1">
                        <Clock aria-hidden="true" className="size-3" />
                        {pv.duration_sec > 0 ? formatDuration(pv.duration_sec) : pv.left_at ? "< 1s" : "still viewing"}
                      </span>
                      {(pv.scroll_depth ?? 0) > 0 && (
                        <span className="flex items-center gap-1">
                          <MousePointerClick aria-hidden="true" className="size-3" />
                          {pv.scroll_depth}% scrolled
                        </span>
                      )}
                    </div>
                  </div>
                  {idx < pages.length - 1 && <ArrowRight aria-hidden="true" className="size-3 text-white/20" />}
                </div>
              ))}
            </div>
          ) : (
            <div className="py-2 text-sm text-white/50">No page views recorded</div>
          )}
        </div>
      )}
    </div>
  );
}

export function BlockedIPsPanel({ initial }: { initial: BlockedIp[] }) {
  const [blocked, setBlocked] = useState(initial);
  const [busyIp, setBusyIp] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const unblock = (ip: string) => {
    setBusyIp(ip);
    startTransition(async () => {
      await unblockBrockfolioIp(ip);
      setBlocked(await listBrockfolioBlockedIps());
      setBusyIp(null);
    });
  };

  if (blocked.length === 0) {
    return (
      <div className="py-8 text-center">
        <ShieldOff aria-hidden="true" className="mx-auto mb-3 size-10 text-emerald-400/40" />
        <p className="text-sm text-white/50">No blocked IPs yet.</p>
        <p className="mt-1 text-xs text-white/30">IPs are automatically blocked after 5 wrong share-link passwords.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="mb-2 text-sm text-white/40">
        {blocked.length} blocked IP{blocked.length !== 1 ? "s" : ""}
      </div>
      {blocked.map((ip) => (
        <div key={ip.ip} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/10 bg-red-950/20 px-4 py-3">
          <div className="flex items-center gap-3">
            <Ban aria-hidden="true" className="size-4 text-red-400" />
            <div>
              <div className="font-mono text-sm text-white/80">{ip.ip}</div>
              <div className="text-xs text-white/40">
                {ip.attempts} wrong passwords
                {ip.blockedAt
                  ? ` · Blocked ${new Date(ip.blockedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}`
                  : ""}
              </div>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-emerald-500/30 text-xs text-emerald-400 hover:bg-emerald-500/10"
            onClick={() => unblock(ip.ip)}
            disabled={busyIp !== null}
          >
            {busyIp === ip.ip && <Loader2 aria-hidden="true" className="size-3 animate-spin" />}
            Unblock
          </Button>
        </div>
      ))}
    </div>
  );
}
