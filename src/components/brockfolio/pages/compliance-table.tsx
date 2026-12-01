import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CompanyCompliance } from "@/lib/content/brockfolio/pages/compliance";
import { Progress } from "../ui-client";

// The app's ComplianceTable (client/src/components/ComplianceTable.tsx), server-rendered: rows arrive
// from the page after the gate.

const STATUS = {
  compliant: { icon: CheckCircle2, iconClass: "text-emerald-500", badge: "bg-emerald-50 text-emerald-700 border-emerald-200", label: "Compliant" },
  "at-risk": { icon: AlertTriangle, iconClass: "text-amber-500", badge: "bg-amber-50 text-amber-700 border-amber-200", label: "At Risk" },
  "non-compliant": { icon: XCircle, iconClass: "text-red-500", badge: "bg-red-50 text-red-700 border-red-200", label: "Non-Compliant" },
};

export const rateCircleClass = (value: number) =>
  value >= 80 ? "bg-emerald-50 text-emerald-700" : value >= 50 ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-700";

const TH = "px-6 py-4 text-xs font-semibold tracking-wider text-muted-foreground uppercase";

function RateCircle({ value }: { value: number }) {
  return (
    <td className="px-6 py-4 text-center">
      <span className={cn("inline-flex size-8 items-center justify-center rounded-full text-sm font-medium", rateCircleClass(value))}>{value}%</span>
    </td>
  );
}

export function ComplianceTable({ companies }: { companies: CompanyCompliance[] }) {
  return (
    <div className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className={cn(TH, "text-left")}>Company</th>
              <th className={cn(TH, "text-left")}>Sector</th>
              <th className={cn(TH, "text-center")}>Monthly</th>
              <th className={cn(TH, "text-center")}>Quarterly</th>
              <th className={cn(TH, "text-center")}>Annual</th>
              <th className={cn(TH, "text-left")}>Overall</th>
              <th className={cn(TH, "text-left")}>Status</th>
            </tr>
          </thead>
          <tbody>
            {companies.map((company, index) => {
              const s = STATUS[company.status];
              const Icon = s.icon;
              return (
                <tr
                  key={company.id}
                  className={cn("border-b border-border/50 transition-colors hover:bg-muted/20", index % 2 === 0 ? "bg-background" : "bg-muted/10")}
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-foreground">{company.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">Last update: {company.lastUpdate}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{company.sector}</td>
                  <RateCircle value={company.monthlyReports} />
                  <RateCircle value={company.quarterlyReports} />
                  <RateCircle value={company.annualDocs} />
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24">
                        <Progress value={company.overallCompliance} className="h-2" aria-label={`${company.name} overall compliance`} />
                      </div>
                      <span className="text-sm font-medium text-foreground">{company.overallCompliance}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap", s.badge)}>
                      <Icon aria-hidden="true" className={cn("size-4", s.iconClass)} />
                      {s.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
