import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ia } from "@/lib/content/intimacy-assessment/nav";

// Ported from the UIIA app's client/src/pages/NotFound.tsx (2026-12-01): a notFound() under
// /intimacy-assessment (an unknown persona id) renders this inside the UIIA layout. A not-found file can't
// export metadata; Next.js adds the noindex robots tag to 404s itself.
export default function IntimacyAssessmentNotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container flex flex-col items-center justify-center pt-32 pb-16 text-center">
        <span className="mb-4 font-mono text-8xl font-bold text-uiia-cyan/20">404</span>
        <h1 className="mb-3 font-display text-2xl font-bold text-foreground">Signal lost</h1>
        <p className="mb-8 max-w-md text-muted-foreground">
          This coordinate doesn&apos;t exist on the map. The terrain you&apos;re looking for may have shifted.
        </p>
        <Link
          href={ia("/")}
          className="inline-flex items-center gap-2 rounded-md bg-uiia-cyan px-6 py-3 font-display font-semibold text-background transition-all hover:bg-[oklch(0.88_0.15_192)]"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Return to Base
        </Link>
      </div>
    </div>
  );
}
