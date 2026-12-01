import Link from "next/link";
import { Plus } from "lucide-react";
import { portfolioCompanies, portfolioTotals } from "@/lib/content/brockfolio/pages/portfolio";
import { bf } from "../nav";
import { Button } from "../ui";
import { PortfolioCompanies } from "./portfolio-client";

// The Manus app's Portfolio page (client/src/pages/Portfolio.tsx, route "/portfolio") as a Server
// Component. The search box and grid/list switch are the client island (portfolio-client.tsx).
// The app's "executive-card" class had no CSS behind it (cards were unstyled boxes), so it's
// dropped. Each company card linked to /portfolio/<id>, a route the app never had (it showed the
// 404 page), so the card isn't a link here; its Compliance bar still links to /compliance.
// "Add Company" and "Filter" did nothing in the app and still don't.

const STATS = [
  { label: "Total Invested", href: "/portfolio", value: `$${portfolioTotals.invested.toFixed(1)}M`, valueClass: "text-foreground" },
  { label: "Current Value", href: "/portfolio", value: `$${portfolioTotals.value.toFixed(1)}M`, valueClass: "text-emerald-600" },
  {
    label: "Portfolio Multiple",
    href: "/benchmarks",
    value: `${(portfolioTotals.value / portfolioTotals.invested).toFixed(2)}x`,
    valueClass: "text-foreground",
  },
  { label: "Companies", href: "/portfolio", value: String(portfolioTotals.count), valueClass: "text-foreground" },
];

export function PortfolioPage() {
  return (
    <div className="p-4 md:p-8">
      <div className="mb-8 animate-in duration-500 fade-in slide-in-from-top-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">Portfolio Companies</h1>
            <p className="mt-2 text-muted-foreground">{portfolioTotals.count} active investments across multiple sectors</p>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus aria-hidden="true" className="mr-2 size-4" />
            Add Company
          </Button>
        </div>
      </div>

      <div className="mb-8 grid animate-in grid-cols-1 gap-6 duration-500 delay-100 fill-mode-both fade-in slide-in-from-bottom-5 md:grid-cols-4">
        {STATS.map((s) => (
          <Link key={s.label} href={bf(s.href)}>
            <div className="cursor-pointer p-6 transition-colors hover:border-cyan-500/30">
              <p className="text-sm font-medium tracking-wider text-muted-foreground uppercase">{s.label}</p>
              <p className={`mt-1 text-3xl font-semibold tabular-nums ${s.valueClass}`}>{s.value}</p>
            </div>
          </Link>
        ))}
      </div>

      <PortfolioCompanies companies={portfolioCompanies} />
    </div>
  );
}
