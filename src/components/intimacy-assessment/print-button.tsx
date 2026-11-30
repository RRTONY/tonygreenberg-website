"use client";

import { Printer } from "lucide-react";

// Ported from the UIIA app's client/src/components/PrintButton.tsx (2026-12-01). The app switched its
// copy protection off around window.print(); that protection isn't carried over (see
// docs/ai/project_intimacy_assessment_port.md), so this just opens the print dialog. uiia.css has the
// app's print styles (white page, no nav, footer, buttons or canvases).

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center gap-2 rounded-md border border-[oklch(0.78_0.15_165)] px-6 py-3 font-display font-medium text-[oklch(0.78_0.15_165)] transition-all hover:border-[oklch(0.78_0.15_165)] hover:bg-[oklch(0.78_0.15_165/0.1)]"
      title="Print or save your results as PDF"
    >
      <Printer aria-hidden="true" className="size-4" />
      Print / Save Results
    </button>
  );
}
