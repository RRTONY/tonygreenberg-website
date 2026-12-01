import { UiiaHome } from "@/components/intimacy-assessment/pages/home";
import { UiiaJsonLd } from "@/components/intimacy-assessment/uiia-json-ld";
import { UIIA_SEO, uiiaMetadata } from "@/lib/content/intimacy-assessment/seo";

// Ported from the UIIA app's client/src/pages/Home.tsx (2026-12-01).
const seo = UIIA_SEO.home;

export const metadata = uiiaMetadata(seo);

export default function IntimacyAssessmentHomePage() {
  return (
    <>
      <UiiaJsonLd {...seo} />
      <UiiaHome />
    </>
  );
}
