import "./uiia.css";
import { UiiaNav } from "@/components/intimacy-assessment/uiia-nav";
import { uiiaFontVariables } from "@/lib/fonts/uiia-fonts";

// The Unified Intimacy Intelligence Assessment (UIIA), Tony's relationship assessment, ported from its Manus
// app (intimacyassess-tcir3hon.manus.space, source export 2026-12-01) as a self-contained sub-site, same
// pattern as /aqueous and /sake: SiteChrome hides the main site's header and footer under
// /intimacy-assessment, and this is the app's own shell (App.tsx + the Navigation every page rendered).
// The app's providers aren't needed: its AssessmentContext was never read by any page (the assessment
// keeps its own state, see components/intimacy-assessment/assessment/hook/use-assessment.ts) and its
// ThemeProvider only forced dark mode, which uiia.css does on the wrapper. Its ErrorBoundary is the site's
// own error page, and ContentProtection, Toaster and TooltipProvider aren't carried over (see
// docs/ai/project_intimacy_assessment_port.md).
export default function IntimacyAssessmentLayout({ children }: LayoutProps<"/intimacy-assessment">) {
  return (
    <div className={`${uiiaFontVariables} uiia-root min-h-screen bg-background text-foreground antialiased`}>
      <UiiaNav />
      <main>{children}</main>
    </div>
  );
}
