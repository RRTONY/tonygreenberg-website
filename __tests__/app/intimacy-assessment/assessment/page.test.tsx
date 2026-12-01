import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import Page, { metadata } from "@/app/intimacy-assessment/assessment/page";
import { UIIA_SEO } from "@/lib/content/intimacy-assessment/seo";

vi.mock("@/components/intimacy-assessment/assessment/assessment", () => ({ UiiaAssessment: () => <div data-testid="page" /> }));

describe("/intimacy-assessment/assessment page", () => {
  it("uses the page's own H1 and intro for its SEO and renders JSON-LD plus the page", () => {
    expect(metadata.title).toEqual({ absolute: `${UIIA_SEO.assessment.title} | UIIA` });
    expect(String(metadata.description)).toBe(UIIA_SEO.assessment.description);
    expect(metadata.alternates?.canonical).toBe("/intimacy-assessment/assessment");
    const { container, getByTestId } = render(<Page />);
    expect(getByTestId("page")).toBeInTheDocument();
    expect(container.querySelector('script[type="application/ld+json"]')).not.toBeNull();
  });
});
