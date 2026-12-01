"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, Filter, Grid, List, Minus, Search, TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PortfolioCompany } from "@/lib/content/brockfolio/pages/portfolio";
import { bf } from "../nav";
import { Button, Input } from "../ui";
import { Progress } from "../ui-client";

// The Portfolio page's search box, grid/list switch and company cards. The companies arrive as a
// prop from the server page, after the gate.

const STATUS_STYLE: Record<PortfolioCompany["status"], string> = {
  active: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  watch: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  "exit-ready": "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
};

const STATUS_LABEL: Record<PortfolioCompany["status"], string> = {
  active: "Active",
  watch: "Watch",
  "exit-ready": "Exit Ready",
};

function ReturnIcon({ multiple }: { multiple: number }) {
  if (multiple > 1) return <TrendingUp aria-hidden="true" className="size-4 text-emerald-500" />;
  if (multiple < 1) return <TrendingDown aria-hidden="true" className="size-4 text-red-500" />;
  return <Minus aria-hidden="true" className="size-4 text-muted-foreground" />;
}

export function PortfolioCompanies({ companies }: { companies: PortfolioCompany[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = companies.filter((c) => c.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <>
      <div className="mb-6 flex animate-in flex-wrap items-center justify-between gap-4 duration-500 delay-200 fill-mode-both fade-in slide-in-from-bottom-5">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative">
            <Search aria-hidden="true" className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              aria-label="Search companies"
              placeholder="Search companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 pl-10"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter aria-hidden="true" className="mr-2 size-4" />
            Filter
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            aria-label="Grid view"
            aria-pressed={viewMode === "grid"}
            variant={viewMode === "grid" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("grid")}
          >
            <Grid aria-hidden="true" className="size-4" />
          </Button>
          <Button
            aria-label="List view"
            aria-pressed={viewMode === "list"}
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("list")}
          >
            <List aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </div>

      <div
        data-testid="company-grid"
        className={cn(
          "grid animate-in gap-6 duration-500 delay-300 fill-mode-both fade-in slide-in-from-bottom-5",
          viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1",
        )}
      >
        {filtered.map((company) => (
          <div key={company.id} className="p-6 transition-colors hover:border-cyan-500/30 hover:shadow-md">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/5">
                  <Building2 aria-hidden="true" className="size-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{company.name}</h3>
                  <p className="text-sm text-muted-foreground">{company.sector}</p>
                </div>
              </div>
              <span className={cn("rounded-full border px-2.5 py-1 text-xs font-medium", STATUS_STYLE[company.status])}>
                {STATUS_LABEL[company.status]}
              </span>
            </div>

            <div className="mb-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs tracking-wider text-muted-foreground uppercase">Invested</p>
                <p className="text-lg font-semibold text-foreground tabular-nums">{company.investmentAmount}</p>
              </div>
              <div>
                <p className="text-xs tracking-wider text-muted-foreground uppercase">Current Value</p>
                <p className="text-lg font-semibold text-foreground tabular-nums">{company.currentValue}</p>
              </div>
            </div>

            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ReturnIcon multiple={company.returnMultiple} />
                <span className={cn("font-semibold tabular-nums", company.returnMultiple >= 1 ? "text-emerald-600" : "text-red-600")}>
                  {company.returnMultiple.toFixed(2)}x
                </span>
              </div>
              <span className="text-xs text-muted-foreground">Since {company.investmentDate}</span>
            </div>

            <Link href={bf("/compliance")} className="block cursor-pointer">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Compliance</span>
                <span className="text-xs font-medium text-foreground">{company.complianceScore}%</span>
              </div>
              <Progress value={company.complianceScore} className="h-1.5" aria-label={`Compliance ${company.complianceScore}%`} />
            </Link>

            <div className="mt-4 border-t border-border pt-4">
              <p className="text-xs text-muted-foreground">Last report: {company.lastReport}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
