"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Globe, Leaf, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/components/soulsmoke/soulsmoke-providers";
import { ss } from "@/lib/content/soulsmoke/nav";

const sources = [
  { name: "FUSAGRI · Programa Agave cocui", url: "https://www.fusagri.com/en/bioeconomia-post/experiencias-lac/", en: "Pecaya’s agave ecology, artisans and designation of origin.", es: "Ecología del agave, artesanos y denominación de origen de Pecaya." },
  { name: "ASIPI · Cocuy Pecayero", url: "https://asipi.org/biblioteca/es/indicacion-geo/cocuy-pecayero/", en: "Protected territory and producer association ASOFACOCUY.", es: "Territorio protegido y asociación de productores ASOFACOCUY." },
  { name: "La Prensa de Lara · Mujeres indígenas", url: "https://laprensadelara.com/locales/mujeres-indigenas-figura-de-autoridad/", en: "Gayón community authorities Rigoberto Rivero and Milexa Arrieche.", es: "Autoridades comunitarias gayonas Rigoberto Rivero y Milexa Arrieche." },
  { name: "La Prensa de Lara · Recuperación lingüística", url: "https://laprensadelara.com/locales/comunidades-indigenas-impulsan-recuperacion-linguistica-ante-la-perdida-de-palabras/", en: "Maíta Daniela Mejías and community language revitalization.", es: "Maíta Daniela Mejías y revitalización lingüística comunitaria." },
  { name: "MPPRE · Siquisique", url: "https://mppre.gob.ve/publicacion/8246-0", en: "March 2026 reporting on the Maestro Ayamán collective and cocuy export development.", es: "Informe de marzo de 2026 sobre el colectivo Maestro Ayamán y el desarrollo exportador del cocuy." },
  { name: "Otilca · Homenaje al cocuy", url: "https://radio.otilca.org/chacao-marca-un-precedente-en-venezuela-al-rendir-el-primer-homenaje-institucional-al-cocuy/", en: "November 2026 recognition of Miriam Díaz, Enrique Rodríguez and Domingo Guaidó.", es: "Reconocimiento de noviembre de 2026 a Miriam Díaz, Enrique Rodríguez y Domingo Guaidó." },
];

const copy = {
  en: {
    back: "Back to SoulSmoke", kicker: "THE AGAVE WORLD / VENEZUELA", title: "Cocuy. The soul of the Venezuelan agave.",
    intro: "Mexico has mezcal. Venezuela has cocuy. Related plants, distinct cultural identities. Discover the landscapes, people and knowledge behind a South American agave tradition.",
    note: "An independent cultural field guide, not a certification of any producer or product. Sources reviewed December 8, 2026.",
    placesTitle: "The geography of cocuy",
    places: [
      { title: "Pecaya · Falcón", text: "The protected Cocuy Pecayero designation is tied to this community in the municipality of Sucre, southwest of Coro. The region’s artisans are central to its identity." },
      { title: "Lara", text: "The semi-arid landscapes of Lara are another center of cocuy culture. We invite local artisans and researchers to document the distinct traditions of their communities." },
    ],
    plantTitle: "The plant before the spirit",
    plant: "Agave cocui Trel. is an accepted botanical species native to northern South America and parts of the southern Caribbean. Its seasonally dry habitat makes regeneration, pollination and responsible harvest important questions. A species name alone does not establish a batch’s origin or sustainability.",
    historyTitle: "From ancestral knowledge to recognition",
    history: [
      { year: "Ancestral knowledge", text: "Agave has longstanding Indigenous cultural uses. The history of fermented preparations and the later history of distillation should not be conflated. Community testimony and historical research matter." },
      { year: "2001", text: "Venezuela recognized Cocuy Pecayero as a designation of origin. The designation applies to the protected geographic origin, not every Venezuelan cocuy." },
      { year: "Cultural heritage", text: "Cultural recognition is part of the broader effort to preserve the plant, its artisans and their knowledge." },
      { year: "2026", text: "The tourism ministry announced validation of the Pecaya cultural tourism route in August." },
    ],
    compareTitle: "Related traditions. Distinct identities.",
    compare: [
      { label: "Botany", mexico: "Multiple agave species, varying by region and tradition.", venezuela: "Traditionally associated with Agave cocui." },
      { label: "Geography", mexico: "Regional Mexican production traditions and protected areas.", venezuela: "Especially the semi-arid landscapes of Lara and Falcón." },
      { label: "Technique", mexico: "Diverse roasting, fermentation and distillation traditions.", venezuela: "Artisanal roasting, fermentation and distillation; document each community’s own methods." },
      { label: "Sensory language", mexico: "Varies with plant, place, process and batch.", venezuela: "Explore herbal, earthy and roasted descriptors as questions, not universal tasting claims." },
    ],
    peopleTitle: "The people behind the tradition",
    people: "The Ayamán, Gayón, Jirajara and Caquetío peoples have historical ties to the region. Gayón cacique Rigoberto Rivero and maítas Milexa Arrieche and Daniela Mejías are documented community authorities. Their specific connection to cocuy and current mandates require direct confirmation. For producers, start with ASOFACOCUY in Pecaya, Enrique Rodríguez of Maestro Ayamán and Domingo Guaidó of the Urdaneta producers association. These are distinct cultural and commercial roles, not endorsements.",
    impactTitle: "Who gets the cheese?",
    impact: "A designation of origin can protect a name. It cannot, by itself, guarantee fair compensation, local ownership or ecological stewardship. Ask who owns the brand, who receives the revenue, whose knowledge is acknowledged, and how agave populations are renewed.",
    questionsTitle: "Five questions for the cocuy community",
    questions: ["What does ancestral mean to your family or community?", "Which agave populations support your work, and how are they replenished?", "Who controls the name, story and economic value?", "Which records can establish geographic and batch provenance?", "What should outsiders understand before documenting your tradition?"],
    discuss: "Contribute a correction or story", discussText: "Venezuelan artisans, researchers and community members: help shape this guide. Share a source, correction or a story you have permission to tell. Contributions are reviewed before publication.",
    sourcesTitle: "Sources and further reading", mexico: "Explore Mexico’s agave traditions", link: "Read source", email: "Email the editorial team",
  },
  es: {
    back: "Volver a SoulSmoke", kicker: "EL MUNDO DEL AGAVE / VENEZUELA", title: "Cocuy. El alma del agave venezolano.",
    intro: "México tiene mezcal. Venezuela tiene cocuy. Plantas emparentadas, identidades culturales propias. Descubre los paisajes, las personas y los saberes de una tradición sudamericana.",
    note: "Guía cultural independiente, no certifica a ningún productor ni producto. Fuentes revisadas el 8 de diciembre de 2026.",
    placesTitle: "La geografía del cocuy",
    places: [
      { title: "Pecaya · Falcón", text: "La denominación protegida Cocuy Pecayero está vinculada a esta comunidad del municipio Sucre, al suroeste de Coro. Sus artesanos son fundamentales para su identidad." },
      { title: "Lara", text: "Los paisajes semiáridos de Lara son otro centro de la cultura del cocuy. Invitamos a artesanos e investigadores locales a documentar las tradiciones propias de sus comunidades." },
    ],
    plantTitle: "La planta antes del destilado",
    plant: "Agave cocui Trel. es una especie botánica aceptada, nativa del norte de Sudamérica y de partes del Caribe meridional. Su hábitat estacionalmente seco plantea preguntas sobre regeneración, polinización y cosecha responsable. El nombre de la especie no demuestra por sí solo el origen ni la sostenibilidad de un lote.",
    historyTitle: "Del saber ancestral al reconocimiento",
    history: [
      { year: "Saberes ancestrales", text: "El agave tiene usos culturales indígenas de larga tradición. No deben confundirse la historia de las preparaciones fermentadas y la historia posterior de la destilación. Importan los testimonios comunitarios y la investigación histórica." },
      { year: "2001", text: "Venezuela reconoció Cocuy Pecayero como denominación de origen. La denominación corresponde al origen geográfico protegido, no a todos los cocuyes venezolanos." },
      { year: "Patrimonio cultural", text: "El reconocimiento cultural forma parte del esfuerzo por preservar la planta, sus artesanos y sus saberes." },
      { year: "2025", text: "El Ministerio de Comercio Exterior se reunió con artesanos en Siquisique en marzo para tratar el desarrollo exportador." },
    ],
    compareTitle: "Tradiciones emparentadas. Identidades propias.",
    compare: [
      { label: "Botánica", mexico: "Múltiples especies de agave, según la región y la tradición.", venezuela: "Tradicionalmente asociado al Agave cocui." },
      { label: "Geografía", mexico: "Tradiciones regionales mexicanas y zonas protegidas.", venezuela: "Especialmente los paisajes semiáridos de Lara y Falcón." },
      { label: "Técnica", mexico: "Diversas tradiciones de cocción, fermentación y destilación.", venezuela: "Cocción, fermentación y destilación artesanal; documentar los métodos de cada comunidad." },
      { label: "Lenguaje sensorial", mexico: "Varía con la planta, el lugar, el proceso y el lote.", venezuela: "Explorar notas herbales, terrosas y tostadas como preguntas, no como afirmaciones universales." },
    ],
    peopleTitle: "Las personas detrás de la tradición",
    people: "Los pueblos Ayamán, Gayón, Jirajara y Caquetío tienen vínculos históricos con la región. El cacique gayón Rigoberto Rivero y las maítas Milexa Arrieche y Daniela Mejías son autoridades comunitarias documentadas. Su vínculo específico con el cocuy y sus mandatos actuales requieren confirmación directa. Entre los productores, los puntos de partida son ASOFACOCUY en Pecaya, Enrique Rodríguez de Maestro Ayamán y Domingo Guaidó de la asociación de productores de Urdaneta. Son funciones culturales y comerciales distintas, no recomendaciones.",
    impactTitle: "¿Quién recibe el valor?",
    impact: "Una denominación de origen puede proteger un nombre. Por sí sola no garantiza una remuneración justa, propiedad local ni protección ecológica. Preguntemos quién posee la marca, quién recibe los ingresos, de quién son los saberes reconocidos y cómo se regeneran las poblaciones de agave.",
    questionsTitle: "Cinco preguntas para la comunidad cocuyera",
    questions: ["¿Qué significa ancestral para tu familia o comunidad?", "¿Qué poblaciones de agave sustentan tu trabajo y cómo se regeneran?", "¿Quién controla el nombre, la historia y el valor económico?", "¿Qué registros demuestran el origen geográfico y del lote?", "¿Qué deberían comprender los visitantes antes de documentar tu tradición?"],
    discuss: "Aporta una corrección o una historia", discussText: "Artesanos, investigadores y comunidades venezolanas: ayúdennos a construir esta guía. Compartan una fuente, corrección o historia que tengan permiso de contar. Las contribuciones se revisarán antes de publicarse.",
    sourcesTitle: "Fuentes y lecturas", mexico: "Explora las tradiciones del agave en México", link: "Leer fuente", email: "Escribe al equipo editorial",
  },
};

export function VenezuelaGuide() {
  const { language } = useLanguage();
  const c = copy[language === "es" ? "es" : "en"];
  return (
    <main className="min-h-screen bg-[#f6f1e7] pt-24 text-[#302c25]">
      <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <Link href={ss("/")} className="inline-flex min-h-11 items-center gap-2 text-base font-semibold text-[#515b38] hover:underline">
          <ArrowLeft aria-hidden="true" className="size-5" />{c.back}
        </Link>
        <header className="border-b border-[#c9bda6] py-10 sm:py-16">
          <p className="mb-5 font-mono text-sm font-semibold tracking-wide text-[#515b38]">{c.kicker}</p>
          <h1 className="max-w-4xl font-display text-4xl leading-tight sm:text-6xl">{c.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed sm:text-xl">{c.intro}</p>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#625849]">{c.note}</p>
        </header>
        <section className="py-10">
          <h2 className="mb-5 flex items-center gap-3 font-display text-3xl"><MapPin aria-hidden="true" className="size-6 shrink-0 text-[#515b38]" />{c.placesTitle}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {c.places.map((p) => <article key={p.title} className="rounded-lg border border-[#c9bda6] bg-white p-5 sm:p-7"><h3 className="mb-3 font-display text-2xl">{p.title}</h3><p className="text-lg leading-relaxed">{p.text}</p></article>)}
          </div>
          <a href="https://www.openstreetmap.org/search?query=Pecaya%2C%20Falc%C3%B3n%2C%20Venezuela" className="mt-4 inline-flex min-h-11 items-center gap-2 text-base font-semibold text-[#515b38] underline">{language === "es" ? "Ver Pecaya en el mapa" : "See Pecaya on the map"}<ArrowRight aria-hidden="true" className="size-4" /></a>
        </section>
        <section className="border-y border-[#c9bda6] py-10">
          <h2 className="mb-4 flex items-center gap-3 font-display text-3xl"><Leaf aria-hidden="true" className="size-6 shrink-0 text-[#515b38]" />{c.plantTitle}</h2>
          <p className="max-w-4xl text-lg leading-relaxed">{c.plant}</p>
        </section>
        <section className="py-10">
          <h2 className="mb-6 font-display text-3xl">{c.historyTitle}</h2>
          <ol className="grid gap-4 md:grid-cols-2">
            {c.history.map((h) => <li key={h.year} className="border-l-4 border-[#9b603e] bg-white p-5"><h3 className="mb-2 font-display text-2xl">{h.year}</h3><p className="text-lg leading-relaxed">{h.text}</p></li>)}
          </ol>
        </section>
        <section className="rounded-lg border border-[#c9bda6] bg-white p-5 sm:p-8">
          <h2 className="mb-6 font-display text-3xl">{c.compareTitle}</h2>
          {c.compare.map((r) => <div key={r.label} className="border-t border-[#c9bda6] py-5"><h3 className="mb-3 font-display text-xl">{r.label}</h3><div className="grid gap-4 md:grid-cols-2"><div><p className="font-semibold text-[#515b38]">{language === "es" ? "México" : "Mexico"}</p><p className="mt-1 text-lg leading-relaxed">{r.mexico}</p></div><div><p className="font-semibold text-[#88492c]">Venezuela</p><p className="mt-1 text-lg leading-relaxed">{r.venezuela}</p></div></div></div>)}
        </section>
        <section className="grid gap-8 py-12 md:grid-cols-2">
          <article><h2 className="mb-4 font-display text-3xl">{c.peopleTitle}</h2><p className="text-lg leading-relaxed">{c.people}</p></article>
          <article><h2 className="mb-4 font-display text-3xl">{c.impactTitle}</h2><p className="text-lg leading-relaxed">{c.impact}</p></article>
        </section>
        <section className="rounded-lg bg-[#e7eadc] p-5 sm:p-8">
          <h2 className="mb-5 font-display text-3xl">{c.questionsTitle}</h2>
          <ol className="list-decimal space-y-3 pl-6 text-lg leading-relaxed">{c.questions.map((q) => <li key={q}>{q}</li>)}</ol>
          <h3 className="mt-8 font-display text-2xl">{c.discuss}</h3><p className="mt-3 max-w-3xl text-lg leading-relaxed">{c.discussText}</p>
          <a href="mailto:tony@tonygreenberg.com?subject=SoulSmoke%20Venezuela%20%2F%20Cocuy" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-md bg-[#515b38] px-5 py-3 font-semibold text-white hover:bg-[#3d4729]"><Mail aria-hidden="true" className="size-5" />{c.email}</a>
        </section>
        <section className="py-12">
          <h2 className="mb-5 flex items-center gap-3 font-display text-3xl"><BookOpen aria-hidden="true" className="size-6 shrink-0 text-[#515b38]" />{c.sourcesTitle}</h2>
          <ul className="space-y-4">{sources.map((s) => <li key={s.url} className="border-b border-[#c9bda6] pb-4"><a href={s.url} className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#515b38] underline">{s.name}<ArrowRight aria-hidden="true" className="size-4 shrink-0" /></a><p className="text-base leading-relaxed">{language === "es" ? s.es : s.en}</p></li>)}</ul>
        </section>
        <Link href={ss("/mexico-source")} className="inline-flex min-h-12 items-center gap-2 font-semibold text-[#515b38] underline"><Globe aria-hidden="true" className="size-5" />{c.mexico}<ArrowRight aria-hidden="true" className="size-4" /></Link>
      </div>
    </main>
  );
}
