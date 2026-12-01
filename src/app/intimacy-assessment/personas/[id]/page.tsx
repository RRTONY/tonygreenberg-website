import { notFound } from "next/navigation";
import { UiiaPersonas } from "@/components/intimacy-assessment/pages/personas";
import { UiiaJsonLd } from "@/components/intimacy-assessment/uiia-json-ld";
import { getPersona, personas } from "@/lib/content/intimacy-assessment/personas";
import { uiiaMetadata } from "@/lib/content/intimacy-assessment/seo";

// The app's /personas/:id route (App.tsx), which rendered the Example Profiles page but ignored the id.
// Here it opens the Example Profiles page on that persona (sarah, marcus, jordan); any other id is a 404.
// Title and description are the persona's own name, card line and attachment summary from the page.

export const dynamicParams = false;

export function generateStaticParams() {
  return personas.map((p) => ({ id: p.id }));
}

function personaSeo(id: string) {
  const p = getPersona(id);
  if (!p) return null;
  return {
    path: `/personas/${p.id}`,
    title: `${p.name}, ${p.age}, ${p.title}`,
    description: `${p.tagline}. ${p.attachment.description}`,
  };
}

export async function generateMetadata({ params }: PageProps<"/intimacy-assessment/personas/[id]">) {
  const seo = personaSeo((await params).id);
  return seo ? uiiaMetadata(seo) : {};
}

export default async function IntimacyAssessmentPersonaPage({ params }: PageProps<"/intimacy-assessment/personas/[id]">) {
  const { id } = await params;
  const seo = personaSeo(id);
  if (!seo) notFound();
  return (
    <>
      <UiiaJsonLd {...seo} />
      <UiiaPersonas initialId={id} />
    </>
  );
}
