import Link from "next/link";
import { UiiaFooterMark } from "@/components/intimacy-assessment/uiia-logo";

// The footer each UIIA page drew for itself (no shared component in the app), ported from Home.tsx,
// About.tsx / Results.tsx and Personas.tsx (2026-12-01). The three versions differ slightly, and each page
// keeps its own: "home" has the mark, "v2.0 — February 2026" and the longer disclaimer; "standard" (About,
// Results) says "v2.0" with the short disclaimer; "personas" says "v1.0" with no disclaimer. The
// Assessment page had none. TonyGreenberg.com links open this site's home in the same tab (see uiia-nav).

type Variant = "home" | "standard" | "personas";

const linkClass = "transition-colors hover:text-foreground";

export function UiiaFooter({ variant }: { variant: Variant }) {
  const isHome = variant === "home";
  return (
    <footer className="border-t border-border py-12">
      <div className="container flex flex-col items-center justify-between gap-6 md:flex-row">
        {isHome ? (
          <div className="flex items-center gap-3">
            <UiiaFooterMark />
            <span className="text-sm text-muted-foreground">Unified Intimacy Intelligence Assessment</span>
          </div>
        ) : (
          <span className="text-sm text-muted-foreground">Unified Intimacy Intelligence Assessment</span>
        )}
        <div
          className={
            isHome
              ? "flex items-center gap-6 text-sm text-muted-foreground"
              : "flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground md:justify-end"
          }
        >
          <Link href="/" className={linkClass}>
            TonyGreenberg.com
          </Link>
          <span className="text-border">|</span>
          <a href="https://impactsoul.is" target="_blank" rel="noopener noreferrer" className={linkClass}>
            ImpactSoul.is
          </a>
          <span className="text-border">|</span>
          <span>{isHome ? "v2.0 — February 2026" : variant === "personas" ? "v1.0" : "v2.0"}</span>
        </div>
      </div>
      {variant !== "personas" && (
        <div className="container mt-6">
          <p className="max-w-3xl text-xs text-muted-foreground/60">
            Part of the{" "}
            <Link
              href="/"
              className="text-muted-foreground/80 underline underline-offset-2 transition-colors hover:text-foreground"
            >
              Tony Greenberg
            </Link>{" "}
            self-discovery ecosystem. This assessment synthesizes research from leading relationship scientists, sex
            researchers, and attachment theorists.{" "}
            {isHome
              ? "It is not a substitute for professional mental health support, but a tool for self-awareness and growth."
              : "It is not a substitute for professional mental health support."}
          </p>
        </div>
      )}
    </footer>
  );
}
