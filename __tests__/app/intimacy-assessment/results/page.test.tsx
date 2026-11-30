import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import Page, { metadata } from "@/app/intimacy-assessment/results/page";

vi.mock("@/components/intimacy-assessment/pages/results", () => ({ UiiaResults: () => <div data-testid="page" /> }));

describe("/intimacy-assessment/results page", () => {
  it("is noindex (the visitor's own answers) and renders the results", () => {
    expect(metadata.robots).toEqual({ index: false, follow: true });
    expect(metadata.title).toEqual({ absolute: "Your Unified Intimacy Profile | UIIA" });
    const { container, getByTestId } = render(<Page />);
    expect(getByTestId("page")).toBeInTheDocument();
    expect(container.querySelector('script[type="application/ld+json"]')).toBeNull();
  });
});
