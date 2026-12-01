import { describe, expect, it } from "vitest";
import { uiiaJsonLd } from "@/lib/content/intimacy-assessment/structured-data";

describe("uiiaJsonLd", () => {
  it("describes the home page as the free WebApplication from the app's index.html", () => {
    const data = uiiaJsonLd({ path: "/", title: "Unified Intimacy Intelligence Assessment | Tony Greenberg", description: "d" });
    const [app, page, crumbs] = data["@graph"];
    expect(app).toMatchObject({
      "@type": "WebApplication",
      alternateName: "UIIA",
      url: "https://tonygreenberg.com/intimacy-assessment",
      offers: { price: "0" },
    });
    expect(JSON.stringify(data)).not.toContain("manus");
    expect(page).toMatchObject({ name: "Unified Intimacy Intelligence Assessment", mainEntity: { "@id": app["@id"] } });
    expect((crumbs as { itemListElement: unknown[] }).itemListElement).toHaveLength(2);
  });

  it("names inner pages without the title suffix and adds a breadcrumb", () => {
    const data = uiiaJsonLd({ path: "/about", title: "The Science | UIIA", description: "d" });
    const page = data["@graph"][1] as Record<string, unknown>;
    expect(page.name).toBe("The Science");
    expect(page.url).toBe("https://tonygreenberg.com/intimacy-assessment/about");
    expect(page.mainEntity).toBeUndefined();
    expect((data["@graph"][2] as { itemListElement: unknown[] }).itemListElement).toHaveLength(3);
  });
});
