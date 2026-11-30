"use client";

import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { Area, AreaChart, ReferenceLine, ResponsiveContainer, Tooltip } from "recharts";

// The Dashboard's browser pieces: the rotating hero quote and the reputation sparkline. Quotes and
// scores arrive as props from the server page, after the gate.

type HeroQuote = { id: string; quote: string };

/** Same seeded shuffle as the app's getSessionHeroQuotes: first quote fixed, the rest per session. */
export function shuffleHeroQuotes(quotes: HeroQuote[], seed: number): HeroQuote[] {
  const lcg = (s: number) => (s * 1664525 + 1013904223) & 0xffffffff;
  const [first, ...rest] = quotes;
  const out = [...rest];
  let s = seed;
  for (let i = out.length - 1; i > 0; i--) {
    s = lcg(s);
    const j = Math.abs(s) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return first ? [first, ...out] : out;
}

function sessionSeed(): number {
  try {
    const saved = sessionStorage.getItem("brockfolio_quote_seed");
    if (saved) return Number(saved);
    const seed = Date.now();
    sessionStorage.setItem("brockfolio_quote_seed", String(seed));
    return seed;
  } catch {
    return Date.now();
  }
}

/** The app's QuoteRotator: a new quote every 8 s, order shuffled once per browser session. */
export function QuoteRotator({ quotes, author }: { quotes: HeroQuote[]; author: string }) {
  const [ordered, setOrdered] = useState(quotes);
  const [currentIndex, setCurrentIndex] = useState(0);

  // The shuffle needs sessionStorage, so it happens after hydration (the server sends the
  // unshuffled order, whose first quote is the same either way).
  useEffect(() => {
    const seed = sessionSeed();
    const id = setTimeout(() => setOrdered(shuffleHeroQuotes(quotes, seed)), 0);
    return () => clearTimeout(id);
  }, [quotes]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentIndex((prev) => (prev + 1) % ordered.length), 8000);
    return () => clearInterval(timer);
  }, [ordered.length]);

  const quote = ordered[currentIndex];
  if (!quote) return null;
  return (
    <div key={currentIndex} className="relative animate-in duration-500 fade-in slide-in-from-bottom-5">
      <Quote aria-hidden="true" className="absolute -top-1 -left-1 size-6 text-cyan-400/40" />
      <p className="pl-6 text-lg font-light text-white/90 italic md:text-xl">&ldquo;{quote.quote}&rdquo;</p>
      <p className="mt-2 pl-6 text-sm text-cyan-400/60">{author}</p>
    </div>
  );
}

type TrendPoint = { month: string; score: number; label: string };

type DotProps = { cx?: number; cy?: number; index?: number };

export const trendLabel = (_: unknown, payload: readonly { payload?: unknown }[] | undefined) =>
  (payload?.[0]?.payload as TrendPoint | undefined)?.label ?? "";
export const trendValue = (value: unknown): [string, string] => [`${value}/100`, "Score"];

/** The banner's 6-month reputation area chart, first and last points labelled with their score. */
export function ReputationTrendChart({ data }: { data: TrendPoint[] }) {
  const last = data.length - 1;
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 12 }}>
        <defs>
          <linearGradient id="crisisGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a855f7" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <Tooltip
          contentStyle={{
            background: "rgba(20,12,35,0.95)",
            border: "1px solid rgba(168,85,247,0.25)",
            borderRadius: "8px",
            fontSize: "11px",
            color: "#c4b5fd",
          }}
          labelFormatter={trendLabel}
          formatter={trendValue}
        />
        <ReferenceLine y={50} stroke="rgba(168,85,247,0.15)" strokeDasharray="3 3" />
        <Area
          type="monotone"
          dataKey="score"
          stroke="#a855f7"
          strokeWidth={2}
          fill="url(#crisisGradient)"
          dot={({ cx, cy, index }: DotProps) => {
            const edge = index === 0 ? "#34d399" : index === last ? "#c084fc" : null;
            if (edge) {
              return (
                <g key={index}>
                  <circle cx={cx} cy={cy} r={4} fill={edge} stroke="#1a1030" strokeWidth={2} />
                  <text x={cx} y={(cy ?? 0) - 10} textAnchor="middle" fill={edge} fontSize={11} fontWeight="bold">
                    {data[index ?? 0]?.score}
                  </text>
                </g>
              );
            }
            return <circle key={index} cx={cx} cy={cy} r={2.5} fill="#a855f7" stroke="#1a1030" strokeWidth={1} />;
          }}
          activeDot={{ r: 5, fill: "#a855f7", stroke: "#fff", strokeWidth: 2 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
