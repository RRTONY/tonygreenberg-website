import { UiiaResults } from "@/components/intimacy-assessment/pages/results";
import { UIIA_SEO, uiiaMetadata } from "@/lib/content/intimacy-assessment/seo";

// Ported from the UIIA app's client/src/pages/Results.tsx (2026-12-01). Shows only the visitor's own answers
// from this browser tab, so it's noindex and left out of the sitemap (no structured data either).
export const metadata = uiiaMetadata(UIIA_SEO.results);

export default function IntimacyAssessmentResultsPage() {
  return <UiiaResults />;
}
