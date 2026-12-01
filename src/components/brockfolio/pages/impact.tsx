import { AlertTriangle, DollarSign, Leaf, Target, TrendingUp, Users, Zap, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  impactHeader,
  impactNeedsAttention,
  impactSpider,
  impactSummary,
  impactTableRows,
  impactTopSynergy,
  impactTopTrust,
} from "@/lib/content/brockfolio/pages/impact";
import { ImpactSpiderChart } from "./impact-spider-chart";
import { PortfolioTable } from "./portfolio-table";

// The Manus app's Impact Dashboard (client/src/pages/Impact.tsx, route "/impact") as a Server
// Component. Client islands: the radar chart and the sortable, expandable portfolio table, both fed
// as props. Its `impact-card` class wasn't defined in the app's CSS (no visual effect), so it's left
// out. framer entrances → tw-animate classes with the same delays.

export function formatImpactCurrency(amount: number): string {
  if (amount >= 1000000000) return `$${(amount / 1000000000).toFixed(2)}B`;
  if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
  return `$${(amount / 1000).toFixed(0)}K`;
}

function MetricTile({
  icon: Icon,
  iconBox,
  iconClass,
  label,
  value,
  note,
  noteClass,
  delayClass,
}: {
  icon: LucideIcon;
  iconBox: string;
  iconClass: string;
  label: string;
  value: string;
  note: string;
  noteClass: string;
  delayClass: string;
}) {
  return (
    <div className={cn("animate-in p-5 fill-mode-both fade-in slide-in-from-bottom-5", delayClass)}>
      <div className="mb-3 flex items-center gap-3">
        <div className={cn("rounded-lg p-2", iconBox)}>
          <Icon aria-hidden="true" className={cn("size-5", iconClass)} />
        </div>
        <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">{label}</span>
      </div>
      <p className="text-3xl font-bold text-foreground">{value}</p>
      <p className={cn("mt-1 text-sm", noteClass)}>{note}</p>
    </div>
  );
}

const MEASURES = [
  {
    icon: DollarSign,
    title: "Impact Investment",
    text: "How intentionally the capital was deployed for social/environmental benefit. High scores = thesis-driven impact investing.",
    card: "from-rose-50 to-rose-100 border-rose-200",
    iconBox: "bg-rose-200",
    iconClass: "text-rose-700",
    titleClass: "text-rose-800",
    textClass: "text-rose-700",
  },
  {
    icon: Zap,
    title: "Impact Operations",
    text: "How the company operates day-to-day. Employee treatment, supply chain ethics, governance quality, operational sustainability.",
    card: "from-violet-50 to-violet-100 border-violet-200",
    iconBox: "bg-violet-200",
    iconClass: "text-violet-700",
    titleClass: "text-violet-800",
    textClass: "text-violet-700",
  },
  {
    icon: Target,
    title: "Impact Outcomes",
    text: "Measurable results delivered. Lives improved, problems solved, communities served. The actual change created in the world.",
    card: "from-emerald-50 to-emerald-100 border-emerald-200",
    iconBox: "bg-emerald-200",
    iconClass: "text-emerald-700",
    titleClass: "text-emerald-800",
    textClass: "text-emerald-700",
  },
  {
    icon: Leaf,
    title: "Carbon Credits",
    text: "Environmental footprint and carbon offset potential. Includes verified credits, reduction initiatives, and net-zero progress.",
    card: "from-cyan-50 to-cyan-100 border-cyan-200",
    iconBox: "bg-cyan-200",
    iconClass: "text-cyan-700",
    titleClass: "text-cyan-800",
    textClass: "text-cyan-700",
  },
];

export function ImpactPage() {
  const s = impactSummary;
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="animate-in font-serif text-3xl font-bold text-foreground fade-in slide-in-from-top-5 md:text-4xl">Impact Intelligence</h1>
          <p className="mt-2 text-muted-foreground">{impactHeader.subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-emerald-300 bg-emerald-100 px-3 py-1.5 text-sm font-medium text-emerald-700">{impactHeader.activeCount} Active</span>
          <span className="rounded-full border border-amber-300 bg-amber-100 px-3 py-1.5 text-sm font-medium text-amber-700">{impactHeader.watchCount} Watch</span>
          <span className="rounded-full border border-rose-300 bg-rose-100 px-3 py-1.5 text-sm font-medium text-rose-700">{impactHeader.zombieCount} Zombie</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <MetricTile
          icon={DollarSign}
          iconBox="bg-teal-100"
          iconClass="text-teal-600"
          label="Total Value"
          value={formatImpactCurrency(s.totalCurrentValue)}
          note={`Basis: ${formatImpactCurrency(s.totalBasis)}`}
          noteClass="text-muted-foreground"
          delayClass="delay-100"
        />
        <MetricTile
          icon={Users}
          iconBox="bg-rose-100"
          iconClass="text-rose-600"
          label="Avg Trust"
          value={`${s.averageTrustScore.toFixed(1)}/10`}
          note="Strong relationships"
          noteClass="text-emerald-600"
          delayClass="delay-200"
        />
        <MetricTile
          icon={Zap}
          iconBox="bg-violet-100"
          iconClass="text-violet-600"
          label="Avg Synergy"
          value={`${s.averageSynergyScore.toFixed(1)}/10`}
          note="High interconnection"
          noteClass="text-violet-600"
          delayClass="delay-300"
        />
        <MetricTile
          icon={TrendingUp}
          iconBox="bg-amber-100"
          iconClass="text-amber-600"
          label="Capital Req."
          value={formatImpactCurrency(s.totalCapitalRequired)}
          note="Next 36 months"
          noteClass="text-amber-600"
          delayClass="delay-400"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <ImpactSpiderChart data={impactSpider} title="Portfolio Impact Profile" subtitle="Aggregate scores across all investments" />
        </div>

        <div className="animate-in p-6 delay-300 fill-mode-both fade-in slide-in-from-right-5">
          <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold text-foreground">
            <Target aria-hidden="true" className="size-5 text-emerald-500" />
            Highest Trust
          </h3>
          <div className="space-y-3">
            {impactTopTrust.map((inv, index) => (
              <div key={inv.id} className="flex items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white">{index + 1}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground">{inv.name}</p>
                    <p className="text-xs text-muted-foreground">{inv.whereWeMet}</p>
                  </div>
                </div>
                <span className="shrink-0 text-lg font-bold text-emerald-700">{inv.trustScore}/10</span>
              </div>
            ))}
          </div>
        </div>

        <div className="animate-in p-6 delay-400 fill-mode-both fade-in slide-in-from-right-5">
          <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold text-foreground">
            <Zap aria-hidden="true" className="size-5 text-violet-500" />
            Highest Synergy
          </h3>
          <div className="space-y-3">
            {impactTopSynergy.map((inv, index) => (
              <div key={inv.id} className="flex items-center justify-between gap-2 rounded-lg border border-violet-200 bg-violet-50 p-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-violet-500 text-xs font-bold text-white">{index + 1}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground">{inv.name}</p>
                    <p className="text-xs text-muted-foreground">{inv.canHelpWith.length + inv.canBeHelpedBy.length} connections</p>
                  </div>
                </div>
                <span className="shrink-0 text-lg font-bold text-violet-700">{inv.synergyScore}/10</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {impactNeedsAttention.length > 0 && (
        <div className="animate-in rounded-xl border border-rose-200 bg-linear-to-r from-rose-50 to-amber-50 p-4 fade-in slide-in-from-bottom-5">
          <div className="flex items-start gap-3">
            <AlertTriangle aria-hidden="true" className="size-6 shrink-0 text-rose-600" />
            <div>
              <h4 className="font-semibold text-rose-800">Needs Attention</h4>
              <p className="mt-1 text-sm text-rose-700">
                {impactNeedsAttention.length} investments have incomplete documents or zombie status:
                <span className="ml-1 font-medium">{impactNeedsAttention.map((inv) => inv.name).join(", ")}</span>
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="animate-in p-6 fade-in slide-in-from-bottom-5">
        <h3 className="mb-4 font-serif text-xl font-semibold text-foreground">Four Ways to Measure Impact</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {MEASURES.map((m) => {
            const Icon = m.icon;
            return (
              <div key={m.title} className={cn("rounded-xl border bg-linear-to-br p-4", m.card)}>
                <div className="mb-2 flex items-center gap-2">
                  <div className={cn("rounded-lg p-2", m.iconBox)}>
                    <Icon aria-hidden="true" className={cn("size-4", m.iconClass)} />
                  </div>
                  <h4 className={cn("font-semibold", m.titleClass)}>{m.title}</h4>
                </div>
                <p className={cn("text-sm", m.textClass)}>{m.text}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="animate-in overflow-hidden fade-in slide-in-from-bottom-5">
        <div className="border-b border-border p-6">
          <h3 className="font-serif text-xl font-semibold text-foreground">Complete Portfolio View</h3>
          <p className="mt-1 text-sm text-muted-foreground">Click any row to expand for full details, synergy network, and portfolio fit analysis</p>
        </div>
        <PortfolioTable investments={impactTableRows} />
      </div>
    </div>
  );
}
