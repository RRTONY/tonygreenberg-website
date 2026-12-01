import { Calendar, Download } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { complianceTrend, documentStatus, reportSubmissions, sectorAllocation } from "@/lib/content/brockfolio/pages/analytics";
import { Button } from "../ui";
import { ComplianceTrendChart, DocumentStatusChart, ReportSubmissionsChart, SectorPieChart } from "./analytics-client";

// The Manus app's Analytics page (client/src/pages/Analytics.tsx, route "/analytics") as a Server
// Component; only the four charts are client islands (analytics-client.tsx). The app's chart cards used
// an `executive-card` class that its CSS never defined, so they render as plain blocks here too.
// The "Last 6 Months" and "Export" buttons did nothing in the app; they still don't.

function ChartCard({ title, delayClass, children }: { title: string; delayClass: string; children: ReactNode }) {
  return (
    <div className={cn("animate-in duration-500 fill-mode-both fade-in slide-in-from-bottom-5", delayClass)}>
      <div className="p-6">
        <h3 className="mb-6 font-serif text-lg font-semibold text-foreground">{title}</h3>
        <div className="h-64">{children}</div>
      </div>
    </div>
  );
}

export function AnalyticsPage() {
  return (
    <div className="p-8">
      <div className="mb-8 animate-in duration-500 fade-in slide-in-from-top-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">Portfolio Analytics</h1>
            <p className="mt-2 text-muted-foreground">Performance metrics and compliance trends</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">
              <Calendar aria-hidden="true" className="mr-2 size-4" />
              Last 6 Months
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Download aria-hidden="true" className="mr-2 size-4" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <ChartCard title="Compliance Rate Trend" delayClass="delay-100">
          <ComplianceTrendChart data={complianceTrend} />
        </ChartCard>
        <ChartCard title="Portfolio by Sector" delayClass="delay-200">
          <SectorPieChart data={sectorAllocation} />
        </ChartCard>
        <ChartCard title="Report Submissions" delayClass="delay-300">
          <ReportSubmissionsChart data={reportSubmissions} />
        </ChartCard>
        <ChartCard title="Document Status by Type" delayClass="delay-400">
          <DocumentStatusChart data={documentStatus} />
        </ChartCard>
      </div>
    </div>
  );
}
