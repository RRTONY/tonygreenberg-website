import { AlertTriangle, CheckCircle2, Download, RefreshCw, XCircle, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { complianceChange, complianceCompanies } from "@/lib/content/brockfolio/pages/compliance";
import { Button } from "../ui";
import { ComplianceTable } from "./compliance-table";
import { DocumentCollection } from "./document-collection";
import { MetricCard } from "./metric-card";

// The Manus app's Compliance page (client/src/pages/Compliance.tsx, route "/compliance") as a Server
// Component. Refresh and Export Report had no handler in the app; they stay plain buttons.
// framer-motion → CSS: the header and each block fade/slide in with the app's 0.1 s steps.

const COUNT_CARDS: { status: "compliant" | "at-risk" | "non-compliant"; label: string; icon: LucideIcon; border: string; iconClass: string }[] = [
  { status: "compliant", label: "Compliant", icon: CheckCircle2, border: "border-l-emerald-500", iconClass: "text-emerald-500" },
  { status: "at-risk", label: "At Risk", icon: AlertTriangle, border: "border-l-amber-500", iconClass: "text-amber-500" },
  { status: "non-compliant", label: "Non-Compliant", icon: XCircle, border: "border-l-red-500", iconClass: "text-red-500" },
];

export const complianceVariant = (rate: number) => (rate >= 80 ? "success" : rate >= 60 ? "warning" : "critical");

export function CompliancePage() {
  const companies = complianceCompanies;
  const overallRate = Math.round(companies.reduce((acc, c) => acc + c.overallCompliance, 0) / companies.length);

  return (
    <div className="p-4 md:p-8">
      <div className="mb-8 animate-in duration-500 fade-in slide-in-from-top-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">Compliance Overview</h1>
            <p className="mt-2 text-muted-foreground">Portfolio-wide reporting and document compliance status</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="button" variant="outline">
              <RefreshCw aria-hidden="true" className="mr-2 size-4" />
              Refresh
            </Button>
            <Button type="button" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Download aria-hidden="true" className="mr-2 size-4" />
              Export Report
            </Button>
          </div>
        </div>
      </div>

      <div className="mb-8 grid animate-in grid-cols-1 gap-6 delay-100 duration-500 fill-mode-both fade-in slide-in-from-bottom-5 md:grid-cols-4">
        <MetricCard label="Overall Compliance" value={`${overallRate}%`} change={complianceChange} changeLabel="vs last month" variant={complianceVariant(overallRate)} />
        {COUNT_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.status} className={cn("border-l-4 p-6", card.border)}>
              <div className="flex items-center gap-3">
                <Icon aria-hidden="true" className={cn("size-5", card.iconClass)} />
                <div>
                  <p className="text-sm font-medium tracking-wider text-muted-foreground uppercase">{card.label}</p>
                  <p className="mt-1 text-3xl font-semibold text-foreground tabular-nums">{companies.filter((c) => c.status === card.status).length}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mb-8 animate-in delay-200 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
        <ComplianceTable companies={companies} />
      </div>

      <div className="animate-in delay-300 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
        <DocumentCollection />
      </div>
    </div>
  );
}
