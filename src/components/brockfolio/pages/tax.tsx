import Link from "next/link";
import { AlertTriangle, BarChart3, CheckCircle2, ChevronRight, Clock, FileCheck, Mail, Receipt, Send, Timer, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  agiReductionTechniques,
  documentPollingData,
  getOverallDocumentCompletion,
  getOverdueDocuments,
  taxStrategies,
  type DocumentRequest,
  type TaxCategory,
} from "@/lib/content/brockfolio/tax-management";
import { bf } from "../nav";
import { Badge, buttonVariants, Card, CardContent, CardHeader, CardTitle } from "../ui";
import { Progress, Tabs, TabsContent, TabsList, TabsTrigger } from "../ui-client";
import { TAX_CATEGORY_ICONS, TaxCategoryFilter, TaxCategoryItem, TaxCategoryProvider } from "./tax-client";

// The Manus app's Tax Management page (client/src/pages/TaxManagement.tsx, route "/tax") as a Server
// Component: strategies, AGI techniques and document polling render on the server after the gate.
// Islands: the category filter (tax-client.tsx) and the Radix tabs.
// Changes: the "Escalate" and "Send Reminder" buttons sat inside the card links and did nothing but
// follow the link; they are drawn the same but are part of the link (no button inside a link). The
// ⏱ / 📊 emoji are lucide icons (Timer, BarChart3). Readability fix: the app's navy #181D45 headings and
// list text sat on the dark page and cards (near invisible); they use the foreground color here (the
// overdue rows keep navy on their white background). framer-motion → CSS: staggered fade/slide entrances.

const CATEGORY_COLORS: Record<TaxCategory, string> = {
  Deferral: "bg-[#5670A3]/10 text-[#5670A3] border-[#5670A3]/30",
  Deduction: "bg-[#926F89]/10 text-[#926F89] border-[#926F89]/30",
  Credit: "bg-emerald-100 text-emerald-700 border-emerald-300",
  Exclusion: "bg-[#181D45]/10 text-foreground border-[#181D45]/30",
  Conversion: "bg-[#D9C0B9]/30 text-[#926F89] border-[#D9C0B9]",
  Charitable: "bg-rose-100 text-rose-700 border-rose-300",
  "Real Estate": "bg-amber-100 text-amber-700 border-amber-300",
  Retirement: "bg-[#5670A3]/10 text-[#5670A3] border-[#5670A3]/30",
  Business: "bg-[#181D45]/10 text-foreground border-[#181D45]/30",
  International: "bg-[#926F89]/10 text-[#926F89] border-[#926F89]/30",
};

const CATEGORIES: (TaxCategory | "All")[] = ["All", "Deferral", "Deduction", "Exclusion", "Charitable", "Real Estate", "Retirement", "Business", "International"];

const STAGGER = ["delay-0", "delay-50", "delay-100", "delay-150", "delay-200", "delay-250", "delay-300", "delay-350", "delay-400", "delay-450", "delay-500"];
const stagger = (i: number) => STAGGER[Math.min(i, STAGGER.length - 1)];

export const complexityClass = (c: string) =>
  c === "Low" ? "text-emerald-600 border-emerald-300" : c === "Medium" ? "text-amber-600 border-amber-300" : "text-rose-600 border-rose-300";

export const timingClass = (t: string) =>
  t === "Year-End" ? "text-amber-600 border-amber-300" : t === "Ongoing" ? "text-emerald-600 border-emerald-300" : "text-[#5670A3] border-[#5670A3]/30";

export const docStatusClass = (s: DocumentRequest["status"]) =>
  s === "Received"
    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
    : s === "Overdue"
      ? "bg-rose-50 text-rose-700 border border-rose-200"
      : s === "Requested"
        ? "bg-amber-50 text-amber-700 border border-amber-200"
        : s === "N/A"
          ? "bg-gray-50 text-gray-500 border border-gray-200"
          : "bg-[#F0E1DC]/50 text-[#926F89] border border-[#D9C0B9]";

function DocStatusIcon({ status }: { status: DocumentRequest["status"] }) {
  if (status === "Received") return <CheckCircle2 aria-hidden="true" className="size-3" />;
  if (status === "Overdue") return <AlertTriangle aria-hidden="true" className="size-3" />;
  if (status === "Requested" || status === "Pending") return <Clock aria-hidden="true" className="size-3" />;
  return null;
}

function CategoryIcon({ category }: { category: string }) {
  const Icon = TAX_CATEGORY_ICONS[category];
  return Icon ? <Icon aria-hidden="true" className="size-4" /> : null;
}

export function TaxPage() {
  const overallCompletion = getOverallDocumentCompletion();
  const overdueDocuments = getOverdueDocuments();
  const hasOverdue = overdueDocuments.length > 0;

  return (
    <div className="space-y-8">
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#926F89]">
          <Receipt aria-hidden="true" className="size-4" />
          <span className="tracking-wider uppercase">Tax Management</span>
        </div>
        <h1 className="font-serif text-4xl text-foreground md:text-5xl">
          Tax Relief & <span className="text-[#5670A3]">AGI Optimization</span>
        </h1>
        <p className="mt-2 max-w-2xl text-[#926F89]">Comprehensive tax strategies, AGI reduction techniques, and automated document collection</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Link href={bf("/tax")} className="block h-full animate-in delay-100 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
          <Card className="h-full border-0 bg-linear-to-br from-[#5670A3] to-[#181D45] text-white">
            <CardContent className="p-6">
              <div className="mb-1 text-sm font-medium tracking-wider text-[#D9C0B9] uppercase">Available Strategies</div>
              <div className="text-4xl font-bold">{taxStrategies.length}</div>
              <div className="mt-1 text-sm text-[#D9C0B9]">Tax relief options</div>
            </CardContent>
          </Card>
        </Link>
        <Link href={bf("/tax")} className="block h-full animate-in delay-200 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
          <Card className="h-full border-0 bg-linear-to-br from-[#926F89] to-[#5670A3] text-white">
            <CardContent className="p-6">
              <div className="mb-1 text-sm font-medium tracking-wider text-[#F0E1DC] uppercase">AGI Reducers</div>
              <div className="text-4xl font-bold">{agiReductionTechniques.length}</div>
              <div className="mt-1 text-sm text-[#F0E1DC]">Active techniques</div>
            </CardContent>
          </Card>
        </Link>
        <Link href={bf("/documents")} className="block h-full animate-in delay-300 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
          <Card className="h-full border-[#D9C0B9]">
            <CardContent className="p-6">
              <div className="mb-1 text-sm font-medium tracking-wider text-[#926F89] uppercase">Document Completion</div>
              <div className="text-4xl font-bold text-foreground">{overallCompletion}%</div>
              <Progress value={overallCompletion} className="mt-2 h-2" aria-label="Document completion" />
            </CardContent>
          </Card>
        </Link>
        <Link href={bf("/documents")} className="block h-full animate-in delay-400 duration-500 fill-mode-both fade-in slide-in-from-bottom-5">
          <Card className={cn("h-full", hasOverdue ? "border-rose-300 bg-rose-50" : "border-emerald-300 bg-emerald-50")}>
            <CardContent className="p-6">
              <div className={cn("mb-1 text-sm font-medium tracking-wider uppercase", hasOverdue ? "text-rose-600" : "text-emerald-600")}>Overdue Documents</div>
              <div className={cn("text-4xl font-bold", hasOverdue ? "text-rose-700" : "text-emerald-700")}>{overdueDocuments.length}</div>
              <div className={cn("mt-1 text-sm", hasOverdue ? "text-rose-600" : "text-emerald-600")}>{hasOverdue ? "Need escalation" : "All current"}</div>
            </CardContent>
          </Card>
        </Link>
      </div>

      <Tabs defaultValue="strategies" className="space-y-6">
        <div className="overflow-x-auto">
          <TabsList className="bg-[#F0E1DC]/50 p-1">
            <TabsTrigger value="strategies" className="data-[state=active]:bg-white data-[state=active]:text-[#181D45]">
              <Receipt aria-hidden="true" className="mr-2 size-4" />
              Tax Strategies
            </TabsTrigger>
            <TabsTrigger value="agi" className="data-[state=active]:bg-white data-[state=active]:text-[#181D45]">
              <TrendingDown aria-hidden="true" className="mr-2 size-4" />
              AGI Reduction
            </TabsTrigger>
            <TabsTrigger value="documents" className="data-[state=active]:bg-white data-[state=active]:text-[#181D45]">
              <FileCheck aria-hidden="true" className="mr-2 size-4" />
              Document Polling
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="strategies" className="space-y-6">
          <TaxCategoryProvider>
            <TaxCategoryFilter categories={CATEGORIES} />
            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {taxStrategies.map((strategy, index) => (
                <TaxCategoryItem key={strategy.id} category={strategy.category}>
                  <Link href={bf("/tax")} className={cn("block h-full animate-in duration-500 fill-mode-both fade-in slide-in-from-bottom-5", stagger(index))}>
                    <Card className="h-full cursor-pointer border-[#D9C0B9]/50 transition-shadow hover:border-cyan-500/30 hover:shadow-lg">
                      <CardHeader className="pb-3">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className={cn("border", CATEGORY_COLORS[strategy.category])}>
                              <CategoryIcon category={strategy.category} />
                              <span className="ml-1">{strategy.category}</span>
                            </Badge>
                            {strategy.agiReduction && (
                              <Badge variant="outline" className="border-emerald-300 text-emerald-600">
                                AGI Reducer
                              </Badge>
                            )}
                          </div>
                          <Badge variant="outline" className={complexityClass(strategy.complexity)}>
                            {strategy.complexity}
                          </Badge>
                        </div>
                        <CardTitle as="h3" className="mt-2 text-lg text-foreground">
                          {strategy.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-sm text-[#926F89]">{strategy.description}</p>
                        <div className="rounded-lg bg-[#F0E1DC]/50 p-3">
                          <div className="mb-1 text-xs font-medium tracking-wider text-[#926F89] uppercase">Estimated Savings</div>
                          <div className="text-lg font-bold text-[#5670A3]">{strategy.estimatedSavings}</div>
                        </div>
                        <div className="space-y-2">
                          <div className="text-xs font-medium text-[#926F89]">Requirements</div>
                          <ul className="space-y-1 text-sm text-foreground">
                            {strategy.requirements.slice(0, 3).map((req) => (
                              <li key={req} className="flex items-start gap-2">
                                <ChevronRight aria-hidden="true" className="mt-1 size-3 shrink-0 text-[#5670A3]" />
                                <span>{req}</span>
                              </li>
                            ))}
                            {strategy.requirements.length > 3 && (
                              <li className="text-xs text-[#926F89]">+{strategy.requirements.length - 3} more requirements</li>
                            )}
                          </ul>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#926F89]">
                          <span className="inline-flex items-center gap-1">
                            <Timer aria-hidden="true" className="size-3" /> {strategy.timeToImplement}
                          </span>
                          {strategy.annualLimit && (
                            <span className="inline-flex items-center gap-1">
                              <BarChart3 aria-hidden="true" className="size-3" /> Limit: {strategy.annualLimit}
                            </span>
                          )}
                        </div>
                        {strategy.notes && <div className="border-l-2 border-[#5670A3] pl-2 text-xs text-[#5670A3] italic">{strategy.notes}</div>}
                      </CardContent>
                    </Card>
                  </Link>
                </TaxCategoryItem>
              ))}
            </div>
          </TaxCategoryProvider>
        </TabsContent>

        <TabsContent value="agi" className="space-y-6">
          <Card className="border-[#D9C0B9]">
            <CardHeader>
              <CardTitle as="h2" className="text-foreground">
                AGI Reduction Techniques
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {agiReductionTechniques.map((technique, index) => (
                  <Link
                    href={bf("/tax")}
                    key={technique.id}
                    className={cn(
                      "flex animate-in cursor-pointer items-start gap-4 rounded-lg bg-[#F0E1DC]/30 p-4 transition-colors duration-500 fill-mode-both fade-in slide-in-from-left-5 hover:border-cyan-500/30 hover:bg-[#F0E1DC]/50",
                      stagger(index * 2),
                    )}
                  >
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#5670A3]/10">
                      <TrendingDown aria-hidden="true" className="size-6 text-[#5670A3]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-foreground">{technique.name}</h3>
                        <Badge variant="outline" className={timingClass(technique.timing)}>
                          {technique.timing}
                        </Badge>
                      </div>
                      <p className="mb-2 text-sm text-[#926F89]">{technique.description}</p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                        <span className="font-medium text-[#5670A3]">Max Reduction: {technique.maxReduction}</span>
                        <span className="text-[#926F89]">Applies to: {technique.applicability}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-6">
          {hasOverdue && (
            <Card className="border-rose-300 bg-rose-50">
              <CardHeader>
                <CardTitle as="h2" className="flex items-center gap-2 text-rose-700">
                  <AlertTriangle aria-hidden="true" className="size-5" />
                  Overdue Documents Requiring Escalation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {overdueDocuments.map((doc) => (
                    <Link
                      href={bf("/documents")}
                      key={doc.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rose-200 bg-white p-3 transition-colors hover:border-cyan-500/30"
                    >
                      <div>
                        <div className="font-medium text-[#181D45]">{doc.investmentName}</div>
                        <div className="text-sm text-rose-600">{doc.documentType}</div>
                        <div className="text-xs text-[#926F89]">
                          Due: {doc.dueDate} • {doc.remindersSent} reminders sent
                        </div>
                      </div>
                      <span className={cn(buttonVariants({ size: "sm", variant: "outline" }), "border-rose-300 text-rose-600")}>
                        <Mail aria-hidden="true" className="mr-1 size-4" />
                        Escalate
                      </span>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="space-y-4">
            {documentPollingData.map((investment, index) => (
              <Link
                href={bf("/documents")}
                key={investment.investmentId}
                className={cn("block h-full animate-in duration-500 fill-mode-both fade-in slide-in-from-bottom-5", stagger(index * 2))}
              >
                <Card className="h-full cursor-pointer border-[#D9C0B9]/50 transition-colors hover:border-cyan-500/30">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <CardTitle as="h3" className="text-lg text-foreground">
                          {investment.investmentName}
                        </CardTitle>
                        <div className="text-sm text-[#926F89]">
                          Last polled: {investment.lastPolled} • Next: {investment.nextPollDate}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-[#5670A3]">{investment.completionPercent}%</div>
                        <div className="text-xs text-[#926F89]">
                          {investment.totalReceived}/{investment.totalRequired} docs
                        </div>
                      </div>
                    </div>
                    <Progress value={investment.completionPercent} className="mt-2 h-2" aria-label={`${investment.investmentName} documents`} />
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                      {investment.documents.map((doc) => (
                        <div key={doc.id} className={cn("rounded-lg p-2 text-xs", docStatusClass(doc.status))}>
                          <div className="mb-1 flex items-center gap-1">
                            <DocStatusIcon status={doc.status} />
                            <span className="font-medium">{doc.status}</span>
                          </div>
                          <div className="truncate">{doc.documentType}</div>
                          {doc.remindersSent > 0 && (
                            <div className="mt-1 text-[10px]">
                              {doc.remindersSent} reminder{doc.remindersSent > 1 ? "s" : ""} sent
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex justify-end">
                      <span className={cn(buttonVariants({ size: "sm", variant: "outline" }), "text-[#5670A3]")}>
                        <Send aria-hidden="true" className="mr-1 size-4" />
                        Send Reminder
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
