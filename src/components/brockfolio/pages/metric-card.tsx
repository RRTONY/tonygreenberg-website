import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// The app's MetricCard (client/src/components/MetricCard.tsx): oversized number, colored left border,
// optional trend. Its "executive-card" class had no CSS in the app, so it's left out (no visual change).

const VARIANT = {
  default: "border-l-4 border-l-primary",
  success: "border-l-4 border-l-emerald-500",
  warning: "border-l-4 border-l-amber-500",
  critical: "border-l-4 border-l-red-500",
};

export function MetricCard({
  label,
  value,
  change,
  changeLabel,
  icon,
  variant = "default",
}: {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: ReactNode;
  variant?: keyof typeof VARIANT;
}) {
  const trendColor =
    change === undefined ? "" : change > 0 ? "text-emerald-600" : change < 0 ? "text-red-600" : "text-muted-foreground";
  const TrendIcon = change === undefined ? null : change > 0 ? ArrowUp : change < 0 ? ArrowDown : Minus;
  return (
    <div className={cn("p-6 transition-all duration-300", VARIANT[variant])}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="metric-label mb-2">{label}</p>
          <p className="metric-value text-foreground">{value}</p>
          {(change !== undefined || changeLabel) && (
            <div className="mt-3 flex items-center gap-2">
              {change !== undefined && (
                <span className={cn("flex items-center gap-1 text-sm font-medium", trendColor)}>
                  {TrendIcon && <TrendIcon aria-hidden="true" className="size-4" />}
                  {Math.abs(change)}%
                </span>
              )}
              {changeLabel && <span className="text-sm text-muted-foreground">{changeLabel}</span>}
            </div>
          )}
        </div>
        {icon && <div className="flex size-12 items-center justify-center rounded-lg bg-primary/5 text-primary">{icon}</div>}
      </div>
    </div>
  );
}
