import { UiiaPersonas } from "@/components/intimacy-assessment/pages/personas";
import { UiiaJsonLd } from "@/components/intimacy-assessment/uiia-json-ld";
import { UIIA_SEO, uiiaMetadata } from "@/lib/content/intimacy-assessment/seo";

// Ported from the UIIA app's client/src/pages/Personas.tsx ("Example Profiles", 2026-12-01).
const seo = UIIA_SEO.personas;

export const metadata = uiiaMetadata(seo);

export default function IntimacyAssessmentPersonasPage() {
  return (
    <>
      <UiiaJsonLd {...seo} />
      <UiiaPersonas />
    </>
  );
}
