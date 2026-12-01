"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, Calendar, CalendarDays, CalendarRange, Clock, Flame, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PulseEvent, QueueTask } from "@/lib/content/brockfolio/pages/command-center";
import type { TaskTimeframe } from "@/lib/content/brockfolio/status-data";
import { bf } from "../nav";

// The Command Center's two browser pieces: the "Portfolio Pulse" heat map (hover card) and the
// priority queue (timeframe buttons). Events and tasks arrive as props from the server page.

const COLORS = { emergency: "#ef4444", crisis: "#f59e0b", miracle: "#10b981" } as const;

// The app placed each dot with Math.random() on every render; a fixed pseudo-random jitter keeps
// the same scattered look without the dots jumping around (and keeps the render pure).
function jitter(n: number) {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return (x - Math.floor(x)) * 40;
}

export function pulsePosition(index: number) {
  return {
    x: 100 + (index % 5) * 140 + jitter(index * 2 + 1),
    y: 80 + Math.floor(index / 5) * 120 + jitter(index * 2 + 2),
  };
}

export function StatusHeatMap({ events }: { events: PulseEvent[] }) {
  const router = useRouter();
  const [hovered, setHovered] = useState<PulseEvent | null>(null);

  return (
    <div className="relative aspect-2/1 w-full overflow-hidden rounded-lg border border-stone-200 bg-stone-50">
      <svg viewBox="0 0 800 400" className="size-full" role="img" aria-label="Portfolio pulse heat map">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e5e5" strokeWidth="0.5" />
          </pattern>
          {(Object.keys(COLORS) as (keyof typeof COLORS)[]).map((type) => (
            <radialGradient key={type} id={`glow-${type}`}>
              <stop offset="0%" stopColor={COLORS[type]} stopOpacity="0.8" />
              <stop offset="100%" stopColor={COLORS[type]} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>
        <rect width="800" height="400" fill="url(#grid)" />
        {events.map((event, index) => {
          const { x, y } = pulsePosition(index);
          const size = 15 + event.severity * 3;
          return (
            <g
              key={event.id}
              data-testid="pulse-dot"
              className="cursor-pointer"
              onMouseEnter={() => setHovered(event)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => router.push(bf("/risk"))}
            >
              <circle cx={x} cy={y} r={size * 2} fill={`url(#glow-${event.type})`} opacity="0.5">
                <animate attributeName="r" values={`${size * 1.8};${size * 2.2};${size * 1.8}`} dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx={x} cy={y} r={size} fill={COLORS[event.type]} opacity="0.9">
                <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
              </circle>
              <text x={x} y={y + size + 14} textAnchor="middle" fontSize="8" fill="#737373">
                {event.investment.slice(0, 15)}
              </text>
            </g>
          );
        })}
        <g transform="translate(30, 370)">
          <circle cx="0" cy="0" r="6" fill={COLORS.emergency} />
          <text x="14" y="4" fontSize="9" fill="#737373">
            Fire
          </text>
          <circle cx="70" cy="0" r="6" fill={COLORS.crisis} />
          <text x="84" y="4" fontSize="9" fill="#737373">
            Watch
          </text>
          <circle cx="150" cy="0" r="6" fill={COLORS.miracle} />
          <text x="164" y="4" fontSize="9" fill="#737373">
            Win
          </text>
        </g>
      </svg>

      {hovered && (
        <div className="absolute top-4 right-4 max-w-xs animate-in rounded-lg border border-stone-200 bg-white p-4 shadow-lg fade-in slide-in-from-bottom-2">
          <div className="mb-2 flex items-center gap-2">
            {hovered.type === "emergency" && <Flame aria-hidden="true" className="size-4 text-red-500" />}
            {hovered.type === "crisis" && <AlertTriangle aria-hidden="true" className="size-4 text-amber-500" />}
            {hovered.type === "miracle" && <Sparkles aria-hidden="true" className="size-4 text-emerald-500" />}
            <span className="text-xs tracking-wider text-stone-400 uppercase">{hovered.type}</span>
          </div>
          <h4 className="mb-1 font-medium text-stone-900">{hovered.title}</h4>
          <p className="mb-2 text-sm text-stone-600">{hovered.description}</p>
          <div className="flex items-center justify-between text-xs text-stone-400">
            <span>{hovered.investment}</span>
            <span>{hovered.daysActive}d active</span>
          </div>
        </div>
      )}
    </div>
  );
}

const TIMEFRAMES: { key: TaskTimeframe; label: string; icon: ReactNode }[] = [
  { key: "today", label: "Today", icon: <Clock aria-hidden="true" className="size-4" /> },
  { key: "this_week", label: "Week", icon: <Calendar aria-hidden="true" className="size-4" /> },
  { key: "next_month", label: "Month", icon: <CalendarDays aria-hidden="true" className="size-4" /> },
  { key: "next_year", label: "Year", icon: <CalendarRange aria-hidden="true" className="size-4" /> },
];

const PRIORITY = {
  critical: { box: "bg-red-50 border-red-200", dot: "bg-red-500" },
  high: { box: "bg-amber-50 border-amber-200", dot: "bg-amber-500" },
  medium: { box: "bg-blue-50 border-blue-200", dot: "bg-blue-500" },
  low: { box: "bg-stone-50 border-stone-200", dot: "bg-stone-400" },
} as const;

export function TaskQueue({ tasksByTimeframe }: { tasksByTimeframe: Record<TaskTimeframe, QueueTask[]> }) {
  const [selected, setSelected] = useState<TaskTimeframe>("today");
  const tasks = tasksByTimeframe[selected] ?? [];

  return (
    <>
      <div className="mb-4 flex gap-2 overflow-x-auto pb-2">
        {TIMEFRAMES.map((tf) => (
          <button
            key={tf.key}
            type="button"
            aria-pressed={selected === tf.key}
            onClick={() => setSelected(tf.key)}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors",
              selected === tf.key ? "border border-violet-200 bg-violet-100 text-violet-700" : "bg-stone-100 text-stone-600 hover:bg-stone-200",
            )}
          >
            {tf.icon}
            {tf.label}
          </button>
        ))}
      </div>

      <div key={selected} className="max-h-[400px] space-y-2 overflow-y-auto">
        {tasks.map((task, index) => {
          const p = PRIORITY[task.priority];
          return (
            <Link key={task.id} href={bf("/deadlines")} className="block">
              <div
                className={cn(
                  "animate-in cursor-pointer rounded-lg border p-3 transition-colors fill-mode-both fade-in slide-in-from-bottom-2 hover:border-cyan-500/30",
                  p.box,
                )}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-2">
                    <div className={cn("mt-1.5 size-2 shrink-0 rounded-full", p.dot)} />
                    <div>
                      <h4 className="text-sm font-medium text-stone-900">{task.title}</h4>
                      <p className="mt-0.5 text-xs text-stone-500">{task.description}</p>
                      {task.linkedInvestment && <span className="mt-1 inline-block text-xs text-stone-400">{task.linkedInvestment}</span>}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-stone-400">{task.estimatedHours}h</span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
