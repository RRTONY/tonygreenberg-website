import "server-only";
import {
  brockHelpTasks,
  brockImpactSummary,
  getEventsByType,
  getTasksByTimeframe,
  prioritizedTasks,
  statusSummary,
  taskSummary,
  type PrioritizedTask,
  type StatusEvent,
  type TaskTimeframe,
} from "../status-data";

// What the Manus app's Command Center (client/src/pages/CommandCenter.tsx, route "/command") read
// from statusData, trimmed to the fields it showed so the client islands get only those.

export type PulseEvent = Pick<StatusEvent, "id" | "type" | "title" | "description" | "investment" | "severity" | "daysActive">;
export type QueueTask = Pick<PrioritizedTask, "id" | "title" | "description" | "linkedInvestment" | "estimatedHours" | "priority">;

const pulse = (e: StatusEvent): PulseEvent => ({
  id: e.id,
  type: e.type,
  title: e.title,
  description: e.description,
  investment: e.investment,
  severity: e.severity,
  daysActive: e.daysActive,
});

/** Same order as the app: emergencies, then crises, then miracles. */
export const commandPulseEvents: PulseEvent[] = [
  ...getEventsByType("emergency"),
  ...getEventsByType("crisis"),
  ...getEventsByType("miracle"),
].map(pulse);

export const commandStatusSummary = {
  emergencies: statusSummary.emergencies,
  crises: statusSummary.crises,
  miracles: statusSummary.miracles,
};

const TIMEFRAMES: TaskTimeframe[] = ["today", "this_week", "next_month", "next_year"];

export const commandTasksByTimeframe = Object.fromEntries(
  TIMEFRAMES.map((tf) => [
    tf,
    getTasksByTimeframe(tf).map(
      (t): QueueTask => ({
        id: t.id,
        title: t.title,
        description: t.description,
        linkedInvestment: t.linkedInvestment,
        estimatedHours: t.estimatedHours,
        priority: t.priority,
      }),
    ),
  ]),
) as Record<TaskTimeframe, QueueTask[]>;

export const commandTaskSummary = {
  critical: taskSummary.criticalTasks,
  thisWeek: taskSummary.today + taskSummary.thisWeek,
  hours: taskSummary.totalHours,
  total: prioritizedTasks.length,
};

export const commandHelp = {
  summary: brockImpactSummary,
  highLeverage: brockHelpTasks.filter((t) => t.netImpact >= 3).slice(0, 4),
  caution: brockHelpTasks.filter((t) => t.netImpact < 3).slice(0, 2),
};
