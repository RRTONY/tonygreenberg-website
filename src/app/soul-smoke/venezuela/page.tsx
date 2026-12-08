import { SoulsmokeJsonLd } from "@/components/soulsmoke/soulsmoke-json-ld";
import { VenezuelaGuide } from "@/components/soulsmoke/pages/venezuela";
import { soulsmokeMetadata } from "@/lib/content/soulsmoke/seo";

const seo = {
  path: "/venezuela",
  title: "Venezuela: Cocuy, an ancestral agave spirit | SoulSmoke",
  description: "Explore Venezuela’s cocuy tradition, the agave of Lara and Falcón, its artisans, provenance and cultural preservation.",
};
export const metadata = soulsmokeMetadata(seo);

export default function VenezuelaPage() {
  return (
    <>
      <SoulsmokeJsonLd {...seo} />
      <VenezuelaGuide />
    </>
  );
}
