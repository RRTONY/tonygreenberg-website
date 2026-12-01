import { AlertCircle, Calendar, CheckCircle2, Clock, Download, FileText, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { reports, type ReportStatus } from "@/lib/content/brockfolio/pages/reports";
import { Button } from "../ui";

// The Manus app's Reports page (client/src/pages/Reports.tsx, route "/reports") as a Server
// Component. "Request Report" and "Download Template" had no handler in the app; they stay plain
// buttons. The app's "executive-card" class had no CSS, so cards are plain padded blocks as there.
// framer-motion → CSS: header and blocks fade/slide in with the app's 0.1 s steps.
// Phone fixes: the three stat tiles keep three columns but smaller padding wraps fine; the template
// row and header wrap; the table scrolls sideways inside its card instead of the page.

const STATUS: Record<ReportStatus, { label: string; badge: string; icon: typeof Clock; iconClass: string }> = {
  received: { label: "Received", badge: "bg-emerald-50 text-emerald-700 border-emerald-200", icon: CheckCircle2, iconClass: "text-emerald-500" },
  pending: { label: "Pending", badge: "bg-amber-50 text-amber-700 border-amber-200", icon: Clock, iconClass: "text-amber-500" },
  overdue: { label: "Overdue", badge: "bg-red-50 text-red-700 border-red-200", icon: AlertCircle, iconClass: "text-red-500" },
};

const STATS: { status: ReportStatus; border: string; text: string }[] = [
  { status: "received", border: "border-l-emerald-500", text: "text-emerald-600" },
  { status: "pending", border: "border-l-amber-500", text: "text-amber-600" },
  { status: "overdue", border: "border-l-red-500", text: "text-red-600" },
];

const TH = "px-6 py-4 text-left text-xs font-semibold tracking-wider whitespace-nowrap text-muted-foreground uppercase";

function StatusBadge({ status }: { status: ReportStatus }) {
  const s = STATUS[status];
  const Icon = s.icon;
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap", s.badge)}>
      <Icon aria-hidden="true" className={cn("size-4", s.iconClass)} />
      {s.label}
    </span>
  );
}

export function ReportsPage() {
  return (
    <div className="p-0 md:p-8">
      <div className="mb-8 animate-in duration-500 fade-in slide-in-from-top-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">Report Collection</h1>
            <p className="mt-2 text-muted-foreground">Track and manage portfolio company reports</p>
          </div>
          <Button type="button" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus aria-hidden="true" className="mr-2 size-4" />
            Request Report
          </Button>
        </div>
      </div>

      <div className="mb-8 grid animate-in grid-cols-3 gap-4 delay-100 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
        {STATS.map((s) => (
          <div key={s.status} className={cn("border-l-4 p-4", s.border)}>
            <p className="text-sm font-medium tracking-wider text-muted-foreground uppercase">{STATUS[s.status].label}</p>
            <p className={cn("mt-1 text-3xl font-semibold tabular-nums", s.text)}>{reports.filter((r) => r.status === s.status).length}</p>
          </div>
        ))}
      </div>

      <div className="mb-8 animate-in delay-200 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <FileText aria-hidden="true" className="size-6 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold text-foreground">Monthly Investor Update Template</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Standardized template for portfolio company monthly reports. Takes 15 minutes to complete.
                </p>
              </div>
            </div>
            <Button type="button" variant="outline">
              <Download aria-hidden="true" className="mr-2 size-4" />
              Download Template
            </Button>
          </div>
        </div>
      </div>

      <div className="animate-in delay-300 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
        <div className="overflow-hidden">
          <div className="border-b border-border px-6 py-4">
            <h2 className="font-semibold text-foreground">Recent Reports</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className={TH}>Company</th>
                  <th className={TH}>Report Type</th>
                  <th className={TH}>Period</th>
                  <th className={TH}>Due Date</th>
                  <th className={TH}>Submitted</th>
                  <th className={TH}>Status</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report, index) => (
                  <tr
                    key={report.id}
                    className={cn("border-b border-border/50 transition-colors hover:bg-muted/20", index % 2 === 0 ? "bg-background" : "bg-muted/10")}
                  >
                    <td className="px-6 py-4 text-sm font-medium whitespace-nowrap text-foreground">{report.company}</td>
                    <td className="px-6 py-4 text-sm whitespace-nowrap text-muted-foreground">{report.type}</td>
                    <td className="px-6 py-4 text-sm whitespace-nowrap text-muted-foreground">{report.period}</td>
                    <td className="px-6 py-4 text-sm whitespace-nowrap text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar aria-hidden="true" className="size-4" />
                        {report.dueDate}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm whitespace-nowrap text-muted-foreground">{report.submittedDate || "—"}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={report.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
