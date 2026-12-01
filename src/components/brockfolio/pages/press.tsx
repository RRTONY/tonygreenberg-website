import Link from "next/link";
import { cn } from "@/lib/utils";
import { pressArticles, pressStats, pressSubject, pressWriters } from "@/lib/content/brockfolio/pages/press";
import { bf } from "../nav";
import { PressArticles } from "./press-client";

// The Manus app's Press & Media page (client/src/pages/Press.tsx, route "/press"). The header and
// stat cards render on the server; the searchable, sortable list is a client island (press-client.tsx)
// that receives the articles as props after the gate.

const STAT_CARD = "block h-full cursor-pointer rounded-xl border border-slate-700 bg-slate-800/50 p-4 transition-colors hover:border-cyan-500/30";

export function PressPage() {
  const s = pressStats;
  const stats = [
    { value: String(s.total), label: "Total Articles", className: "text-white" },
    { value: String(s.positive), label: "Value Creating", className: "text-emerald-400" },
    { value: String(s.negative), label: "Value Destroying", className: "text-rose-400" },
    { value: String(s.neutral), label: "Neutral", className: "text-slate-300" },
    {
      value: `${s.avgScore > 0 ? "+" : ""}${s.avgScore.toFixed(1)}`,
      label: "Avg Score",
      className: s.avgScore >= 0 ? "text-emerald-400" : "text-rose-400",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2 text-3xl font-bold text-white">Press & Media Coverage</h1>
        <p className="text-slate-400">Comprehensive analysis of {s.total} articles with value impact scoring</p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {stats.map((stat) => (
          <Link key={stat.label} href={bf("/press")} className={STAT_CARD}>
            <div className={cn("text-2xl font-bold", stat.className)}>{stat.value}</div>
            <div className="text-sm text-slate-400">{stat.label}</div>
          </Link>
        ))}
      </div>

      <PressArticles articles={pressArticles} writers={pressWriters} subject={pressSubject} />
    </div>
  );
}
