import { uiiaJsonLd } from "@/lib/content/intimacy-assessment/structured-data";
import { uiiaTitle } from "@/lib/content/intimacy-assessment/seo";

// A UIIA page's structured data, in the server HTML (see uiiaJsonLd). "<" is escaped so no text in the
// data can close the script tag. Takes the same `seo` object the page's metadata uses.
export function UiiaJsonLd({ path, title, description }: { path: string; title: string; description: string }) {
  const json = JSON.stringify(uiiaJsonLd({ path, title: uiiaTitle(title), description })).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
