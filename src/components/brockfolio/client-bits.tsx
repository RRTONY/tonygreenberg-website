"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

// Small browser-only pieces several Brockfolio pages share. They hold no portfolio data: every
// figure arrives as a prop from a Server Component, after the gate.

/** The app's AnimatedCounter: counts from 0 up to `value` in 60 steps over 2 s. */
export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(decimals > 0 ? Math.floor(current * 10 ** decimals) / 10 ** decimals : Math.floor(current));
      }
    }, 2000 / steps);
    return () => clearInterval(timer);
  }, [value, decimals]);

  return (
    <span>
      {prefix}
      {count.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/**
 * A whole card that navigates on click (the app's `onClick={() => location.href = ...}` cards),
 * for cards that also hold a real link inside, so they can't be one <a>. Keyboard users get the
 * inner link; the card itself is a pointer convenience.
 */
export function ClickableCard({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const router = useRouter();
  return (
    <div className={className} onClick={() => router.push(href)}>
      {children}
    </div>
  );
}
