import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  DollarSign,
  ExternalLink,
  Globe,
  Heart,
  Shield,
  Sparkles,
  Target,
  ThumbsDown,
  ThumbsUp,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  dashboardBanner,
  dashboardHero,
  dashboardNews,
  dashboardRollups,
  dashboardThesis,
  dashboardTotals,
} from "@/lib/content/brockfolio/pages/dashboard";
import { AnimatedCounter, ClickableCard } from "../client-bits";
import { bf } from "../nav";
import { Button } from "../ui";
import { QuoteRotator, ReputationTrendChart } from "./dashboard-client";

// The Manus app's Dashboard (client/src/pages/Home.tsx, route "/dashboard") as a Server Component:
// every figure renders on the server after the gate. Client islands: the counters, the quote
// rotator, the sparkline and the clickable grade card (dashboard-client.tsx, client-bits.tsx).
// framer-motion → CSS: mount entrances are tw-animate classes with the app's delays, whileHover
// lifts are hover transforms, the two drifting hero orbs use bf-float-orb.

type Color = "cyan" | "violet" | "coral" | "green" | "gold";

const KEY_METRIC: Record<Color, { card: string; text: string; glow: string }> = {
  cyan: { card: "from-cyan-500/20 to-cyan-600/10 border-cyan-500/30", text: "text-cyan-400", glow: "bg-cyan-400" },
  violet: { card: "from-violet-500/20 to-violet-600/10 border-violet-500/30", text: "text-violet-400", glow: "bg-violet-400" },
  coral: { card: "from-rose-500/20 to-rose-600/10 border-rose-500/30", text: "text-rose-400", glow: "bg-rose-400" },
  green: { card: "from-emerald-500/20 to-emerald-600/10 border-emerald-500/30", text: "text-emerald-400", glow: "bg-emerald-400" },
  gold: { card: "from-amber-500/20 to-amber-600/10 border-amber-500/30", text: "text-amber-400", glow: "bg-amber-400" },
};

function KeyMetric({
  value,
  label,
  sublabel,
  color,
  icon: Icon,
  href,
  delayClass,
}: {
  value: ReactNode;
  label: string;
  sublabel?: string;
  color: Color;
  icon: LucideIcon;
  href: string;
  delayClass: string;
}) {
  const c = KEY_METRIC[color];
  return (
    <Link href={bf(href)} className={cn("block animate-in duration-600 ease-out fill-mode-both fade-in zoom-in-95 slide-in-from-bottom-8", delayClass)}>
      <div
        className={cn(
          "relative cursor-pointer overflow-hidden rounded-2xl border bg-linear-to-br p-6 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.03]",
          c.card,
        )}
      >
        <div className={cn("absolute top-0 right-0 size-32 rounded-full opacity-30 blur-3xl", c.glow)} />
        <div className="relative z-10">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
              <Icon aria-hidden="true" className={cn("size-5", c.text)} />
            </div>
            <ArrowRight aria-hidden="true" className="ml-auto size-4 text-white/30" />
          </div>
          <p className={cn("font-display text-4xl font-bold md:text-5xl", c.text)}>{value}</p>
          <p className="mt-2 text-sm font-medium text-white/80">{label}</p>
          {sublabel && <p className="mt-1 text-xs text-white/40">{sublabel}</p>}
        </div>
      </div>
    </Link>
  );
}

function RollupCard({
  title,
  items,
  icon: Icon,
  href,
  delayClass,
}: {
  title: string;
  items: { label: string; value: string; color?: string }[];
  icon: LucideIcon;
  href: string;
  delayClass: string;
}) {
  return (
    <Link href={bf(href)} className={cn("block animate-in duration-500 fill-mode-both fade-in slide-in-from-bottom-5", delayClass)}>
      <div className="cursor-pointer rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-transform hover:-translate-y-1 hover:border-cyan-500/30">
        <div className="mb-4 flex items-center gap-2">
          <Icon aria-hidden="true" className="size-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white">{title}</h3>
          <ArrowRight aria-hidden="true" className="ml-auto size-3 text-white/30" />
        </div>
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <span className="text-sm text-white/50">{item.label}</span>
              <span className={cn("text-sm font-semibold", item.color ?? "text-white")}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}

const QUICK_ACTIONS = [
  { href: "/investment-life", icon: Award, title: "Firsts & Legacy", card: "from-amber-500/10 to-orange-500/5 border-amber-500/20", text: "text-amber-400" },
  { href: "/impact-measurement", icon: Heart, title: "Impact Metrics", card: "from-rose-500/10 to-pink-500/5 border-rose-500/20", text: "text-rose-400" },
  { href: "/benchmarks", icon: TrendingUp, title: "Benchmarks", card: "from-emerald-500/10 to-teal-500/5 border-emerald-500/20", text: "text-emerald-400" },
  { href: "/", icon: Globe, title: "The Journey", card: "from-violet-500/10 to-purple-500/5 border-violet-500/20", text: "text-violet-400" },
];

const CRED_CLASS = (score: number) =>
  score >= 80
    ? "bg-emerald-500/20 text-emerald-400"
    : score >= 70
      ? "bg-cyan-500/20 text-cyan-400"
      : score >= 60
        ? "bg-amber-500/20 text-amber-400"
        : "bg-rose-500/20 text-rose-400";

type Article = (typeof dashboardNews.harmful)[number];

const NEWS_TONE = {
  harmful: {
    card: "from-rose-500/10 to-red-900/5 border-rose-500/20",
    iconBox: "bg-rose-500/20",
    icon: ThumbsDown,
    iconText: "text-rose-400",
    heading: "group-hover:text-rose-300",
    title: "Most Harmful to Portfolio",
    sub: "Articles with negative value impact",
    rank: "text-rose-400",
    pill: "bg-rose-500/20 text-rose-400",
    itemHover: "hover:border-rose-500/30",
    itemTitle: "group-hover:text-rose-300",
    ext: "group-hover:text-rose-400",
  },
  beneficial: {
    card: "from-emerald-500/10 to-green-900/5 border-emerald-500/20",
    iconBox: "bg-emerald-500/20",
    icon: ThumbsUp,
    iconText: "text-emerald-400",
    heading: "group-hover:text-emerald-300",
    title: "Most Beneficial to Portfolio",
    sub: "Articles with positive value impact",
    rank: "text-emerald-400",
    pill: "bg-emerald-500/20 text-emerald-400",
    itemHover: "hover:border-emerald-500/30",
    itemTitle: "group-hover:text-emerald-300",
    ext: "group-hover:text-emerald-400",
  },
} as const;

function NewsColumn({ kind, articles }: { kind: keyof typeof NEWS_TONE; articles: Article[] }) {
  const t = NEWS_TONE[kind];
  const Icon = t.icon;
  return (
    <div className={cn("rounded-xl border bg-linear-to-br p-6", t.card)}>
      <Link href={bf("/press")} className="group mb-5 flex cursor-pointer items-center gap-3">
        <div className={cn("flex size-10 items-center justify-center rounded-xl", t.iconBox)}>
          <Icon aria-hidden="true" className={cn("size-5", t.iconText)} />
        </div>
        <div>
          <h3 className={cn("text-lg font-semibold text-white transition-colors", t.heading)}>
            {t.title} <ArrowRight aria-hidden="true" className="inline size-4 opacity-0 transition-opacity group-hover:opacity-100" />
          </h3>
          <p className="text-xs text-white/40">{t.sub}</p>
        </div>
      </Link>
      <div className="space-y-3">
        {articles.map((article, index) => (
          <a
            key={article.id}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("group block rounded-lg border border-white/10 bg-white/5 p-3 transition-colors", t.itemHover)}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <span className={cn("text-sm font-bold", t.rank)}>#{index + 1}</span>
                  <span className={cn("rounded px-2 py-0.5 text-xs font-semibold", t.pill)}>
                    {kind === "beneficial" || article.valueScore > 0 ? "+" : ""}
                    {article.valueScore}
                  </span>
                </div>
                <p className={cn("truncate text-sm font-medium text-white", t.itemTitle)}>{article.title}</p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-white/40">{article.source}</span>
                  <span className="text-white/20">•</span>
                  <span className="text-xs font-medium text-white/60">By {article.author}</span>
                  {article.cred && (
                    <>
                      <span className="text-white/20">•</span>
                      <span className={cn("rounded px-1.5 py-0.5 text-xs font-semibold", CRED_CLASS(article.cred.score))} title={article.cred.title}>
                        Cred: {article.cred.score}
                      </span>
                    </>
                  )}
                </div>
              </div>
              <ExternalLink aria-hidden="true" className={cn("mt-1 size-4 shrink-0 text-white/30", t.ext)} />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

const SEVERITY_PILL = {
  purple: "bg-purple-500/20 text-purple-300",
  amber: "bg-amber-500/20 text-amber-300",
};

function StatLink({ href, label, labelHover, hoverBg, children }: { href: string; label: string; labelHover: string; hoverBg: string; children: ReactNode }) {
  return (
    <Link href={bf(href)} className={cn("group -mx-2 -my-1 cursor-pointer rounded-lg px-2 py-1 transition-colors", hoverBg)}>
      <span className={cn("text-xs text-purple-400/60", labelHover)}>{label}</span>
      {children}
    </Link>
  );
}

const hoverArrow = <ArrowRight aria-hidden="true" className="inline size-3 opacity-0 transition-opacity group-hover:opacity-100" />;

export function DashboardPage() {
  const t = dashboardTotals;
  const b = dashboardBanner;
  const share = (n: number) => `${(n / t.investments) * 100}%`;

  return (
    <div className="space-y-8 select-none">
      {/* REPUTATION INTELLIGENCE BANNER */}
      <div className="relative animate-in overflow-hidden rounded-2xl border border-purple-500/30 duration-500 fade-in slide-in-from-top-5">
        <div className="absolute inset-0 bg-linear-to-r from-[#1a1030] via-[#1e1338] to-[#1a1030]" />
        <div className="relative z-10 p-6">
          <div className="mb-5 flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/15">
              <AlertTriangle aria-hidden="true" className="size-5 text-purple-400" />
            </div>
            <div className="flex-1">
              <div className="mb-1 flex flex-wrap items-center gap-3">
                <Link href={bf("/reputation")}>
                  <h2 className="cursor-pointer text-lg font-semibold text-purple-200 transition-colors hover:text-purple-100">
                    Reputation Intelligence <ArrowRight aria-hidden="true" className="inline size-4" />
                  </h2>
                </Link>
                <span className="rounded bg-purple-500/20 px-2 py-0.5 text-xs font-medium text-purple-300">Active Monitoring</span>
              </div>
              <p className="text-sm text-purple-300/70">{b.summary}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Link
              href={bf("/reputation")}
              className="block cursor-pointer rounded-xl border border-purple-500/15 bg-purple-500/5 p-4 transition-colors hover:border-purple-500/30"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-purple-300">6-Month Reputation Trend</p>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-emerald-400/80">
                    Start: <span className="font-bold text-emerald-400">{b.trendStart}</span>
                  </span>
                  <span className="text-xs text-purple-300">→</span>
                  <span className="text-xs text-purple-300">
                    Current: <span className="font-bold text-purple-200">{b.trendCurrent}</span>
                  </span>
                  <span className="text-xs text-purple-400/60">{b.trendChange}</span>
                </div>
              </div>
              <div className="h-24">
                <ReputationTrendChart data={b.trend} />
              </div>
              <div className="mt-1 flex justify-between px-1 text-[10px] text-purple-500/50">
                {b.trendAxis.map((m, i) => (
                  <span
                    key={m}
                    className={cn(i === 0 && "text-emerald-400/60", i === b.trendAxis.length - 1 && "font-medium text-purple-300/80")}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </Link>

            <Link
              href={bf("/risk")}
              className="block cursor-pointer overflow-x-auto rounded-xl border border-purple-500/15 bg-purple-500/5 p-4 transition-colors hover:border-purple-500/30"
            >
              <p className="mb-3 text-sm font-medium text-purple-300">Top Risk Factors</p>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs text-purple-400/60">
                    <th className="pb-2 text-left font-medium">Issue</th>
                    <th className="w-20 pb-2 text-center font-medium">Severity</th>
                    <th className="w-20 pb-2 text-center font-medium">Impact</th>
                  </tr>
                </thead>
                <tbody className="text-purple-200/80">
                  {b.risks.map((r) => (
                    <tr key={r.issue} className="border-t border-purple-500/10">
                      <td className="py-2 pr-2">{r.issue}</td>
                      <td className="py-2 text-center">
                        <span className={cn("rounded px-2 py-0.5 text-xs font-medium", SEVERITY_PILL[r.tone])}>{r.severity}</span>
                      </td>
                      <td className="py-2 text-center text-xs text-purple-300/60">{r.impact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Link>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between border-t border-purple-500/10 pt-4">
            <div className="flex flex-wrap gap-6 text-sm">
              <StatLink href="/risk" label="Active Threats" labelHover="group-hover:text-purple-300" hoverBg="hover:bg-purple-500/10">
                <p className="font-semibold text-purple-200 group-hover:text-purple-100">
                  {b.activeThreats} {hoverArrow}
                </p>
              </StatLink>
              <StatLink href="/command" label="Urgent Actions" labelHover="group-hover:text-purple-300" hoverBg="hover:bg-purple-500/10">
                <p className="font-semibold text-purple-200 group-hover:text-purple-100">
                  {b.urgentActions} {hoverArrow}
                </p>
              </StatLink>
              <StatLink href="/tax" label="Tax Decree" labelHover="group-hover:text-amber-300" hoverBg="hover:bg-amber-500/10">
                <p className="font-semibold text-amber-400 group-hover:text-amber-300">
                  {b.taxDecree} {hoverArrow}
                </p>
              </StatLink>
              <StatLink href="/reputation" label="Recovery Ceiling" labelHover="group-hover:text-emerald-300" hoverBg="hover:bg-emerald-500/10">
                <p className="font-semibold text-emerald-400/80 group-hover:text-emerald-300">
                  {b.recoveryCeiling} <span className="text-xs font-normal text-purple-400/40">{b.recoveryGain}</span> {hoverArrow}
                </p>
              </StatLink>
            </div>
            <div className="mt-3 flex flex-wrap gap-3 md:mt-0">
              <Button asChild size="sm" className="border border-purple-500/25 bg-purple-500/15 text-purple-300 hover:bg-purple-500/25">
                <Link href={bf("/reputation")}>
                  <Shield aria-hidden="true" className="mr-1 size-4" /> Full Assessment
                </Link>
              </Button>
              <Button asChild size="sm" variant="outline" className="border-purple-500/25 text-purple-300 hover:bg-purple-500/10">
                <Link href={bf("/methodology")}>Methodology</Link>
              </Button>
              <Button asChild size="sm" variant="outline" className="border-purple-500/25 text-purple-300 hover:bg-purple-500/10">
                <Link href={bf("/risk")}>Risk Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="relative animate-in overflow-hidden rounded-2xl duration-500 fade-in">
        <div className="absolute inset-0 bg-linear-to-br from-[#0a0a15] via-[#0d0d1a] to-[#050510]" />
        <div className="bf-float-orb absolute top-10 right-10 size-64 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="bf-float-orb absolute bottom-10 left-10 size-48 rounded-full bg-violet-500/15 blur-3xl [animation-delay:2s]" />

        <div className="relative z-10 p-8 md:p-12">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="mb-3 animate-in text-xs tracking-[0.3em] text-cyan-400 uppercase fade-in slide-in-from-top-2">Portfolio Intelligence</p>
              <h1 className="animate-in font-display text-5xl font-bold tracking-tight text-white delay-100 fill-mode-both fade-in slide-in-from-bottom-5 md:text-7xl">
                Brockfolio
              </h1>
            </div>
            <Button asChild className="self-start border border-cyan-500/30 bg-linear-to-r from-cyan-500/20 to-violet-500/20 text-white hover:bg-cyan-500/10">
              <Link href={bf("/")}>
                <Sparkles aria-hidden="true" className="mr-2 size-4" />
                View Story
              </Link>
            </Button>
          </div>

          <div className="mb-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
            <KeyMetric
              icon={DollarSign}
              value={
                <>
                  <AnimatedCounter value={t.portfolioValue} prefix="$" />M
                </>
              }
              label="Total Portfolio Value"
              sublabel={`${t.investments} investments`}
              color="cyan"
              href="/portfolio"
              delayClass="delay-200"
            />
            <KeyMetric
              icon={Heart}
              value={
                <>
                  <AnimatedCounter value={t.livesImpacted} decimals={1} />M
                </>
              }
              label="Lives Impacted"
              sublabel={dashboardHero.livesGoal}
              color="coral"
              href="/impact-measurement"
              delayClass="delay-300"
            />
            <KeyMetric
              icon={TrendingUp}
              value={
                <>
                  +<AnimatedCounter value={t.totalReturns} />%
                </>
              }
              label="Total Returns"
              sublabel="Since inception"
              color="green"
              href="/benchmarks"
              delayClass="delay-400"
            />
            <KeyMetric
              icon={Award}
              value={<AnimatedCounter value={t.firsts} />}
              label="World Firsts"
              sublabel={dashboardHero.firstsSublabel}
              color="gold"
              href="/investment-life"
              delayClass="delay-500"
            />
          </div>

          <div className="animate-in border-t border-white/10 pt-6 delay-600 fill-mode-both fade-in">
            <QuoteRotator quotes={dashboardHero.quotes} author={dashboardHero.quoteAuthor} />
          </div>
        </div>
      </div>

      {/* Roll-up summary cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <RollupCard
          icon={Briefcase}
          title="Investment Grades"
          href="/investment-life"
          delayClass="delay-100"
          items={[
            { label: "A+ / A Rated", value: `${t.gradeA}`, color: "text-emerald-400" },
            { label: "B+ / B Rated", value: `${t.gradeB}`, color: "text-cyan-400" },
            { label: "C Rated", value: `${t.gradeC}`, color: "text-amber-400" },
            { label: "D / F Rated", value: `${t.gradeLow}`, color: "text-rose-400" },
          ]}
        />
        <RollupCard icon={Wallet} title="Asset Breakdown" href="/portfolio" delayClass="delay-200" items={dashboardRollups.assets} />
        <RollupCard icon={Target} title="Bucket List Progress" href="/investment-life" delayClass="delay-300" items={dashboardRollups.bucket} />
        <RollupCard icon={BarChart3} title="Performance vs Market" href="/benchmarks" delayClass="delay-400" items={dashboardRollups.performance} />
      </div>

      {/* Investment grade distribution */}
      <ClickableCard
        href={bf("/investment-life")}
        className="animate-in cursor-pointer rounded-xl border border-white/10 bg-white/5 p-6 transition-colors delay-500 fill-mode-both fade-in slide-in-from-bottom-5 hover:border-cyan-500/30"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <BarChart3 aria-hidden="true" className="size-5 text-cyan-400" />
            <h3 className="text-lg font-semibold text-white">Investment Grade Distribution</h3>
          </div>
          <Link href={bf("/investment-life")} className="inline-flex items-center gap-1 text-sm text-cyan-400 hover:underline">
            View all grades <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
        <div className="flex h-10 gap-1 overflow-hidden rounded-lg">
          <div className="flex items-center justify-center bg-emerald-500 text-sm font-bold text-white" style={{ width: share(t.gradeA) }}>
            A
          </div>
          <div className="flex items-center justify-center bg-cyan-400 text-sm font-bold text-white" style={{ width: share(t.gradeB) }}>
            B
          </div>
          <div className="flex items-center justify-center bg-amber-400 text-sm font-bold text-white" style={{ width: share(t.gradeC) }}>
            C
          </div>
          <div className="flex items-center justify-center bg-rose-500 text-sm font-bold text-white" style={{ width: share(t.gradeLow) }}>
            D/F
          </div>
        </div>
        <div className="mt-3 flex justify-between text-xs text-white/40">
          <span>Strong Performers ({t.gradeA})</span>
          <span>Needs Attention ({t.gradeLow})</span>
        </div>
      </ClickableCard>

      {/* Quick actions */}
      <div className="grid animate-in grid-cols-2 gap-4 delay-600 fill-mode-both fade-in slide-in-from-bottom-5 md:grid-cols-4">
        {QUICK_ACTIONS.map((a) => {
          const Icon = a.icon;
          const sub =
            a.href === "/investment-life"
              ? `${t.firsts} achievements`
              : a.href === "/impact-measurement"
                ? dashboardRollups.frameworksSub
                : a.href === "/benchmarks"
                  ? dashboardRollups.benchmarksSub
                  : "Full story";
          return (
            <Link key={a.title} href={bf(a.href)}>
              <div
                className={cn(
                  "cursor-pointer rounded-xl border bg-linear-to-br p-4 text-center transition-transform hover:-translate-y-0.5 hover:scale-[1.02]",
                  a.card,
                )}
              >
                <Icon aria-hidden="true" className={cn("mx-auto mb-2 size-6", a.text)} />
                <p className="text-sm font-medium text-white">{a.title}</p>
                <p className="mt-1 text-xs text-white/40">{sub}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* News impact */}
      <div className="grid animate-in grid-cols-1 gap-6 delay-700 fill-mode-both fade-in slide-in-from-bottom-5 lg:grid-cols-2">
        <NewsColumn kind="harmful" articles={dashboardNews.harmful} />
        <NewsColumn kind="beneficial" articles={dashboardNews.beneficial} />
      </div>

      {/* Footer CTA */}
      <div className="animate-in py-8 text-center delay-800 fill-mode-both fade-in">
        <p className="mb-4 text-sm text-white/40">&ldquo;{dashboardThesis}&rdquo;</p>
        <Button asChild className="bg-linear-to-r from-cyan-500 to-violet-500 px-8 font-semibold text-white hover:opacity-90">
          <Link href={bf("/")}>
            Explore Full Story <ArrowRight aria-hidden="true" className="ml-2 size-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
