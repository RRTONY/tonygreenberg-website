import { UiiaAbout } from "@/components/intimacy-assessment/pages/about";
import { UiiaJsonLd } from "@/components/intimacy-assessment/uiia-json-ld";
import { UIIA_SEO, uiiaMetadata } from "@/lib/content/intimacy-assessment/seo";

// Ported from the UIIA app's client/src/pages/About.tsx ("The Science", 2026-12-01).
const seo = UIIA_SEO.about;

export const metadata = uiiaMetadata(seo);

export default function IntimacyAssessmentAboutPage() {
  return (
    <>
      <UiiaJsonLd {...seo} />
      <UiiaAbout />
    </>
  );
}
