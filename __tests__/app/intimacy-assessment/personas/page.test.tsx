import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import Page, { metadata } from "@/app/intimacy-assessment/personas/page";
import { UIIA_SEO } from "@/lib/content/intimacy-assessment/seo";

vi.mock("@/components/intimacy-assessment/pages/personas", () => ({ UiiaPersonas: () => <div data-testid="page" /> }));

describe("/intimacy-assessment/personas page", () => {
  it("uses the page's own H1 and intro for its SEO and renders JSON-LD plus the page", () => {
    expect(metadata.title).toEqual({ absolute: `${UIIA_SEO.personas.title} | UIIA` });
    expect(String(metadata.description)).toBe(UIIA_SEO.personas.description);
    expect(metadata.alternates?.canonical).toBe("/intimacy-assessment/personas");
    const { container, getByTestId } = render(<Page />);
    expect(getByTestId("page")).toBeInTheDocument();
    expect(container.querySelector('script[type="application/ld+json"]')).not.toBeNull();
  });
});
