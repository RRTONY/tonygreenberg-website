import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import IntimacyAssessmentLayout from "@/app/intimacy-assessment/layout";

describe("/intimacy-assessment layout", () => {
  it("wraps the section in its scoped root with the UIIA nav", () => {
    render(
      <IntimacyAssessmentLayout params={Promise.resolve({})}>
        <p>Content</p>
      </IntimacyAssessmentLayout>,
    );
    expect(screen.getByText("Content").closest(".uiia-root")).not.toBeNull();
    expect(screen.getByRole("navigation", { name: "Intimacy Assessment" })).toBeInTheDocument();
  });
});
