"use client";

import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from "recharts";
import { cn } from "@/lib/utils";

// The app's ImpactSpiderChart (client/src/components/ImpactSpiderChart.tsx): a radar of the four
// impact dimensions plus a legend. Scores arrive as props from the server page. Its
// `impact-card` / `spider-chart-container` classes weren't defined in the app's CSS, so they're dropped.

type ImpactPoint = { dimension: string; value: number; fullMark: number };

export const spiderValue = (value: unknown): [string, string] => [`${value}%`, "Score"];

const LEGEND = [
  { box: "bg-rose-100 border-rose-300", text: "text-rose-700" },
  { box: "bg-violet-100 border-violet-300", text: "text-violet-700" },
  { box: "bg-emerald-100 border-emerald-300", text: "text-emerald-700" },
  { box: "bg-cyan-100 border-cyan-300", text: "text-cyan-700" },
];

export function ImpactSpiderChart({ data, title, subtitle }: { data: ImpactPoint[]; title: string; subtitle: string }) {
  return (
    <div className="animate-in p-6 duration-500 fade-in zoom-in-95">
      <div className="mb-4">
        <h3 className="font-serif text-xl font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <div className="h-[320px] rounded-xl p-4">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="oklch(0.70 0.02 200)" strokeDasharray="3 3" />
            <PolarAngleAxis dataKey="dimension" tick={{ fill: "oklch(0.40 0.02 200)", fontSize: 11, fontWeight: 500 }} tickLine={false} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "oklch(0.50 0.02 200)", fontSize: 10 }} tickCount={5} />
            <Radar name="Impact Score" dataKey="value" stroke="oklch(0.55 0.22 290)" fill="oklch(0.55 0.22 290)" fillOpacity={0.3} strokeWidth={2} />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.98 0.008 85)",
                border: "1px solid oklch(0.88 0.02 85)",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
              formatter={spiderValue}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {data.map((item, index) => {
          const c = LEGEND[index % LEGEND.length];
          return (
            <div key={item.dimension} className={cn("flex items-center gap-2 rounded-lg border px-3 py-2", c.box)}>
              <div className={cn("size-3 rounded-full border-2", c.box)} />
              <div className="min-w-0 flex-1">
                <p className={cn("truncate text-xs font-medium", c.text)}>{item.dimension}</p>
                <p className={cn("text-sm font-bold", c.text)}>{item.value}%</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
