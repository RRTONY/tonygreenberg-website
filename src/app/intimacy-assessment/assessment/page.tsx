import { UiiaAssessment } from "@/components/intimacy-assessment/assessment/assessment";
import { UiiaJsonLd } from "@/components/intimacy-assessment/uiia-json-ld";
import { UIIA_SEO, uiiaMetadata } from "@/lib/content/intimacy-assessment/seo";

// Ported from the UIIA app's client/src/pages/Assessment.tsx (2026-12-01). Free, no payment step (as on live).
const seo = UIIA_SEO.assessment;

export const metadata = uiiaMetadata(seo);

export default function IntimacyAssessmentAssessmentPage() {
  return (
    <>
      <UiiaJsonLd {...seo} />
      <UiiaAssessment />
    </>
  );
}
