"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui-client";

// The Deadlines page's status filter (the app's useState + Select). The deadline rows are rendered on
// the server and passed in as children; these pieces only carry status keys.

type Ctx = { filter: string; setFilter: (f: string) => void };
const FilterContext = createContext<Ctx>({ filter: "all", setFilter: () => {} });

export function DeadlineFilterProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState("all");
  return <FilterContext.Provider value={{ filter, setFilter }}>{children}</FilterContext.Provider>;
}

export function DeadlineFilterSelect() {
  const { filter, setFilter } = useContext(FilterContext);
  return (
    <div className="flex items-center gap-3">
      <Filter aria-hidden="true" className="size-4 text-muted-foreground" />
      <Select value={filter} onValueChange={setFilter}>
        <SelectTrigger className="w-40" aria-label="Filter by status">
          <SelectValue placeholder="Filter by status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Deadlines</SelectItem>
          <SelectItem value="overdue">Overdue</SelectItem>
          <SelectItem value="urgent">This Week</SelectItem>
          <SelectItem value="upcoming">Upcoming</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

/** Shows its deadline only when the filter is "all" or matches its status. */
export function DeadlineFilterItem({ status, children }: { status: string; children: ReactNode }) {
  const { filter } = useContext(FilterContext);
  return filter === "all" || filter === status ? <>{children}</> : null;
}

/** "No deadlines match your filter." when none of `statuses` matches the selected filter. */
export function DeadlineFilterEmpty({ statuses }: { statuses: string[] }) {
  const { filter } = useContext(FilterContext);
  const any = filter === "all" ? statuses.length > 0 : statuses.includes(filter);
  return any ? null : <p className="py-8 text-center text-muted-foreground">No deadlines match your filter.</p>;
}
