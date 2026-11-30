import { Lock } from "lucide-react";
import type { AddPlaceholders } from "@/lib/content/brockfolio/pages/add";
import { DataEntryForms } from "./add-client";

// The Manus app's Data Entry page (client/src/pages/DataEntry.tsx, route "/add"). The header renders
// on the server; the three forms are a client island (add-client.tsx). Owner only.

export function AddDataPage({ placeholders }: { placeholders: AddPlaceholders }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2 text-3xl font-bold text-white">Add New Data</h1>
        <p className="text-slate-400">Add investments, loans, or art pieces to your portfolio</p>
      </div>
      <DataEntryForms placeholders={placeholders} />
    </div>
  );
}

export function AddDataOwnerOnly() {
  return (
    <div className="flex h-96 items-center justify-center">
      <div className="text-center">
        <Lock aria-hidden="true" className="mx-auto mb-4 size-12 text-white/20" />
        <h1 className="text-xl font-semibold text-white/60">Owner Access Required</h1>
        <p className="mt-2 text-white/40">Adding data is only available to the owner.</p>
      </div>
    </div>
  );
}
