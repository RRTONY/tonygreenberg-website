"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Calendar, ChevronDown, ChevronUp, DollarSign, MapPin, Sparkles, TrendingUp, User } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ImpactTableRow } from "@/lib/content/brockfolio/pages/impact";
import {
  DocumentChecklistView,
  DocumentProgress,
  FitBadge,
  PortfolioFitScore,
  RiskMeter,
  SynergyBadge,
  SynergyNetwork,
  TrustBadge,
} from "./impact-parts";

// The app's PortfolioTable (client/src/components/PortfolioTable.tsx): sortable columns and a row
// that opens a details panel under the table. Every investment arrives as a prop from the server page,
// after the gate. The sort arrows (typed ↑ ↓ in the app) are lucide icons; framer row entrances are a
// staggered tw-animate fade, the panel's height animation is a fade + slide.

type SortField = "currentValue" | "trustScore" | "riskScore" | "synergyScore" | "capitalRequired36Mo" | "potentialMultiple";

export function formatTableCurrency(amount: number): string {
  if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
  return `$${(amount / 1000).toFixed(0)}K`;
}

const STATUS_STYLE: Record<string, string> = {
  Active: "bg-emerald-100 text-emerald-700 border-emerald-300",
  Watch: "bg-amber-100 text-amber-700 border-amber-300",
  "Exit Planned": "bg-violet-100 text-violet-700 border-violet-300",
  Zombie: "bg-rose-100 text-rose-700 border-rose-300",
};

const TYPE_STYLE: Record<string, string> = {
  Equity: "bg-teal-100 text-teal-700",
  Debt: "bg-slate-100 text-slate-700",
  "Real Estate": "bg-amber-100 text-amber-700",
  "Crypto/Token": "bg-violet-100 text-violet-700",
  Fund: "bg-cyan-100 text-cyan-700",
  "Convertible Note": "bg-rose-100 text-rose-700",
};

const potentialClass = (m: number) => (m >= 5 ? "text-emerald-600" : m >= 2 ? "text-teal-600" : m >= 1 ? "text-amber-600" : "text-rose-600");

const TH = "py-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase";
const SORT_TH = "cursor-pointer hover:text-foreground";

export function PortfolioTable({ investments }: { investments: ImpactTableRow[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [sortField, setSortField] = useState<SortField>("currentValue");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const sorted = [...investments].sort((a, b) =>
    sortDirection === "asc" ? a[sortField] - b[sortField] : b[sortField] - a[sortField],
  );

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const sortHead = (field: SortField, label: string, align: "text-right" | "text-center") => (
    <th key={field} className={cn(TH, SORT_TH, "px-2", align)} aria-sort={sortField === field ? (sortDirection === "asc" ? "ascending" : "descending") : "none"}>
      <button type="button" onClick={() => handleSort(field)} className="inline-flex items-center gap-1 uppercase">
        {label}
        {sortField === field &&
          (sortDirection === "asc" ? <ArrowUp aria-hidden="true" className="size-3" /> : <ArrowDown aria-hidden="true" className="size-3" />)}
      </button>
    </th>
  );

  const expanded = investments.find((inv) => inv.id === expandedId);

  return (
    // relative: without it the rows' absolutely placed pieces widened the page at 375px.
    <div className="relative overflow-x-auto">
      <table className="w-full min-w-[1100px]">
        <thead>
          <tr className="border-b border-border">
            <th className={cn(TH, "px-4 text-left")}>Investment</th>
            <th className={cn(TH, "px-2 text-left")}>Type</th>
            {sortHead("currentValue", "Value", "text-right")}
            {sortHead("trustScore", "Trust", "text-center")}
            {sortHead("riskScore", "Risk", "text-center")}
            {sortHead("synergyScore", "Synergy", "text-center")}
            <th className={cn(TH, "px-2 text-center")}>Docs</th>
            {sortHead("capitalRequired36Mo", "Capital Req.", "text-right")}
            {sortHead("potentialMultiple", "Potential", "text-center")}
            <th className={cn(TH, "px-2 text-center")}>Fit</th>
            <th className={cn(TH, "px-2 text-center")}>Status</th>
            <th className="w-10">
              <span className="sr-only">Details</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((inv, index) => {
            const isExpanded = expandedId === inv.id;
            return (
                <tr
                  key={inv.id}
                  className="animate-in border-b border-border/50 transition-colors fill-mode-both fade-in slide-in-from-bottom-2 hover:bg-muted/30"
                  style={{ animationDelay: `${index * 0.03}s` }}
                >
                  <td className="px-4 py-3">
                    <div className="flex flex-col">
                      <span className="font-semibold text-foreground">{inv.name}</span>
                      <span className="text-xs text-muted-foreground">{inv.sector}</span>
                    </div>
                  </td>
                  <td className="px-2 py-3">
                    <span className={cn("rounded-full px-2 py-1 text-xs font-medium", TYPE_STYLE[inv.type] ?? "bg-gray-100 text-gray-700")}>{inv.type}</span>
                  </td>
                  <td className="px-2 py-3 text-right">
                    <div className="flex flex-col items-end">
                      <span className="font-bold text-foreground">{formatTableCurrency(inv.currentValue)}</span>
                      <span className="text-xs text-muted-foreground">Basis: {formatTableCurrency(inv.basisAmount)}</span>
                    </div>
                  </td>
                  <td className="px-2 py-3 text-center">
                    <TrustBadge score={inv.trustScore} />
                  </td>
                  <td className="px-2 py-3 text-center">
                    <RiskMeter score={inv.riskScore} />
                  </td>
                  <td className="px-2 py-3 text-center">
                    <SynergyBadge score={inv.synergyScore} connections={inv.canHelpWith.length + inv.canBeHelpedBy.length} />
                  </td>
                  <td className="px-2 py-3 text-center">
                    <DocumentProgress completeness={inv.documentCompleteness} />
                  </td>
                  <td className="px-2 py-3 text-right">
                    {inv.capitalRequired36Mo > 0 ? (
                      <span className="font-semibold text-amber-600">{formatTableCurrency(inv.capitalRequired36Mo)}</span>
                    ) : (
                      <span className="text-sm text-emerald-600">None</span>
                    )}
                  </td>
                  <td className="px-2 py-3 text-center">
                    <span className={cn("font-bold", potentialClass(inv.potentialMultiple))}>{inv.potentialMultiple}x</span>
                  </td>
                  <td className="px-2 py-3 text-center">
                    <FitBadge fitScore={inv.fitScore} />
                  </td>
                  <td className="px-2 py-3 text-center">
                    <span className={cn("rounded-full border px-2 py-1 text-xs font-medium", STATUS_STYLE[inv.status] ?? "bg-gray-100 text-gray-700 border-gray-300")}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-2 py-3">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : inv.id)}
                      className="rounded p-1 transition-colors hover:bg-muted"
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? "Hide" : "Show"} details for ${inv.name}`}
                    >
                      {isExpanded ? (
                        <ChevronUp aria-hidden="true" className="size-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown aria-hidden="true" className="size-5 text-muted-foreground" />
                      )}
                    </button>
                  </td>
                </tr>
            );
          })}
        </tbody>
      </table>

      {expanded && (
        <div key={expanded.id} className="animate-in border-t border-border bg-muted/20 duration-300 fade-in slide-in-from-top-2">
          <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-3">
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-semibold text-foreground">Investment Details</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar aria-hidden="true" className="size-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Invested:</span>
                  <span className="font-medium">{new Date(expanded.investmentDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin aria-hidden="true" className="size-4 text-violet-500" />
                  <span className="text-muted-foreground">Where we met:</span>
                  <span className="font-medium text-violet-700">{expanded.whereWeMet}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <User aria-hidden="true" className="size-4 text-teal-500" />
                  <span className="text-muted-foreground">Key contact:</span>
                  <span className="font-medium text-teal-700">{expanded.keyContact}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <Sparkles aria-hidden="true" className="mt-0.5 size-4 text-amber-500" />
                  <span className="text-muted-foreground">Notes:</span>
                  <span className="text-foreground">{expanded.relationshipNotes}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <TrendingUp aria-hidden="true" className="mt-0.5 size-4 text-emerald-500" />
                  <span className="text-muted-foreground">Potential:</span>
                  <span className="text-foreground">{expanded.potentialOutcome}</span>
                </div>
              </div>
              <div className="mt-4 rounded-xl border border-violet-200 bg-linear-to-br from-violet-50 to-cyan-50 p-4">
                <h5 className="mb-3 text-sm font-semibold text-violet-700">Impact Profile</h5>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-rose-600">Investment</span>
                    <span className="text-xs font-bold text-rose-700">{expanded.impactInvestment}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-violet-600">Operations</span>
                    <span className="text-xs font-bold text-violet-700">{expanded.impactOperations}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-emerald-600">Outcomes</span>
                    <span className="text-xs font-bold text-emerald-700">{expanded.impactOutcomes}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-cyan-600">Carbon</span>
                    <span className="text-xs font-bold text-cyan-700">{expanded.impactCarbon}%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-serif text-lg font-semibold text-foreground">Document Status</h4>
              <DocumentChecklistView documents={expanded.documents} completeness={expanded.documentCompleteness} />
              <div className="mt-6">
                <h4 className="mb-3 font-serif text-lg font-semibold text-foreground">Synergy Network</h4>
                <SynergyNetwork investment={expanded} allInvestments={investments} />
                {expanded.synergyNotes && <p className="mt-2 text-xs text-muted-foreground italic">{expanded.synergyNotes}</p>}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-serif text-lg font-semibold text-foreground">Portfolio Fit Analysis</h4>
              <PortfolioFitScore
                trustScore={expanded.trustScore}
                synergyScore={expanded.synergyScore}
                documentCompleteness={expanded.documentCompleteness}
              />
              <div className="rounded-xl border border-amber-200 bg-linear-to-br from-amber-50 to-rose-50 p-4">
                <h5 className="mb-2 text-sm font-semibold text-amber-700">
                  <DollarSign aria-hidden="true" className="mr-1 inline size-4" />
                  36-Month Capital Outlook
                </h5>
                {expanded.capitalRequired36Mo > 0 ? (
                  <div>
                    <p className="text-2xl font-bold text-amber-800">{formatTableCurrency(expanded.capitalRequired36Mo)}</p>
                    <p className="mt-1 text-xs text-amber-600">Additional capital likely needed</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-lg font-bold text-emerald-700">Self-Sustaining</p>
                    <p className="mt-1 text-xs text-emerald-600">No additional capital expected</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
