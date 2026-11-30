"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

// The Science page's FAQ (UIIA app, client/src/pages/About.tsx, 2026-12-01): one answer open at a time,
// all closed to start. Change: closed answers stay in the page (hidden) instead of being removed, so the
// answers are in the server HTML (house rule); the open animation is a tw-animate fade.

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="max-w-3xl space-y-2">
      {faqs.map((faq, i) => {
        const open = openFaq === i;
        return (
          <div key={faq.q} className="overflow-hidden rounded-lg border border-border/30">
            <button
              type="button"
              onClick={() => setOpenFaq(open ? null : i)}
              aria-expanded={open}
              aria-controls={`uiia-faq-${i}`}
              className="flex w-full items-center gap-3 p-5 text-left transition-colors hover:bg-secondary/20"
            >
              <span className="flex-1 font-display text-sm font-medium text-foreground">{faq.q}</span>
              {open ? (
                <ChevronUp aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              ) : (
                <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              )}
            </button>
            <div id={`uiia-faq-${i}`} hidden={!open} className="animate-in px-5 pb-5 duration-300 fade-in">
              <p className="text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
