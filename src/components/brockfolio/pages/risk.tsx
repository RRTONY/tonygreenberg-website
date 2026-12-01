import Link from "next/link";
import { AlertTriangle, FileText, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { riskCategories, riskLockedSections, riskOverall, riskSummary } from "@/lib/content/brockfolio/pages/risk";
import { bf } from "../nav";
import { ToastButton } from "./risk-client";

// The Manus app's Risk Assessment page (client/src/pages/Risk.tsx, route "/risk", its "teaser"
// version) as a Server Component. The "Full Report" and "Unlock" buttons only showed a notice in the
// app; they still do (risk-client.tsx). framer-motion → CSS: the score card and gauges fade up with
// the app's 0.05 s stagger. The header font was an inline Playfair style; here it's font-serif
// (the same Playfair Display in brockfolio.css). Readability fix: the app drew the h1 in navy #181D45 on
// the dark page background (near invisible); it uses the foreground color here.

const GAUGE_DELAYS = ["delay-100", "delay-150", "delay-200", "delay-250", "delay-300", "delay-350"];

export function riskColor(s: number): string {
  if (s <= 3) return "text-emerald-500";
  if (s <= 6) return "text-amber-500";
  return "text-rose-500";
}

export function riskLabel(s: number): string {
  if (s <= 3) return "Low";
  if (s <= 6) return "Moderate";
  return "High";
}

function RiskGauge({ score, label }: { score: number; label: string }) {
  const color = riskColor(score);
  return (
    <div className="text-center">
      <div className="relative mx-auto mb-2 size-24">
        <svg aria-hidden="true" className="size-full -rotate-90">
          <circle cx="48" cy="48" r="40" fill="none" stroke="#E8E4DF" strokeWidth="8" />
          <circle
            cx="48"
            cy="48"
            r="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={`${(score / 10) * 251.2} 251.2`}
            className={color}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("text-2xl font-bold", color)}>{score}</span>
          <span className="text-xs text-[#926F89]">/10</span>
        </div>
      </div>
      <p className="text-sm font-medium text-[#181D45]">{label}</p>
      <p className={cn("text-xs", color)}>{riskLabel(score)}</p>
    </div>
  );
}

const LOCKED_MESSAGE = "Full access available after engagement";

function LockedSection({ title, description }: { title: string; description: string }) {
  return (
    <div className="relative min-h-[200px] overflow-hidden rounded-2xl border border-[#E8E4DF] bg-linear-to-br from-[#F8F6F3] to-white p-6">
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/70 p-6 backdrop-blur-sm">
        <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#5670A3]/10">
          <Lock aria-hidden="true" className="size-5 text-[#5670A3]" />
        </div>
        <h3 className="mb-1 text-center text-base font-semibold text-[#181D45]">{title}</h3>
        <p className="mb-3 max-w-xs text-center text-sm text-[#926F89]">{description}</p>
        <ToastButton message={LOCKED_MESSAGE} size="sm" className="bg-linear-to-r from-[#5670A3] to-[#181D45] text-white hover:opacity-90">
          <Lock aria-hidden="true" className="mr-1 size-3" />
          Unlock
        </ToastButton>
      </div>
      <div aria-hidden="true" className="pointer-events-none opacity-20 select-none">
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-16 rounded-lg bg-[#E8E4DF]" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function RiskPage() {
  const o = riskOverall;
  return (
    <div className="space-y-6 select-none">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground md:text-3xl">Risk Assessment</h1>
          <p className="mt-1 text-[#926F89]">Portfolio-wide risk analysis and mitigation strategies</p>
        </div>
        <ToastButton message="Full report available after engagement" className="self-start bg-linear-to-r from-[#5670A3] to-[#181D45] text-white md:self-auto">
          <FileText aria-hidden="true" className="mr-2 size-4" />
          Full Report
        </ToastButton>
      </div>

      <Link href={bf("/risk")} className="block">
        <div className="animate-in cursor-pointer rounded-2xl bg-linear-to-br from-[#181D45] via-[#5670A3] to-[#926F89] p-6 text-white transition-colors duration-500 fade-in slide-in-from-bottom-5 hover:border-cyan-500/30 md:p-8">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
            <div>
              <p className="mb-2 text-sm tracking-widest text-[#D9C0B9] uppercase">Overall Portfolio Risk</p>
              <div className="mb-4 flex items-baseline gap-2">
                <span className="text-6xl font-bold">{o.score}</span>
                <span className="text-2xl text-white/60">/10</span>
              </div>
              <p className="mb-4 text-sm text-white/80">{o.summary}</p>
              <div className="flex items-center gap-2 text-sm text-amber-300">
                <AlertTriangle aria-hidden="true" className="size-4" />
                <span>{o.attention}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-xl bg-white/10 p-4 text-center">
                <p className="text-3xl font-bold text-emerald-300">{o.low}</p>
                <p className="mt-1 text-xs text-white/70">Low Risk</p>
              </div>
              <div className="rounded-xl bg-white/10 p-4 text-center">
                <p className="text-3xl font-bold text-amber-300">{o.moderate}</p>
                <p className="mt-1 text-xs text-white/70">Moderate</p>
              </div>
              <div className="rounded-xl bg-white/10 p-4 text-center">
                <p className="text-3xl font-bold text-rose-300">{o.high}</p>
                <p className="mt-1 text-xs text-white/70">High Risk</p>
              </div>
            </div>
          </div>
        </div>
      </Link>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {riskCategories.map((c, i) => (
          <Link key={c.label} href={bf(c.href)} className="block">
            <div
              className={cn(
                "animate-in cursor-pointer rounded-xl border border-[#E8E4DF] bg-white p-4 transition-colors duration-500 fill-mode-both fade-in slide-in-from-bottom-5 hover:border-cyan-500/30",
                GAUGE_DELAYS[i],
              )}
            >
              <RiskGauge score={c.score} label={c.label} />
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {riskLockedSections.map((s) => (
          <LockedSection key={s.title} title={s.title} description={s.description} />
        ))}
      </div>

      <div className="animate-in rounded-2xl border border-[#E8E4DF] bg-white p-6 delay-400 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
        <h2 className="mb-4 font-serif text-lg font-bold text-[#181D45]">Risk Summary</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {riskSummary.map((s) => (
            <Link key={s.label} href={bf(s.href)} className="block">
              <div className="cursor-pointer rounded-xl bg-[#F8F6F3] p-4 text-center transition-colors hover:border-cyan-500/30">
                <p className={cn("text-2xl font-bold", s.color)}>{s.value}</p>
                <p className="mt-1 text-xs text-[#926F89]">{s.label}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <p className="py-4 text-center text-xs text-[#926F89]">© 2025 Brockfolio™ · Confidential · Not for distribution</p>
    </div>
  );
}
