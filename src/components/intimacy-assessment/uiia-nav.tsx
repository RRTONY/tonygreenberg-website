"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Menu, X } from "lucide-react";
import { UiiaNavMark } from "@/components/intimacy-assessment/uiia-logo";
import { ia, uiiaNavLinks } from "@/lib/content/intimacy-assessment/nav";

// Ported from the UIIA app's client/src/components/Navigation.tsx (2026-12-01): the fixed, blurred top bar
// with the UIIA mark, the four section links, and links to TonyGreenberg.com and ImpactSoul.
// Changes: framer-motion is gone (the sliding active pill is a plain highlighted box, the mobile menu
// fades in with tw-animate); the menu button has a label and aria-expanded; the menu closes when the page
// changes. "TonyGreenberg.com" now opens this site's home in the same tab: the app sat on a Manus domain
// and opened tonygreenberg.com in a new tab, which would now be a second copy of the same site.

const EXTERNAL = "https://impactsoul.is";

export function UiiaNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
  }

  return (
    <nav className="fixed top-0 right-0 left-0 z-50" aria-label="Intimacy Assessment">
      <div className="absolute inset-0 border-b border-[oklch(0.28_0.04_265)] bg-[oklch(0.13_0.025_265/0.85)] backdrop-blur-xl" />
      <div className="relative container flex h-16 items-center justify-between">
        <Link href={ia("/")} className="group flex items-center gap-3">
          <div className="relative size-8">
            <UiiaNavMark />
          </div>
          <span className="font-display text-sm font-semibold tracking-wider text-foreground transition-colors group-hover:text-uiia-cyan">
            UIIA
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {uiiaNavLinks.map((link) => {
            const active = pathname === ia(link.href);
            return (
              <Link
                key={link.href}
                href={ia(link.href)}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "relative rounded-md px-4 py-2 text-sm font-medium text-uiia-cyan transition-all duration-300"
                    : "relative rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-foreground"
                }
              >
                {active && (
                  <span className="absolute inset-0 rounded-md border border-[oklch(0.82_0.15_192/0.2)] bg-[oklch(0.82_0.15_192/0.08)]" />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
          <div className="mx-2 h-6 w-px bg-border" />
          <Link
            href="/"
            className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-uiia-coral"
          >
            TonyGreenberg.com
          </Link>
          <a
            href={EXTERNAL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-uiia-phosphor"
          >
            ImpactSoul
            <ExternalLink aria-hidden="true" className="size-3" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="relative flex size-10 items-center justify-center text-foreground md:hidden"
        >
          {mobileOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="absolute top-16 right-0 left-0 animate-in border-b border-border bg-[oklch(0.15_0.025_265/0.98)] backdrop-blur-xl duration-200 fade-in slide-in-from-top-[10px] md:hidden">
          <div className="container flex flex-col gap-1 py-4">
            {uiiaNavLinks.map((link) => {
              const active = pathname === ia(link.href);
              return (
                <Link
                  key={link.href}
                  href={ia(link.href)}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "rounded-md bg-[oklch(0.82_0.15_192/0.08)] px-4 py-3 text-sm font-medium text-uiia-cyan transition-colors"
                      : "rounded-md px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="my-2 h-px bg-border" />
            <Link
              href="/"
              className="flex items-center gap-1.5 px-4 py-3 text-sm text-muted-foreground transition-colors hover:text-uiia-coral"
            >
              TonyGreenberg.com
            </Link>
            <a
              href={EXTERNAL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-4 py-3 text-sm text-muted-foreground transition-colors hover:text-uiia-phosphor"
            >
              ImpactSoul.is
              <ExternalLink aria-hidden="true" className="size-3" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
