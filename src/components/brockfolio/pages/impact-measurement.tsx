import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, BarChart3, DollarSign, ExternalLink, Leaf, Minus, Quote, Target, TrendingUp, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  calculateOverallImpactScore,
  impactFrameworks,
  impactPhilosophyQuotes,
  portfolioImpactScores,
} from "@/lib/content/brockfolio/impact-frameworks";
import { bf } from "../nav";
import { Progress } from "../ui-client";
import { FrameworkCard, FrameworkSelectProvider } from "./impact-measurement-client";

// The Manus app's Impact Measurement page (client/src/pages/ImpactMeasurement.tsx, route
// "/impact-measurement") as a Server Component: the four framework cards, their metrics and quotes
// render on the server after the gate; only "which card is open" is a client island.
// The app tinted each card with inline styles built from framework.color; here each framework id has
// its full class strings. framer-motion → CSS: header fade, staggered card entrances, the open
// panel's height animation becomes a short fade + slide. The app's `--progress-color` on <Progress>
// was never read by its Progress component, so the bars kept the primary color, as here.
// Phone fix: the header score wraps under the title, and the comparison row is 2 × 2 under md.

const ICONS: Record<string, LucideIcon> = { TrendingUp, Target, DollarSign, Leaf };

const TONE: Record<string, { header: string; iconBox: string; text: string; circle: string }> = {
  giin: { header: "bg-linear-135 from-[#00FFD1]/6 to-transparent", iconBox: "bg-[#00FFD1]/12", text: "text-[#00FFD1]", circle: "bg-[#00FFD1]/12" },
  iris: { header: "bg-linear-135 from-[#8B5CF6]/6 to-transparent", iconBox: "bg-[#8B5CF6]/12", text: "text-[#8B5CF6]", circle: "bg-[#8B5CF6]/12" },
  iwa: { header: "bg-linear-135 from-[#F59E0B]/6 to-transparent", iconBox: "bg-[#F59E0B]/12", text: "text-[#F59E0B]", circle: "bg-[#F59E0B]/12" },
  ifvi: { header: "bg-linear-135 from-[#10B981]/6 to-transparent", iconBox: "bg-[#10B981]/12", text: "text-[#10B981]", circle: "bg-[#10B981]/12" },
};
const TONE_FALLBACK = { header: "bg-linear-135 from-white/5 to-transparent", iconBox: "bg-white/10", text: "text-cyan-400", circle: "bg-white/10" };

function TrendIcon({ trend }: { trend: "up" | "down" | "stable" }) {
  if (trend === "up") return <ArrowUpRight aria-label="up" className="size-4 shrink-0 text-emerald-400" />;
  if (trend === "down") return <ArrowDownRight aria-label="down" className="size-4 shrink-0 text-rose-400" />;
  return <Minus aria-label="stable" className="size-4 shrink-0 text-muted-foreground" />;
}

const STAGGER = ["delay-0", "delay-100", "delay-200", "delay-300", "delay-400"];

export function ImpactMeasurementPage() {
  const overallScore = calculateOverallImpactScore();

  return (
    <div className="space-y-8 p-0 md:p-8">
      {/* Header */}
      <div className="animate-in duration-500 fade-in slide-in-from-top-5">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="mb-2 text-sm font-medium tracking-widest text-cyan-400 uppercase">Core Component</p>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Impact Measurement</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Four industry-standard frameworks measuring impact from Investment, Operational, Outcomes, and Environmental perspectives.
            </p>
          </div>
          <Link href={bf("/impact-measurement")} className="cursor-pointer text-right transition-colors hover:border-cyan-500/30">
            <p className="text-sm tracking-wider text-muted-foreground uppercase">Overall Impact Score</p>
            <p className="text-5xl font-bold text-cyan-400">{overallScore}</p>
            <p className="text-sm text-muted-foreground">/100</p>
          </Link>
        </div>
      </div>

      {/* Framework cards */}
      <FrameworkSelectProvider>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {impactFrameworks.map((framework, i) => {
            const score = portfolioImpactScores[framework.id];
            const quote = impactPhilosophyQuotes.find((q) => q.framework === framework.id);
            const tone = TONE[framework.id] ?? TONE_FALLBACK;
            const Icon = ICONS[framework.icon] ?? BarChart3;
            return (
              <div key={framework.id} className={cn("animate-in duration-500 fill-mode-both fade-in slide-in-from-bottom-5", STAGGER[i % STAGGER.length])}>
                <FrameworkCard
                  id={framework.id}
                  header={
                    <div className={cn("border-b border-border/50 p-6", tone.header)}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className={cn("rounded-xl p-3", tone.iconBox)}>
                            <Icon aria-hidden="true" className={cn("size-6", tone.text)} />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-foreground">{framework.shortName}</h3>
                            <p className="text-sm text-muted-foreground">{framework.perspective} Perspective</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={cn("text-3xl font-bold", tone.text)}>{score?.score || 0}</p>
                          <p className="text-xs text-muted-foreground">/100</p>
                        </div>
                      </div>
                      <p className="mt-4 line-clamp-2 text-sm text-muted-foreground">{framework.description}</p>
                      <div className="mt-4">
                        <Progress value={score?.score || 0} className="h-2" />
                      </div>
                    </div>
                  }
                >
                  {score && (
                    <>
                      {quote && (
                        <div className="rounded-lg border border-border/50 bg-muted/30 p-4">
                          <div className="flex items-start gap-3">
                            <Quote aria-hidden="true" className={cn("mt-1 size-5 shrink-0", tone.text)} />
                            <div>
                              <p className="text-sm text-foreground/90 italic">&ldquo;{quote.quote}&rdquo;</p>
                              <p className="mt-2 text-xs text-muted-foreground">— Brock Pierce, {quote.context}</p>
                            </div>
                          </div>
                        </div>
                      )}
                      <div className="grid grid-cols-2 gap-3">
                        {score.metrics.map((metric) => (
                          <Link key={metric.name} href={bf("/impact-measurement")}>
                            <div className="cursor-pointer rounded-lg border border-border/30 bg-muted/20 p-3 transition-colors hover:border-cyan-500/30">
                              <div className="mb-1 flex items-center justify-between">
                                <p className="truncate pr-2 text-xs text-muted-foreground">{metric.name}</p>
                                <TrendIcon trend={metric.trend} />
                              </div>
                              <p className="text-lg font-semibold text-foreground">
                                {metric.value}
                                <span className="ml-1 text-xs text-muted-foreground">{metric.unit}</span>
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/30 pt-2">
                        <p className="text-xs text-muted-foreground">Developed by: {framework.developer}</p>
                        <a
                          href={framework.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn("flex items-center gap-1 text-xs hover:underline", tone.text)}
                        >
                          Learn More <ExternalLink aria-hidden="true" className="size-3" />
                        </a>
                      </div>
                    </>
                  )}
                </FrameworkCard>
              </div>
            );
          })}
        </div>
      </FrameworkSelectProvider>

      {/* Summary */}
      <div className="animate-in rounded-xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm delay-400 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Framework Comparison</h3>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {impactFrameworks.map((framework) => {
            const score = portfolioImpactScores[framework.id];
            const tone = TONE[framework.id] ?? TONE_FALLBACK;
            return (
              <Link key={framework.id} href={bf("/impact-measurement")}>
                <div className="cursor-pointer text-center transition-colors hover:border-cyan-500/30">
                  <div className={cn("mx-auto mb-2 flex size-16 items-center justify-center rounded-full", tone.circle)}>
                    <span className={cn("text-2xl font-bold", tone.text)}>{score?.score || 0}</span>
                  </div>
                  <p className="text-sm font-medium text-foreground">{framework.shortName}</p>
                  <p className="text-xs text-muted-foreground">{framework.perspective}</p>
                </div>
              </Link>
            );
          })}
        </div>

        <Link href={bf("/methodology")}>
          <div className="mt-6 cursor-pointer rounded-lg border border-border/30 bg-muted/20 p-4 transition-colors hover:border-cyan-500/30">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Methodology:</span> Each framework measures impact from a distinct perspective. GIIN
              focuses on investment intent and additionality. IRIS+ tracks standardized outcome metrics. Impact-Weighted Accounts monetizes
              operational impacts. IFVI quantifies environmental externalities. Together, they provide a comprehensive view of portfolio impact.
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
