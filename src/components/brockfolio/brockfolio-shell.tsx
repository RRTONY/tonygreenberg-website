"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronDown, ChevronRight, Menu, Search, TrendingUp, User, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { appPath, bf, navGroupsFor } from "./nav";

// The Brockfolio app's DashboardLayout (top bar, slide-out menu, footer). In the app every page
// wrapped itself in it; here it is the (shell) layout, so the menu keeps its state between pages.
// The portfolio figures in the menu (size label, health score) come from the server as props, so
// nothing about the portfolio is written into this browser file.
// framer-motion → CSS: the backdrop fades in (animate-in fade-in duration-200), the drawer slides in
// from the left (slide-in-from-left, the app used a spring), groups open with a short fade, the health
// bar fills on open (a CSS transition on width). The footer's Privacy / Terms / Support were links to
// "#" (nowhere) in the app; they're plain text here.

export type ShellSummary = { portfolioLabel: string; healthLabel: string; healthScore: number };

export function BrockfolioShell({
  summary,
  role = "owner",
  children,
}: {
  summary: ShellSummary;
  role?: "owner" | "partner";
  children: ReactNode;
}) {
  const navGroups = navGroupsFor(role);
  const pathname = usePathname();
  const location = appPath(pathname);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(() => navGroups.map((g) => g.title));
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [healthFilled, setHealthFilled] = useState(false);

  // Close the menu on navigation (the app's useEffect on location), adjusted during render.
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsMenuOpen(false);
  }

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const t = setTimeout(() => setHealthFilled(true), 300);
    return () => {
      clearTimeout(t);
      setHealthFilled(false);
    };
  }, [isMenuOpen]);

  const toggleGroup = (title: string) =>
    setExpandedGroups((prev) => (prev.includes(title) ? prev.filter((g) => g !== title) : [...prev, title]));

  const currentTitle = navGroups.flatMap((g) => g.items).find((item) => item.href === location)?.label ?? "Dashboard";

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-mesh pointer-events-none fixed inset-0" />

      <header className="glass-card fixed top-0 right-0 left-0 z-40 rounded-none border-x-0 border-t-0">
        <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-4 md:h-16">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="-ml-2 rounded-lg p-2 transition-colors hover:bg-white/5 active:bg-white/10"
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
            >
              <Menu className="size-5 text-neon-cyan" />
            </button>

            <Link href={bf("/")} className="group flex cursor-pointer items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-lg border border-neon-cyan/30 bg-linear-to-br from-neon-cyan/20 to-neon-violet/20 transition-colors group-hover:border-neon-cyan/50">
                <TrendingUp className="size-4 text-neon-cyan" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white">Brockfolio</span>
            </Link>

            <div className="ml-3 hidden items-center gap-2 border-l border-white/10 pl-3 md:flex">
              <span className="text-sm text-white/30">/</span>
              <span className="text-sm font-medium text-neon-cyan/80">{currentTitle}</span>
            </div>
          </div>

          {/* The app's search and bell buttons did nothing when pressed; kept as they looked. */}
          <div className="flex items-center gap-1">
            <button type="button" aria-label="Search" className="hidden rounded-lg p-2 transition-colors hover:bg-white/5 md:flex">
              <Search className="size-5 text-white/50 transition-colors hover:text-neon-cyan" />
            </button>
            <button type="button" aria-label="Notifications" className="relative rounded-lg p-2 transition-colors hover:bg-white/5">
              <Bell className="size-5 text-white/50 transition-colors hover:text-neon-cyan" />
              <span className="absolute top-1.5 right-1.5 size-2 animate-pulse rounded-full bg-neon-coral" />
            </button>
            <div className="ml-1 flex size-8 items-center justify-center rounded-full border border-white/20 bg-linear-to-br from-neon-violet/30 to-neon-cyan/30">
              <User className="size-4 text-white/80" />
            </div>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 z-50 animate-in bg-black/60 backdrop-blur-sm duration-200 fade-in"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            aria-label="Brockfolio"
            className="glass-card fixed top-0 bottom-0 left-0 z-50 flex w-72 animate-in flex-col rounded-none rounded-r-2xl border-l-0 duration-300 ease-out slide-in-from-left md:w-80"
          >
            <div className="flex items-center justify-between border-b border-white/10 p-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl border border-neon-cyan/30 bg-linear-to-br from-neon-cyan/20 to-neon-violet/20">
                  <TrendingUp className="size-5 text-neon-cyan" />
                </div>
                <div>
                  <p className="font-display font-bold text-white">Brockfolio</p>
                  <p className="text-xs text-neon-cyan/60">{summary.portfolioLabel}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg p-2 transition-colors hover:bg-white/5"
                aria-label="Close menu"
              >
                <X className="size-5 text-white/50" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-2">
              {navGroups.map((group) => {
                const isExpanded = expandedGroups.includes(group.title);
                return (
                  <div key={group.title} className="mb-1">
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.title)}
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-between px-4 py-2 text-xs tracking-[0.2em] text-white/40 uppercase transition-colors hover:text-neon-cyan/80"
                    >
                      <span className="font-semibold">{group.title}</span>
                      <ChevronDown className={cn("size-4 transition-transform duration-200", isExpanded && "rotate-180")} />
                    </button>
                    {isExpanded && (
                      <div className="animate-in overflow-hidden duration-200 fade-in">
                        {group.items.map((item) => {
                          const isActive = location === item.href;
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.href}
                              href={bf(item.href)}
                              aria-current={isActive ? "page" : undefined}
                              className={cn(
                                "mx-2 flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 transition-all",
                                isActive
                                  ? "border border-neon-cyan/20 bg-linear-to-r from-neon-cyan/10 to-neon-violet/10 text-neon-cyan"
                                  : "text-white/60 hover:bg-white/5 hover:text-white",
                              )}
                            >
                              <span className={cn("transition-colors", isActive ? "text-neon-cyan" : "text-white/40")}>
                                <Icon size={18} aria-hidden="true" />
                              </span>
                              <span className="flex-1 text-sm font-medium">{item.label}</span>
                              {item.badge && (
                                <span className="rounded-full border border-neon-coral/30 bg-neon-coral/20 px-2 py-0.5 text-xs font-bold text-neon-coral">
                                  {item.badge}
                                </span>
                              )}
                              {isActive && <ChevronRight className="size-4 text-neon-cyan" />}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="border-t border-white/10 p-4">
              <div className="rounded-xl border border-white/10 bg-linear-to-br from-neon-cyan/10 to-neon-violet/10 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs tracking-[0.15em] text-white/40 uppercase">Portfolio Health</span>
                  <span className="text-xs font-semibold text-neon-cyan">{summary.healthLabel}</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-3xl font-bold text-white">{summary.healthScore}</span>
                  <span className="text-sm text-white/40">/100</span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-neon-cyan to-neon-violet transition-[width] duration-1000"
                    style={{ width: healthFilled ? `${summary.healthScore}%` : "0%" }}
                  />
                </div>
              </div>
            </div>
          </nav>
        </>
      )}

      <main className="relative z-10 min-h-screen pt-14 md:pt-16">
        <div className="mx-auto max-w-[1600px] p-4 md:p-6 lg:p-8">{children}</div>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-black/20 px-4 py-4 backdrop-blur-sm md:px-8">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-3 md:flex-row">
          <p className="text-xs text-white/30">© 2025 Brockfolio™. All Rights Reserved.</p>
          <div className="flex items-center gap-4 md:gap-6">
            <span className="text-xs text-white/30">Privacy</span>
            <span className="text-xs text-white/30">Terms</span>
            <span className="text-xs text-white/30">Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
