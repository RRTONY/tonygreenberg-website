import Link from "next/link";
import {
  AlertTriangle,
  Clapperboard,
  ExternalLink,
  Handshake,
  Link2,
  Phone,
  Scale,
  Sparkles,
  Star,
  TrendingDown,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  commandHelp,
  commandPulseEvents,
  commandStatusSummary,
  commandTaskSummary,
  commandTasksByTimeframe,
} from "@/lib/content/brockfolio/pages/command-center";
import type { BrockHelpTask } from "@/lib/content/brockfolio/status-data";
import { bf } from "../nav";
import { StatusHeatMap, TaskQueue } from "./command-center-client";

// The Manus app's Command Center (client/src/pages/CommandCenter.tsx, route "/command") as a Server
// Component. Client islands: the heat map's hover card and the queue's timeframe buttons
// (command-center-client.tsx). The app's emoji action icons (📞 🤝 🔗 🎬 ⚖️ ✨ and the ⚠️ heading) are
// lucide icons (CONTRIBUTING rule 18). framer-motion → tw-animate entrances with the app's delays.

const ACTION_ICONS: Record<BrockHelpTask["actionType"], LucideIcon> = {
  call: Phone,
  meeting: Handshake,
  introduction: Link2,
  media: Clapperboard,
  negotiation: Scale,
  presence: Sparkles,
};

const HELP_DELAYS = ["delay-0", "delay-100", "delay-200", "delay-300"];

function SectionHeading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <div className="mb-6">
      <p className="mb-2 text-xs tracking-[0.3em] text-stone-400 uppercase">{eyebrow}</p>
      <h2 className="font-serif text-2xl font-light tracking-tight md:text-3xl">{children}</h2>
    </div>
  );
}

function SummaryTile({ href, box, value, valueClass, label, labelClass }: { href: string; box: string; value: ReactNode; valueClass: string; label: string; labelClass: string }) {
  return (
    <Link href={bf(href)}>
      <div className={cn("h-full cursor-pointer rounded-lg border p-3 text-center transition-colors hover:border-cyan-500/30", box)}>
        <p className={cn("font-serif text-2xl font-light", valueClass)}>{value}</p>
        <p className={cn("text-xs tracking-wider uppercase", labelClass)}>{label}</p>
      </div>
    </Link>
  );
}

function QueueStat({ href, value, label, labelClass }: { href: string; value: ReactNode; label: string; labelClass: string }) {
  return (
    <Link href={bf(href)} className="h-full">
      <div className="flex h-full cursor-pointer flex-col justify-center rounded-lg p-2 transition-colors hover:bg-stone-200">
        <p className="text-lg font-light text-stone-900">{value}</p>
        <p className={cn("text-xs", labelClass)}>{label}</p>
      </div>
    </Link>
  );
}

function BrockHelpSection() {
  const { summary, highLeverage, caution } = commandHelp;
  return (
    <div className="rounded-xl bg-linear-to-br from-[#181D45] to-[#5670A3] p-6 text-white">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-lg bg-white/20 p-2">
          <Star aria-hidden="true" className="size-5 text-[#D9C0B9]" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Where Brock Creates Value</h3>
          <p className="text-sm text-white/60">High-leverage personal involvement opportunities</p>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-3 gap-3">
        {[
          { href: "/value-impact", value: summary.totalHighLeverageTasks, valueClass: "text-[#D9C0B9]", label: "High Leverage" },
          { href: "/value-impact", value: summary.estimatedValueCreation, valueClass: "text-white", label: "Potential Value" },
          { href: "/deadlines", value: summary.estimatedTimeRequired, valueClass: "text-white", label: "Time Needed" },
        ].map((s) => (
          <Link key={s.label} href={bf(s.href)}>
            <div className="h-full cursor-pointer rounded-lg bg-white/10 p-3 text-center transition-colors hover:border-cyan-500/30">
              <p className={cn("text-2xl font-bold", s.valueClass)}>{s.value}</p>
              <p className="text-xs text-white/60">{s.label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mb-6 space-y-3">
        <p className="text-xs tracking-wider text-[#D9C0B9] uppercase">Priority Actions</p>
        {highLeverage.map((task, index) => {
          const Icon = ACTION_ICONS[task.actionType];
          return (
            // A div, not one big link: the card holds its own news link (the app nested <a> in <a>).
            <div
              key={task.id}
              className={cn(
                "relative animate-in cursor-pointer rounded-lg bg-white/10 p-4 transition-colors fill-mode-both fade-in slide-in-from-left-2 hover:border-cyan-500/30 hover:bg-white/15",
                HELP_DELAYS[index],
              )}
            >
              <Link href={bf("/command")} className="absolute inset-0 rounded-lg" aria-label={task.title} />
              <div className="mb-2 flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-[#D9C0B9]" />
                  <span className="text-sm font-medium">{task.title}</span>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <TrendingUp aria-hidden="true" className="size-3 text-emerald-400" />
                  <span className="text-xs text-emerald-400">+{task.netImpact}</span>
                </div>
              </div>
              <p className="mb-2 text-xs text-white/70">{task.description}</p>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-white/50">{task.investment}</span>
                <span className="text-[#D9C0B9]">{task.potentialValue}</span>
              </div>
              {task.recentNews && (
                <div className="relative mt-2 border-t border-white/10 pt-2">
                  <a
                    href={task.recentNews.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-cyan-300 hover:text-cyan-200"
                  >
                    <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
                    {task.recentNews.title}
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {caution.length > 0 && (
        <div className="border-t border-white/20 pt-4">
          <p className="mb-3 flex items-center gap-1.5 text-xs tracking-wider text-amber-400 uppercase">
            <AlertTriangle aria-hidden="true" className="size-3.5" /> Proceed with Caution
          </p>
          {caution.map((task) => (
            <Link key={task.id} href={bf("/risk")} className="block">
              <div className="mb-2 cursor-pointer rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 transition-colors hover:border-cyan-500/30">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-amber-200">{task.investment}</span>
                  <div className="flex items-center gap-1">
                    <TrendingDown aria-hidden="true" className="size-3 text-amber-400" />
                    <span className="text-xs text-amber-400">{task.netImpact}</span>
                  </div>
                </div>
                <p className="text-xs text-white/60">{task.description}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function CommandCenterPage() {
  const s = commandStatusSummary;
  const q = commandTaskSummary;
  return (
    <div className="mx-auto max-w-7xl p-4 md:p-6">
      <div className="mb-8 animate-in fade-in slide-in-from-top-5">
        <div className="mb-3 flex items-center gap-3">
          <div className="rounded-lg bg-violet-100 p-2">
            <Zap aria-hidden="true" className="size-5 text-violet-600" />
          </div>
          <p className="text-xs tracking-[0.3em] text-stone-400 uppercase">Command Center</p>
        </div>
        <h1 className="font-serif text-3xl font-light tracking-tight text-stone-900 md:text-4xl">
          What needs your <span className="text-violet-600">attention</span>
        </h1>
      </div>

      <div className="mb-8 space-y-6 lg:grid lg:grid-cols-2 lg:gap-6 lg:space-y-0">
        <div className="min-w-0 animate-in delay-200 fill-mode-both fade-in slide-in-from-left-5">
          <div className="relative">
            <SectionHeading eyebrow="Portfolio Pulse">
              Where attention <span className="text-emerald-600">flows</span>
            </SectionHeading>
            <StatusHeatMap events={commandPulseEvents} />
            <div className="mt-4 grid grid-cols-3 gap-3">
              <SummaryTile href="/risk" box="bg-red-50 border-red-100" value={s.emergencies} valueClass="text-red-600" label="Emergencies" labelClass="text-red-400" />
              <SummaryTile href="/risk" box="bg-amber-50 border-amber-100" value={s.crises} valueClass="text-amber-600" label="Crises" labelClass="text-amber-400" />
              <SummaryTile href="/portfolio" box="bg-emerald-50 border-emerald-100" value={s.miracles} valueClass="text-emerald-600" label="Miracles" labelClass="text-emerald-400" />
            </div>
          </div>
        </div>
        <div className="min-w-0 animate-in delay-300 fill-mode-both fade-in slide-in-from-right-5">
          <SectionHeading eyebrow="Priority Queue">
            What <span className="text-violet-600">matters</span> most
          </SectionHeading>
          <TaskQueue tasksByTimeframe={commandTasksByTimeframe} />
          <div className="mt-4 rounded-lg bg-stone-100 p-3">
            <div className="grid grid-cols-4 gap-2 text-center">
              <QueueStat href="/risk" value={q.critical} label="Critical" labelClass="text-red-500" />
              <QueueStat href="/deadlines" value={q.thisWeek} label="This Week" labelClass="text-stone-400" />
              <QueueStat href="/deadlines" value={`${q.hours}h`} label="Hours" labelClass="text-stone-400" />
              <QueueStat href="/deadlines" value={q.total} label="Total" labelClass="text-stone-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="animate-in delay-400 fill-mode-both fade-in slide-in-from-bottom-5">
        <BrockHelpSection />
      </div>
    </div>
  );
}
