import { ia } from "@/lib/content/intimacy-assessment/nav";
import { UIIA_APP_DESCRIPTION, UIIA_NAME } from "@/lib/content/intimacy-assessment/seo";

// Structured data (JSON-LD) for /intimacy-assessment/*. The app's client/index.html carried one
// WebApplication block (free offer, author Tony, about five research fields); it's kept word for word as
// the section's main entity, with its url moved from the Manus domain to this site. Every page adds a
// WebPage that belongs to it and a breadcrumb (Tony Greenberg > UIIA > page), same shape as the other
// ports (src/lib/content/aqueous/structured-data.ts).

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tonygreenberg.com";
const PERSON_ID = `${siteUrl}/#person`;
const APP_URL = `${siteUrl}${ia("/")}`;
const APP_ID = `${APP_URL}#app`;

/** The page's own name without the " | UIIA" / " | Tony Greenberg" suffix its <title> carries. */
const pageName = (title: string) => title.replace(/\s*\|\s*(UIIA|Tony Greenberg).*$/, "");

export function uiiaJsonLd({ path, title, description }: { path: string; title: string; description: string }) {
  const url = `${siteUrl}${ia(path)}`;
  const isHome = path === "/";
  const name = isHome ? UIIA_NAME : pageName(title);

  const app = {
    "@type": "WebApplication",
    "@id": APP_ID,
    name: UIIA_NAME,
    alternateName: "UIIA",
    description: UIIA_APP_DESCRIPTION.replace(/ Created by Tony Greenberg\.$/, ""),
    url: APP_URL,
    applicationCategory: "HealthApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Person", "@id": PERSON_ID, name: "Tony Greenberg", url: siteUrl },
    isPartOf: { "@type": "WebSite", name: "Tony Greenberg Self-Discovery Ecosystem", url: siteUrl },
    about: ["Attachment Theory", "Relationship Science", "Sexual Health", "Emotional Intelligence", "Communication Styles"].map(
      (n) => ({ "@type": "Thing", name: n }),
    ),
  };

  const page = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": APP_ID },
    author: { "@id": PERSON_ID },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    ...(isHome ? { mainEntity: { "@id": APP_ID } } : {}),
  };

  const crumbs = [
    { name: "Tony Greenberg", item: siteUrl },
    { name: "Intimacy Assessment", item: APP_URL },
    ...(isHome ? [] : [{ name, item: url }]),
  ];
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.item })),
  };

  return { "@context": "https://schema.org", "@graph": [app, page, breadcrumb] };
}
