"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, FileText, FlaskConical, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/liquidsun/motion";
import { DOMAIN_VALIDITY } from "@/lib/content/intimacy-assessment/assessment-data";
import { signal, type SignalHex } from "@/lib/content/intimacy-assessment/palette";

// The Science page's "Five research domains" list (UIIA app, client/src/pages/About.tsx, 2026-12-01): one
// open at a time, the first open to start. Change: closed panels stay in the page (hidden) instead of being
// removed, so every instrument, statistic and paper is in the server HTML for search engines (house rule);
// framer-motion's open animation is a tw-animate fade.

const domainColors: Record<number, SignalHex> = { 1: "#00F0FF", 2: "#8B5CF6", 3: "#FF6B5A", 4: "#22D3A8", 5: "#F59E0B" };
const domainWeights: Record<number, string> = { 1: "30%", 2: "25%", 3: "20%", 4: "15%", 5: "10%" };
const domainIds = [1, 2, 3, 4, 5];

export function DomainValidityList() {
  const [openDomain, setOpenDomain] = useState<number | null>(1);

  return (
    <div className="max-w-4xl space-y-3">
      {domainIds.map((id) => {
        const dv = DOMAIN_VALIDITY[id];
        const isOpen = openDomain === id;
        const c = signal(domainColors[id]);
        const panelId = `uiia-domain-${id}`;
        return (
          <Reveal
            key={id}
            margin="0px"
            delay={id * 0.05}
            enter="animate-in fade-in slide-in-from-left-5 duration-400 fill-mode-both"
            className="overflow-hidden rounded-lg border border-border/30 bg-card/20"
          >
            <button
              type="button"
              onClick={() => setOpenDomain(isOpen ? null : id)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-secondary/20"
            >
              <div className={`flex size-12 shrink-0 items-center justify-center rounded-md font-mono text-sm font-bold ${c.tile}`}>
                {domainWeights[id]}
              </div>
              <div className="flex-1">
                <h3 className="font-display font-semibold text-foreground">{dv.domain}</h3>
                <p className="font-mono text-xs text-muted-foreground">{dv.primaryInstrument}</p>
              </div>
              {isOpen ? (
                <ChevronUp aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              ) : (
                <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              )}
            </button>
            <div id={panelId} hidden={!isOpen} className="animate-in px-5 pb-6 duration-300 fade-in">
              {/* Psychometric Data */}
              <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  ["Internal Consistency", dv.cronbachAlpha],
                  ["Test-Retest Reliability", dv.testRetestReliability],
                  ["Sample Size", dv.sampleSize],
                  ["Cross-Cultural Validation", dv.crossCulturalValidation],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-md bg-secondary/30 p-3">
                    <span className="mb-1 block font-mono text-xs text-muted-foreground">{label}</span>
                    <span className="text-sm font-medium text-foreground">{value}</span>
                  </div>
                ))}
              </div>

              {/* Validity & Effect Size */}
              <div className="mb-5 rounded-md border border-border/30 bg-secondary/10 p-4">
                <div className="mb-2 flex items-start gap-2">
                  <FlaskConical aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${c.text}`} />
                  <div>
                    <span className="block font-mono text-xs text-muted-foreground">Validity Type</span>
                    <span className="text-sm text-foreground">{dv.validityType}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <TrendingUp aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${c.text}`} />
                  <div>
                    <span className="block font-mono text-xs text-muted-foreground">Effect Size</span>
                    <span className="text-sm text-foreground">{dv.effectSize}</span>
                  </div>
                </div>
              </div>

              {/* Key Researchers */}
              <div className="mb-5">
                <span className="mb-2 block font-mono text-xs text-muted-foreground">Key Researchers</span>
                <div className="flex flex-wrap gap-2">
                  {dv.keyResearchers.map((r) => (
                    <span key={r} className="rounded-full bg-secondary/40 px-2 py-1 text-xs text-muted-foreground">
                      {r}
                    </span>
                  ))}
                </div>
              </div>

              {/* Seminal Papers */}
              <div>
                <span className="mb-3 block font-mono text-xs text-muted-foreground">Seminal Publications</span>
                <div className="space-y-3">
                  {dv.seminalPapers.map((paper) => (
                    <div key={paper.title} className="flex items-start gap-2">
                      <FileText aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/50" />
                      <div>
                        <p className="text-sm leading-snug font-medium text-foreground">{paper.title}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {paper.authors} ({paper.year})
                        </p>
                        <p className="text-xs text-muted-foreground/60">{paper.journal}</p>
                        {paper.doi && (
                          <a
                            href={`https://doi.org/${paper.doi}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`mt-0.5 inline-block text-xs hover:underline ${c.text}`}
                          >
                            DOI: {paper.doi}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
