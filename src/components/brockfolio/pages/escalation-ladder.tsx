import { AlertTriangle, FileText, Gavel, Mail, MessageSquare, Phone, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// The app's EscalationLadder (client/src/components/EscalationLadder.tsx): the enforcement timeline.
// Generic service copy, server-rendered. Its "executive-card" class had no CSS in the app.

type Severity = "low" | "medium" | "high" | "critical";

const STEPS: { day: number; title: string; description: string; icon: LucideIcon; severity: Severity }[] = [
  { day: 1, title: "Report Due", description: "Initial deadline for submission", icon: FileText, severity: "low" },
  { day: 3, title: "Friendly Reminder", description: "“Just checking in—did you see our request?”", icon: Mail, severity: "low" },
  { day: 7, title: "Firm Follow-up", description: "“This is now overdue. Please submit by EOD Friday.”", icon: MessageSquare, severity: "medium" },
  { day: 14, title: "Warning Letter", description: "“Failure to comply puts your standing at risk.”", icon: AlertTriangle, severity: "medium" },
  { day: 21, title: "Call with Portfolio Manager", description: "“Let’s discuss what’s preventing compliance.”", icon: Phone, severity: "high" },
  {
    day: 30,
    title: "Formal Review Initiated",
    description: "Investment under review for capital support, secondary sale, or information rights enforcement",
    icon: FileText,
    severity: "high",
  },
  { day: 45, title: "Consequences Executed", description: "Legal action if warranted", icon: Gavel, severity: "critical" },
];

const SEVERITY = {
  low: { box: "bg-blue-50 border-blue-200", icon: "bg-blue-100 text-blue-600", line: "bg-blue-200" },
  medium: { box: "bg-amber-50 border-amber-200", icon: "bg-amber-100 text-amber-600", line: "bg-amber-200" },
  high: { box: "bg-orange-50 border-orange-200", icon: "bg-orange-100 text-orange-600", line: "bg-orange-200" },
  critical: { box: "bg-red-50 border-red-200", icon: "bg-red-100 text-red-600", line: "bg-red-200" },
};

export function EscalationLadder() {
  return (
    <div className="p-6">
      <h3 className="mb-6 font-serif text-lg font-semibold text-foreground">Escalation Ladder</h3>
      <p className="mb-8 text-sm text-muted-foreground">
        How we handle non-compliance so you don&apos;t have to. You never make these calls—you stay above it.
      </p>
      <div className="relative">
        {STEPS.map((step, index) => {
          const s = SEVERITY[step.severity];
          const Icon = step.icon;
          return (
            <div key={step.day} className="relative flex gap-4 pb-8 last:pb-0">
              {index < STEPS.length - 1 && <div className={cn("absolute top-12 left-5 h-[calc(100%-2rem)] w-0.5", s.line)} />}
              <div className={cn("relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full", s.icon)}>
                <Icon aria-hidden="true" className="size-5" />
              </div>
              <div className={cn("min-w-0 flex-1 rounded-lg border p-4", s.box)}>
                <div className="mb-1 flex flex-wrap items-center gap-3">
                  <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Day {step.day}</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <h4 className="text-sm font-medium text-foreground">{step.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground italic">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-8 rounded-lg border border-primary/10 bg-primary/5 p-4">
        <p className="text-sm text-foreground">
          <span className="font-semibold">Good cop / bad cop.</span> You&apos;re always the good cop. When they finally do comply, you can be
          gracious: <em>&ldquo;I appreciate you getting that over—my team can be pretty persistent.&rdquo;</em>
        </p>
      </div>
    </div>
  );
}
