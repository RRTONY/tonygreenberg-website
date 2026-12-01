import { BarChart3, Calculator, ClipboardList, FileSignature, FileText, PieChart, Receipt, Shield, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// The app's DocumentCollection (client/src/components/DocumentCollection.tsx): the "Collection Engine"
// table and process steps. Generic service copy (no portfolio facts), server-rendered.

type Severity = "high" | "medium" | "low";

const DOCUMENT_TYPES: { id: string; name: string; icon: LucideIcon; importance: string; delinquency: string; severity: Severity }[] = [
  { id: "contracts", name: "Contracts", icon: FileSignature, importance: "Can't manage what you can't read", delinquency: "60%+ missing or outdated", severity: "high" },
  { id: "409a", name: "409A Valuations", icon: Calculator, importance: "IRS compliance, equity grants, exit planning", delinquency: "Often 12-24 months stale", severity: "high" },
  { id: "cap-tables", name: "Cap Tables", icon: PieChart, importance: "Who owns what? Dilution tracking", delinquency: "Frequently wrong", severity: "high" },
  { id: "tax-bills", name: "Tax Bills", icon: Receipt, importance: "Avoid penalties, plan cash flow", delinquency: "Arrive as surprises", severity: "medium" },
  { id: "financials", name: "Financial Statements", icon: BarChart3, importance: "Is this thing working?", delinquency: "Quarterly? Maybe annually?", severity: "medium" },
  { id: "board-minutes", name: "Board Minutes", icon: ClipboardList, importance: "Governance trail, liability protection", delinquency: "Often nonexistent", severity: "medium" },
  { id: "insurance", name: "Insurance Certificates", icon: Shield, importance: "Are you actually covered?", delinquency: "Lapsed without notice", severity: "high" },
  { id: "loans", name: "Loan Documents", icon: FileText, importance: "Terms, covenants, renewal dates", delinquency: "Scattered across emails", severity: "low" },
];

const SEVERITY = {
  high: { style: "bg-red-50 text-red-700 border-red-200", label: "Critical" },
  medium: { style: "bg-amber-50 text-amber-700 border-amber-200", label: "Important" },
  low: { style: "bg-blue-50 text-blue-700 border-blue-200", label: "Standard" },
};

const STEPS = [
  "1. Formal request with deadline",
  "2. Follow-up at 48 hours",
  "3. Escalation at 7 days",
  "4. Warning letter at 14 days",
  "5. Consequence at 30 days",
];

const TH = "px-6 py-3 text-left text-xs font-semibold tracking-wider text-muted-foreground uppercase";

export function DocumentCollection() {
  return (
    <div className="overflow-hidden">
      <div className="border-b border-border px-6 py-5">
        <h3 className="font-serif text-lg font-semibold text-foreground">The Collection Engine</h3>
        <p className="mt-1 text-sm text-muted-foreground">What we chase down and centralize for you</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className={TH}>Document Type</th>
              <th className={TH}>Why It Matters</th>
              <th className={TH}>Typical Delinquency</th>
              <th className={TH}>Priority</th>
            </tr>
          </thead>
          <tbody>
            {DOCUMENT_TYPES.map((doc, index) => {
              const Icon = doc.icon;
              const sev = SEVERITY[doc.severity];
              return (
                <tr key={doc.id} className={cn("border-b border-border/50 transition-colors hover:bg-muted/20", index % 2 === 0 ? "bg-background" : "bg-muted/10")}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-8 items-center justify-center rounded-lg bg-primary/5 text-primary">
                        <Icon aria-hidden="true" className="size-4" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{doc.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{doc.importance}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground italic">{doc.delinquency}</td>
                  <td className="px-6 py-4">
                    <span className={cn("rounded border px-2 py-0.5 text-xs font-medium", sev.style)}>{sev.label}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="border-t border-border bg-muted/20 px-6 py-5">
        <h4 className="mb-4 text-sm font-semibold text-foreground">Our Process</h4>
        <div className="flex flex-wrap gap-3">
          {STEPS.map((step) => (
            <span key={step} className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground">
              {step}
            </span>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground italic">
          You don&apos;t make the calls. You don&apos;t send the emails. You don&apos;t feel like the bad guy. We do.
        </p>
      </div>
    </div>
  );
}
