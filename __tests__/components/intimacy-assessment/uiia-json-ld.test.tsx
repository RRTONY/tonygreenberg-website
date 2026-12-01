import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { UiiaJsonLd } from "@/components/intimacy-assessment/uiia-json-ld";
import { uiiaJsonLd } from "@/lib/content/intimacy-assessment/structured-data";

describe("UiiaJsonLd", () => {
  it("puts the page's structured data in a JSON-LD script", () => {
    const { container } = render(<UiiaJsonLd path="/about" title="The Science" description="Why." />);
    const data = JSON.parse(container.querySelector('script[type="application/ld+json"]')!.innerHTML);
    expect(data).toEqual(uiiaJsonLd({ path: "/about", title: "The Science | UIIA", description: "Why." }));
  });

  it("escapes '<'", () => {
    const { container } = render(<UiiaJsonLd path="/" title="Home" description="</script>" />);
    expect(container.querySelector("script")!.innerHTML).not.toContain("</script>");
  });
});
