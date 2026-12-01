"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AlertTriangle, Clock, Shield, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  closeBrockfolioPageView,
  logBrockfolioPageView,
  reportBrockfolioExpired,
  startBrockfolioSession,
} from "@/app/brockfolio/actions";
import { appPath, PAGE_TITLES } from "./nav";

// The signed-in part of the Manus app's PasswordGate (the fixed top-right badge: mode + countdown,
// and the "Session expiring" warning in the owner's last minute) plus its useSessionTracker hook.
// The session end time now comes from the server gate (sign-in time + 20 min / 24 h); when the
// countdown reaches zero the page refreshes and the server sends the visitor to /brockfolio/expired.
// framer-motion entrances → tw-animate classes.

type Role = "owner" | "partner";

function subscribeSecond(cb: () => void) {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
}

/** Seconds left, or null during the server render (shown as --:--, as the app did before it knew). */
function useSecondsLeft(expiresAt: number): number | null {
  return useSyncExternalStore(
    subscribeSecond,
    () => Math.max(0, Math.floor((expiresAt - Date.now()) / 1000)),
    () => null,
  );
}

export function formatTime(seconds: number) {
  if (seconds >= 3600) {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${mins}m`;
  }
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function timerColor(role: Role, left: number | null) {
  if (role === "partner") return "text-violet-400";
  if (left === null) return "text-cyan-400";
  if (left <= 60) return "text-red-400";
  if (left <= 180) return "text-amber-400";
  return "text-cyan-400";
}

export function SessionBadge({ role, expiresAt }: { role: Role; expiresAt: number }) {
  const left = useSecondsLeft(expiresAt);
  const router = useRouter();
  const expiredHandled = useRef(false);
  useSessionTracker();

  useEffect(() => {
    if (left !== 0 || expiredHandled.current) return;
    expiredHandled.current = true;
    void reportBrockfolioExpired().finally(() => router.refresh());
  }, [left, router]);

  const color = timerColor(role, left);
  const lowTime = role === "owner" && left !== null && left <= 60;

  return (
    <>
      <div className="fixed top-4 right-4 z-50">
        <div
          className={cn(
            "flex animate-in items-center gap-3 rounded-full border border-white/10 bg-[#12121a]/90 px-4 py-2 backdrop-blur-xl duration-500 fade-in slide-in-from-top-5",
            lowTime && "animate-pulse",
          )}
        >
          <div className={cn("flex items-center gap-1.5", role === "owner" ? "text-cyan-400" : "text-violet-400")}>
            {role === "owner" ? <Shield className="size-4" aria-hidden="true" /> : <Users className="size-4" aria-hidden="true" />}
            <span className="text-xs font-medium">{role === "owner" ? "Owner Access" : "Partner Access"}</span>
          </div>
          <div className="h-4 w-px bg-white/20" />
          <div className="flex items-center gap-2">
            <Clock className={cn("size-4", color)} aria-hidden="true" />
            <span className={cn("font-mono text-sm font-semibold", color)} aria-label="Session time left">
              {left !== null ? formatTime(left) : "--:--"}
            </span>
          </div>
        </div>
      </div>

      {lowTime && left !== null && (
        <div className="fixed top-16 left-1/2 z-50 -translate-x-1/2 animate-in fade-in slide-in-from-top-12">
          <div role="alert" className="flex items-center gap-2 rounded-lg border border-red-500/50 bg-red-500/20 px-4 py-2 text-red-400">
            <AlertTriangle className="size-4" aria-hidden="true" />
            <span className="text-sm font-medium">Session expiring in {formatTime(left)}</span>
          </div>
        </div>
      )}
    </>
  );
}

// ─── useSessionTracker: one page view per route, closed with time spent and scroll depth ───

function useSessionTracker() {
  const pathname = usePathname();
  const started = useRef(false);
  const current = useRef<{ id: number | null; enteredAt: number; maxScroll: number } | null>(null);
  const totals = useRef({ pages: 0, start: 0 });

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    totals.current.start = Date.now();
    void startBrockfolioSession();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const depth = max > 0 ? Math.round((window.scrollY / max) * 100) : 100;
      if (current.current && depth > current.current.maxScroll) current.current.maxScroll = depth;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const view = { id: null as number | null, enteredAt: Date.now(), maxScroll: 0 };
    current.current = view;
    totals.current.pages += 1;
    const path = appPath(pathname);
    void logBrockfolioPageView(pathname, PAGE_TITLES[path] ?? path).then((r) => {
      view.id = r.id;
    });
    const close = () => {
      if (view.id === null) return;
      const id = view.id;
      view.id = null;
      void closeBrockfolioPageView(id, (Date.now() - view.enteredAt) / 1000, view.maxScroll, {
        pages: totals.current.pages,
        durationSec: (Date.now() - totals.current.start) / 1000,
      });
    };
    window.addEventListener("pagehide", close);
    return () => {
      window.removeEventListener("pagehide", close);
      close();
    };
  }, [pathname]);
}
