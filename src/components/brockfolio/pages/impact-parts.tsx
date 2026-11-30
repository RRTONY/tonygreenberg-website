import { AlertTriangle, ArrowRight, FileCheck, FileText, Heart, Link2, Sparkles, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DocumentChecklist, Investment } from "@/lib/content/brockfolio/portfolio-data";

// The small score displays the app's PortfolioTable used (client/src/components/TrustMeter.tsx
// TrustBadge, RiskIndicator.tsx RiskMeter, SynergyNetwork.tsx, DocumentChecklistView.tsx,
// PortfolioFitScore.tsx). Pure display, no data of their own: everything arrives as props, so the
// browser table (portfolio-table.tsx) can use them. framer entrances → tw-animate classes.

type Tone = "emerald" | "teal" | "amber" | "rose";

const PILL: Record<Tone, string> = {
  emerald: "bg-emerald-100 text-emerald-700 border-emerald-300",
  teal: "bg-teal-100 text-teal-700 border-teal-300",
  amber: "bg-amber-100 text-amber-700 border-amber-300",
  rose: "bg-rose-100 text-rose-700 border-rose-300",
};

const clamp10 = (n: number) => Math.min(10, Math.max(1, n));

/** High score = good (trust, synergy). */
const highGood = (n: number): Tone => (n >= 8 ? "emerald" : n >= 6 ? "teal" : n >= 4 ? "amber" : "rose");

export function TrustBadge({ score }: { score: number }) {
  const s = clamp10(score);
  return <span className={cn("inline-flex items-center rounded-full border px-2 py-1 text-xs font-bold", PILL[highGood(s)])}>{s}/10</span>;
}

const RISK_FILL: Record<Tone, string> = { emerald: "bg-emerald-500", teal: "bg-teal-500", amber: "bg-amber-500", rose: "bg-rose-500" };
const RISK_TEXT: Record<Tone, string> = { emerald: "text-emerald-600", teal: "text-teal-600", amber: "text-amber-600", rose: "text-rose-600" };
const RISK_DELAYS = ["delay-0", "delay-50", "delay-100", "delay-150", "delay-200", "delay-250", "delay-300", "delay-350", "delay-400", "delay-450"];

/** 1 = very low risk, 10 = extremely high. Ten little bars. */
export function RiskMeter({ score }: { score: number }) {
  const s = clamp10(score);
  const tone: Tone = s <= 3 ? "emerald" : s <= 5 ? "teal" : s <= 7 ? "amber" : "rose";
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {RISK_DELAYS.map((delay, i) => (
          <div
            key={delay}
            className={cn("h-4 w-1.5 animate-in rounded-sm fill-mode-both zoom-in-0", delay, i < s ? RISK_FILL[tone] : "bg-gray-200")}
          />
        ))}
      </div>
      <span className={cn("text-xs font-bold", RISK_TEXT[tone])}>{s}</span>
    </div>
  );
}

export function SynergyBadge({ score, connections }: { score: number; connections: number }) {
  return (
    <div className="flex items-center gap-1">
      <span className={cn("inline-flex items-center rounded-full border px-2 py-1 text-xs font-bold", PILL[highGood(score)])}>{score}/10</span>
      <span className="text-xs text-muted-foreground">({connections} links)</span>
    </div>
  );
}

const docTone = (c: number) => (c >= 80 ? "good" : c >= 50 ? "mid" : "low");
const DOC_FILL = { good: "bg-emerald-500", mid: "bg-amber-500", low: "bg-rose-500" };
const DOC_TEXT_700 = { good: "text-emerald-700", mid: "text-amber-700", low: "text-rose-700" };
const DOC_TEXT_600 = { good: "text-emerald-600", mid: "text-amber-600", low: "text-rose-600" };

export function DocumentProgress({ completeness }: { completeness: number }) {
  const t = docTone(completeness);
  return (
    <div className="flex items-center gap-2">
      <div className="h-2 w-16 overflow-hidden rounded-full bg-gray-200">
        <div className={cn("h-full rounded-full", DOC_FILL[t])} style={{ width: `${completeness}%` }} />
      </div>
      <span className={cn("text-xs font-bold", DOC_TEXT_700[t])}>{completeness}%</span>
    </div>
  );
}

export function fitBadgeGrade(fitScore: number): { grade: string; style: string } {
  if (fitScore >= 75) return { grade: "A", style: PILL.emerald };
  if (fitScore >= 55) return { grade: "B", style: PILL.teal };
  if (fitScore >= 40) return { grade: "C", style: PILL.amber };
  return { grade: "D", style: PILL.rose };
}

export function FitBadge({ fitScore }: { fitScore: number }) {
  const { grade, style } = fitBadgeGrade(fitScore);
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-bold", style)}>
      <Target aria-hidden="true" className="size-3" />
      {grade} ({fitScore})
    </span>
  );
}

const DOCUMENT_LABELS: Record<keyof DocumentChecklist, { label: string; critical: boolean }> = {
  contracts: { label: "Contracts", critical: true },
  valuation409A: { label: "409A Valuation", critical: true },
  taxForms: { label: "Tax Forms", critical: true },
  capTable: { label: "Cap Table", critical: true },
  financials: { label: "Financials", critical: false },
  insurance: { label: "Insurance", critical: true },
  boardMinutes: { label: "Board Minutes", critical: false },
};

/** The full (non-compact) DocumentChecklistView: completeness bar, missing-critical warning, grid. */
export function DocumentChecklistView({ documents, completeness }: { documents: DocumentChecklist; completeness: number }) {
  const items = Object.entries(documents) as [keyof DocumentChecklist, boolean][];
  const missingCritical = items.filter(([key, value]) => !value && DOCUMENT_LABELS[key].critical);
  const t = docTone(completeness);
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-gray-200">
          <div className={cn("h-full rounded-full transition-[width] duration-800 ease-out", DOC_FILL[t])} style={{ width: `${completeness}%` }} />
        </div>
        <span className={cn("text-lg font-bold", DOC_TEXT_600[t])}>{completeness}%</span>
      </div>

      {missingCritical.length > 0 && (
        <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3">
          <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-rose-600" />
          <div>
            <p className="text-sm font-semibold text-rose-700">Missing Critical Documents</p>
            <p className="mt-1 text-xs text-rose-600">{missingCritical.map(([key]) => DOCUMENT_LABELS[key].label).join(", ")}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        {items.map(([key, value]) => {
          const { label, critical } = DOCUMENT_LABELS[key];
          return (
            <div
              key={key}
              className={cn(
                "flex items-center gap-2 rounded-lg border p-2",
                value ? "border-emerald-200 bg-emerald-50" : critical ? "border-rose-200 bg-rose-50" : "border-amber-200 bg-amber-50",
              )}
            >
              {value ? (
                <FileCheck aria-hidden="true" className="size-4 text-emerald-600" />
              ) : (
                <FileText aria-hidden="true" className={cn("size-4", critical ? "text-rose-600" : "text-amber-600")} />
              )}
              <span className={cn("text-xs font-medium", value ? "text-emerald-700" : critical ? "text-rose-700" : "text-amber-700")}>{label}</span>
              {critical && !value && <span className="ml-auto rounded bg-rose-200 px-1 py-0.5 text-[10px] font-bold text-rose-800">CRITICAL</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

type SynergyPeer = Pick<Investment, "id" | "name" | "synergyScore">;

export function SynergyNetwork({ investment, allInvestments }: { investment: Investment; allInvestments: SynergyPeer[] }) {
  const find = (names: string[]) =>
    names.map((name) => allInvestments.find((inv) => inv.name === name)).filter((x): x is SynergyPeer => Boolean(x));
  const helpers = find(investment.canBeHelpedBy);
  const helping = find(investment.canHelpWith);

  return (
    <div className="space-y-4">
      {helpers.length > 0 && (
        <div>
          <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <Sparkles aria-hidden="true" className="size-4 text-violet-500" />
            Can be helped by
          </h4>
          <div className="flex flex-wrap gap-2">
            {helpers.map((h) => (
              <div key={h.id} className="flex animate-in items-center gap-2 rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 fade-in slide-in-from-left-2">
                <span className="text-sm font-medium text-violet-700">{h.name}</span>
                <span className="rounded bg-violet-200 px-1.5 py-0.5 text-xs font-bold text-violet-800">{h.synergyScore}/10</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {helping.length > 0 && (
        <div>
          <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <ArrowRight aria-hidden="true" className="size-4 text-emerald-500" />
            Can help
          </h4>
          <div className="flex flex-wrap gap-2">
            {helping.map((h) => (
              <div key={h.id} className="flex animate-in items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 fade-in slide-in-from-left-2">
                <span className="text-sm font-medium text-emerald-700">{h.name}</span>
                <span className="rounded bg-emerald-200 px-1.5 py-0.5 text-xs font-bold text-emerald-800">{h.synergyScore}/10</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {helpers.length === 0 && helping.length === 0 && <p className="text-sm text-muted-foreground italic">No synergy connections mapped</p>}
    </div>
  );
}

export function fitGrade(fitScore: number): { grade: string; tone: Tone; label: string } {
  if (fitScore >= 85) return { grade: "A+", tone: "emerald", label: "Excellent Fit" };
  if (fitScore >= 75) return { grade: "A", tone: "emerald", label: "Strong Fit" };
  if (fitScore >= 65) return { grade: "B+", tone: "teal", label: "Good Fit" };
  if (fitScore >= 55) return { grade: "B", tone: "teal", label: "Moderate Fit" };
  if (fitScore >= 45) return { grade: "C", tone: "amber", label: "Fair Fit" };
  return { grade: "D", tone: "rose", label: "Poor Fit" };
}

const FIT_BOX: Record<Tone, string> = {
  emerald: "bg-emerald-100 border-emerald-300 ring-emerald-500/20",
  teal: "bg-teal-100 border-teal-300 ring-teal-500/20",
  amber: "bg-amber-100 border-amber-300 ring-amber-500/20",
  rose: "bg-rose-100 border-rose-300 ring-rose-500/20",
};
const FIT_TEXT: Record<Tone, string> = { emerald: "text-emerald-700", teal: "text-teal-700", amber: "text-amber-700", rose: "text-rose-700" };

/** The app's PortfolioFitScore at size "lg" (the only size the table used). */
export function PortfolioFitScore({ trustScore, synergyScore, documentCompleteness }: { trustScore: number; synergyScore: number; documentCompleteness: number }) {
  const trust = trustScore * 10;
  const synergy = synergyScore * 10;
  const fitScore = Math.round(trust * 0.35 + synergy * 0.35 + documentCompleteness * 0.3);
  const g = fitGrade(fitScore);
  const text = FIT_TEXT[g.tone];
  const bars = [
    { icon: Heart, iconClass: "text-rose-500", label: "Trust", width: trust, fill: "bg-rose-500", valueClass: "text-rose-600", value: `${trustScore}/10` },
    { icon: Link2, iconClass: "text-violet-500", label: "Synergy", width: synergy, fill: "bg-violet-500", valueClass: "text-violet-600", value: `${synergyScore}/10` },
    { icon: FileCheck, iconClass: "text-cyan-500", label: "Docs", width: documentCompleteness, fill: "bg-cyan-500", valueClass: "text-cyan-600", value: `${documentCompleteness}%` },
  ];
  return (
    <div className={cn("animate-in rounded-xl border-2 p-6 ring-4 fade-in zoom-in-95", FIT_BOX[g.tone])}>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Target aria-hidden="true" className={cn("size-6", text)} />
          <div>
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Portfolio Fit</p>
            <p className={cn("text-lg font-bold", text)}>{g.label}</p>
          </div>
        </div>
        <div className="text-right">
          <span className={cn("text-4xl font-bold", text)}>{g.grade}</span>
          <p className={cn("text-sm opacity-80", text)}>{fitScore}/100</p>
        </div>
      </div>
      <div className="space-y-2">
        {bars.map((b) => {
          const Icon = b.icon;
          return (
            <div key={b.label} className="flex items-center gap-2">
              <Icon aria-hidden="true" className={cn("size-4", b.iconClass)} />
              <span className="flex-1 text-xs text-muted-foreground">{b.label}</span>
              <div className="h-2 w-20 overflow-hidden rounded-full bg-white/50">
                <div className={cn("h-full rounded-full", b.fill)} style={{ width: `${b.width}%` }} />
              </div>
              <span className={cn("w-8 text-xs font-bold", b.valueClass)}>{b.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
