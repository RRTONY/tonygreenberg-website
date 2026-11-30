import { Download, Eye, File, Folder, MoreHorizontal, Search, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import { documents, type BrockfolioDocument } from "@/lib/content/brockfolio/pages/documents";
import { Button, Input } from "../ui";

// The Manus app's Documents page (client/src/pages/Documents.tsx, route "/documents") as a Server
// Component. In the app the search box, category buttons, upload and row actions did nothing (no
// handlers); they stay inert here. Its `executive-card` class wasn't defined anywhere in the app's CSS,
// so it's left out. framer-motion entrances → tw-animate classes with the same delays.

const STATUS_STYLE: Record<BrockfolioDocument["status"], string> = {
  current: "bg-emerald-50 text-emerald-700 border-emerald-200",
  outdated: "bg-amber-50 text-amber-700 border-amber-200",
  missing: "bg-red-50 text-red-700 border-red-200",
};

const STATUS_LABEL: Record<BrockfolioDocument["status"], string> = {
  current: "Current",
  outdated: "Outdated",
  missing: "Missing",
};

const CATEGORIES = ["All", "Financial", "Legal", "Compliance", "Governance", "Insurance"];

const TH = "px-6 py-4 text-xs font-semibold tracking-wider text-muted-foreground uppercase";

export function DocumentsPage() {
  return (
    <div className="p-8">
      <div className="mb-8 animate-in duration-500 fade-in slide-in-from-top-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">Document Repository</h1>
            <p className="mt-2 text-muted-foreground">Centralized storage for all portfolio documents</p>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Upload aria-hidden="true" className="mr-2 size-4" />
            Upload Document
          </Button>
        </div>
      </div>

      <div className="mb-6 animate-in duration-500 delay-100 fill-mode-both fade-in slide-in-from-bottom-5">
        <div className="relative">
          <Search aria-hidden="true" className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search documents..." aria-label="Search documents" className="w-full max-w-md pl-10" />
        </div>
      </div>

      <div className="mb-8 grid animate-in grid-cols-2 gap-4 duration-500 delay-200 fill-mode-both fade-in slide-in-from-bottom-5 md:grid-cols-4 lg:grid-cols-6">
        {CATEGORIES.map((category) => (
          <Button key={category} variant={category === "All" ? "default" : "outline"} className="justify-start">
            <Folder aria-hidden="true" className="mr-2 size-4" />
            {category}
          </Button>
        ))}
      </div>

      <div className="animate-in duration-500 delay-300 fill-mode-both fade-in slide-in-from-bottom-5">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px]">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className={cn(TH, "text-left")}>Document</th>
                <th className={cn(TH, "text-left")}>Company</th>
                <th className={cn(TH, "text-left")}>Type</th>
                <th className={cn(TH, "text-left")}>Uploaded</th>
                <th className={cn(TH, "text-left")}>Status</th>
                <th className={cn(TH, "text-right")}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc, index) => (
                <tr
                  key={doc.id}
                  className={cn("border-b border-border/50 transition-colors hover:bg-muted/20", index % 2 === 0 ? "bg-background" : "bg-muted/10")}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <File aria-hidden="true" className="size-5 text-primary" />
                      <div>
                        <p className="text-sm font-medium text-foreground">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">{doc.size}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{doc.company}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{doc.type}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{doc.uploadDate}</td>
                  <td className="px-6 py-4">
                    <span className={cn("rounded border px-2 py-0.5 text-xs font-medium", STATUS_STYLE[doc.status])}>{STATUS_LABEL[doc.status]}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm" aria-label="View">
                        <Eye aria-hidden="true" className="size-4" />
                      </Button>
                      <Button variant="ghost" size="sm" aria-label="Download">
                        <Download aria-hidden="true" className="size-4" />
                      </Button>
                      <Button variant="ghost" size="sm" aria-label="More">
                        <MoreHorizontal aria-hidden="true" className="size-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
