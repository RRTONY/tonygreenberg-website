"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "../motion";

// The two pieces of the Intro page that need the browser. Their figures arrive as props from the
// server page, after the gate.

const COLOR_CLASSES: Record<string, string> = {
  cyan: "text-cyan-400",
  violet: "text-violet-400",
  coral: "text-rose-400",
  gold: "text-amber-400",
  green: "text-emerald-400",
};

/** The app's ImpactNumber: waits `delay` seconds, then counts up to `value` over 2.5 s. */
export function ImpactNumber({
  value,
  prefix = "",
  suffix = "",
  label,
  sublabel,
  delay = 0,
  color = "cyan",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sublabel?: string;
  delay?: number;
  color?: string;
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay * 1000);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!isVisible) return;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current * 10) / 10);
      }
    }, 2500 / steps);
    return () => clearInterval(timer);
  }, [value, isVisible]);

  return (
    <div className={cn("text-center", isVisible ? "animate-in duration-800 ease-out fade-in zoom-in-80 slide-in-from-bottom-10" : "opacity-0")}>
      <p className={cn("font-display text-5xl font-bold tracking-tight md:text-7xl", COLOR_CLASSES[color])}>
        {prefix}
        {count.toLocaleString()}
        {suffix}
      </p>
      <p className="mt-2 text-lg font-medium text-white/80">{label}</p>
      {sublabel && <p className="mt-1 text-sm text-white/40">{sublabel}</p>}
    </div>
  );
}

/**
 * The hero's scroll effect (framer's useScroll + useTransform): over the first 20% of the page's
 * scroll the hero fades from 1 to 0 and shrinks from 1 to 0.8.
 */
export function HeroFade({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max / 0.2) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const p = reduced ? 0 : progress;
  return (
    <section ref={ref} className={className} style={{ opacity: 1 - p, transform: `scale(${1 - 0.2 * p})` }}>
      {children}
    </section>
  );
}
