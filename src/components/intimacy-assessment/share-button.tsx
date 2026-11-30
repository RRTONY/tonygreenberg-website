"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Share2 } from "lucide-react";
import { ia } from "@/lib/content/intimacy-assessment/nav";

// Ported from the UIIA app's client/src/components/ShareButton.tsx (2026-12-01): shares the assessment link
// (never the visitor's results) with the phone's share sheet, or copies it. Unchanged; the link now points
// at /intimacy-assessment/assessment on this site.

const SHARE_TEXT =
  "I just mapped my intimacy landscape with the Unified Intimacy Intelligence Assessment — 15 questions, 10 minutes, decades of science. Try it:";

export function ShareButton() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${ia("/assessment")}`;
    // Native share sheet first (phones)
    if (navigator.share) {
      try {
        await navigator.share({ title: "Unified Intimacy Intelligence Assessment", text: SHARE_TEXT, url: shareUrl });
        return;
      } catch {
        // Cancelled or not supported: fall through to the clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(`${SHARE_TEXT} ${shareUrl}`);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      // Last resort: let the visitor copy it by hand
      window.prompt("Copy this link to share:", shareUrl);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center justify-center gap-2 rounded-md border border-uiia-violet px-6 py-3 font-display font-medium text-uiia-violet transition-all hover:bg-[oklch(0.60_0.22_285/0.1)]"
      title="Share the assessment with someone"
    >
      {copied ? (
        <>
          <Check aria-hidden="true" className="size-4" />
          Link Copied
        </>
      ) : (
        <>
          <Share2 aria-hidden="true" className="size-4" />
          Share Assessment
        </>
      )}
    </button>
  );
}
