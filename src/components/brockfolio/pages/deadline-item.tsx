import { AlertCircle, Calendar, CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Deadline } from "@/lib/content/brockfolio/pages/deadlines";

// The app's DeadlineItem (client/src/components/DeadlineItem.tsx): one color-coded deadline row.

const STATUS = {
  overdue: { box: "bg-red-50 border-red-200", text: "text-red-700", icon: AlertCircle, iconClass: "text-red-500", badge: "bg-red-100 text-red-700" },
  urgent: { box: "bg-amber-50 border-amber-200", text: "text-amber-700", icon: Clock, iconClass: "text-amber-500", badge: "bg-amber-100 text-amber-700" },
  upcoming: { box: "bg-blue-50 border-blue-200", text: "text-blue-700", icon: Calendar, iconClass: "text-blue-500", badge: "bg-blue-100 text-blue-700" },
  completed: { box: "bg-emerald-50 border-emerald-200", text: "text-emerald-700", icon: CheckCircle2, iconClass: "text-emerald-500", badge: "bg-emerald-100 text-emerald-700" },
};

export function deadlineTimeLabel(status: Deadline["status"], daysRemaining: number): string {
  if (status === "completed") return "Completed";
  if (daysRemaining < 0) return `${Math.abs(daysRemaining)} days overdue`;
  if (daysRemaining === 0) return "Due today";
  if (daysRemaining === 1) return "Due tomorrow";
  return `${daysRemaining} days remaining`;
}

export function DeadlineItem({ title, company, dueDate, daysRemaining, status, type }: Omit<Deadline, "id">) {
  const s = STATUS[status];
  const Icon = s.icon;
  return (
    <div className={cn("cursor-pointer rounded-lg border p-4 transition-all duration-200 hover:shadow-sm", s.box)}>
      <div className="flex items-start gap-4">
        <div className="mt-0.5">
          <Icon aria-hidden="true" className={cn("size-5", s.iconClass)} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h4 className="font-sans text-sm font-medium text-foreground">{title}</h4>
              <p className="mt-0.5 text-sm text-muted-foreground">{company}</p>
            </div>
            <span className={cn("rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap", s.badge)}>{type}</span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
            <span className="text-muted-foreground">Due: {dueDate}</span>
            <span className={cn("font-medium", s.text)}>{deadlineTimeLabel(status, daysRemaining)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
