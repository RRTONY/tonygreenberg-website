import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { EngageAudit } from "@/components/marketing/engage-audit";
import { RelatedPages } from "@/components/marketing/related-pages";
import { ClientProofBand } from "@/components/marketing/client-proof-band";

// Ported from legacy client/src/pages/Engage.tsx ("The Gate"). See
// engage-audit.tsx for what was and wasn't carried over.
export const metadata: Metadata = {
  title: "The Gate — Engagement Audit",
  description:
    "Seven out of ten inquiries don't qualify. Before you book a meeting with Tony Greenberg, prove you're ready.",
  alternates: { canonical: "/engage" },
};

const INQUIRY_EMAIL = "tony@impactsoul.is";
const INQUIRY_SUBJECT = "Business inquiry";
const INQUIRY_BODY = "What I’m building:\r\n\r\nWhat’s stuck:\r\n\r\nWhat I’ve already tried:\r\n";
const inquiryHref = `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(INQUIRY_SUBJECT)}&body=${encodeURIComponent(INQUIRY_BODY)}`;

export default function EngagePage() {
  return (
    <div>
      <section className="bg-linear-135 from-[#0A0A10] via-[#111118] to-[#1A1A24] px-6 pt-16 pb-12 text-center sm:px-10">
        <p className="mb-[1.2rem] font-mono text-[0.72rem]/[1.85] tracking-[0.25em] text-brand-gold-light uppercase">
          The Gate
        </p>
        <h1 className="mx-auto mb-4 max-w-[43.75rem] font-heading text-[2rem]/[1.2] font-bold text-[#F5F0E0] sm:text-[3.2rem]/[1.2]">
          Tell me what you’re building.
        </h1>
        <p className="mx-auto max-w-[35rem] text-[1.1rem]/[1.7] text-[#F5F0E0]/65">
          Tell me what’s stuck and what you’ve already tried. A few sentences are enough.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a
            href={inquiryHref}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#e7cd8c] px-5 py-2 font-mono text-sm font-bold text-[#21180f] hover:bg-[#ffe5aa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Mail aria-hidden="true" className="size-4" />
            Email me
          </a>
          <a
            href="#engagement-audit"
            className="inline-flex min-h-11 items-center justify-center text-sm text-[#ffe5aa] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Take the engagement audit
          </a>
        </div>
        <p className="mt-3 text-sm text-[#F5F0E0]/80">
          Opens your email app. Or write to <span className="select-all">{INQUIRY_EMAIL}</span>.
        </p>
      </section>

      <ClientProofBand tone="dark" />

      <div id="engagement-audit" className="scroll-mt-24">
        <EngageAudit />
      </div>

      <RelatedPages path="/engage" tone="light" />
    </div>
  );
}
