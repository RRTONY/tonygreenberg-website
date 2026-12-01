import { Calendar, List, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { allDeadlines } from "@/lib/content/brockfolio/pages/deadlines";
import { Button } from "../ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui-client";
import { DeadlineItem } from "./deadline-item";
import { DeadlineFilterEmpty, DeadlineFilterItem, DeadlineFilterProvider, DeadlineFilterSelect } from "./deadlines-client";
import { EscalationLadder } from "./escalation-ladder";

// The Manus app's Deadlines page (client/src/pages/Deadlines.tsx, route "/deadlines") as a Server
// Component. The status filter is the client island (deadlines-client.tsx); every row is rendered here.
// "Add Deadline" had no handler in the app and stays a plain button. framer-motion → CSS: the header,
// stats, list (from the left) and ladder (from the right) slide in with the app's delays.

const STATS = [
  { status: "overdue", label: "Overdue", border: "border-l-red-500", text: "text-red-600" },
  { status: "urgent", label: "This Week", border: "border-l-amber-500", text: "text-amber-600" },
  { status: "upcoming", label: "Upcoming", border: "border-l-blue-500", text: "text-blue-600" },
] as const;

export function DeadlinesPage() {
  return (
    <DeadlineFilterProvider>
      <div className="p-4 md:p-8">
        <div className="mb-8 animate-in duration-500 fade-in slide-in-from-top-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">Deadline Protection</h1>
              <p className="mt-2 text-muted-foreground">Track every deadline across your entire portfolio</p>
            </div>
            <Button type="button" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus aria-hidden="true" className="mr-2 size-4" />
              Add Deadline
            </Button>
          </div>
        </div>

        <div className="mb-8 grid animate-in grid-cols-3 gap-4 delay-100 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
          {STATS.map((s) => (
            <div key={s.status} className={cn("border-l-4 p-4", s.border)}>
              <p className="text-sm font-medium tracking-wider text-muted-foreground uppercase">{s.label}</p>
              <p className={cn("mt-1 text-3xl font-semibold tabular-nums", s.text)}>{allDeadlines.filter((d) => d.status === s.status).length}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="animate-in delay-200 duration-500 fill-mode-both fade-in slide-in-from-left-5 lg:col-span-2">
            <Tabs defaultValue="list" className="w-full">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <TabsList>
                  <TabsTrigger value="list" className="gap-2">
                    <List aria-hidden="true" className="size-4" />
                    List
                  </TabsTrigger>
                  <TabsTrigger value="calendar" className="gap-2">
                    <Calendar aria-hidden="true" className="size-4" />
                    Calendar
                  </TabsTrigger>
                </TabsList>
                <DeadlineFilterSelect />
              </div>

              <TabsContent value="list" className="mt-0">
                <div className="space-y-4 p-6">
                  <DeadlineFilterEmpty statuses={allDeadlines.map((d) => d.status)} />
                  {allDeadlines.map(({ id, ...deadline }) => (
                    <DeadlineFilterItem key={id} status={deadline.status}>
                      <DeadlineItem {...deadline} />
                    </DeadlineFilterItem>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="calendar" className="mt-0">
                <div className="p-8">
                  <div className="py-12 text-center">
                    <Calendar aria-hidden="true" className="mx-auto mb-4 size-12 text-muted-foreground" />
                    <h3 className="mb-2 text-lg font-medium text-foreground">Calendar View</h3>
                    <p className="text-sm text-muted-foreground">Calendar visualization coming soon. Use the list view to manage deadlines.</p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="animate-in delay-300 duration-500 fill-mode-both fade-in slide-in-from-right-5">
            <EscalationLadder />
          </div>
        </div>
      </div>
    </DeadlineFilterProvider>
  );
}
