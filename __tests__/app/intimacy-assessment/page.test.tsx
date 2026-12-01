import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import Page, { metadata } from "@/app/intimacy-assessment/page";
import { UIIA_HOME_TITLE, UIIA_SEO } from "@/lib/content/intimacy-assessment/seo";

vi.mock("@/components/intimacy-assessment/pages/home", () => ({ UiiaHome: () => <div data-testid="home" /> }));

describe("/intimacy-assessment page", () => {
  it("uses the app's own title and share copy and renders JSON-LD plus the home page", () => {
    expect(metadata.title).toEqual({ absolute: UIIA_HOME_TITLE });
    expect(String(metadata.description)).toBe(UIIA_SEO.home.description);
    expect(metadata.alternates?.canonical).toBe("/intimacy-assessment");
    const { container, getByTestId } = render(<Page />);
    expect(getByTestId("home")).toBeInTheDocument();
    expect(container.querySelector('script[type="application/ld+json"]')).not.toBeNull();
  });
});
