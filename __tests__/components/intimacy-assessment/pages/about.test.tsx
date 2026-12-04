import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { UiiaAbout } from "@/components/intimacy-assessment/pages/about";
import { COMPOSITE_VALIDITY } from "@/lib/content/intimacy-assessment/assessment-data";

describe("UiiaAbout", () => {
  it("renders the science page's sections, with FAQ answers in the page and no donation box", () => {
    const { container } = render(<UiiaAbout />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Built on 40+ years of peer-reviewed relationship research");
    expect(screen.getByText("500K+")).toBeInTheDocument();
    expect(screen.getByText("Weighted Scoring")).toBeInTheDocument();
    expect(screen.getByText(COMPOSITE_VALIDITY.limitations[0])).toBeInTheDocument();
    expect(screen.getByText(COMPOSITE_VALIDITY.futureImprovements[5].description)).toBeInTheDocument();
    expect(screen.getByText("The Body Keeps the Score")).toBeInTheDocument();
    expect(screen.getByText("Is my data stored or shared?")).toBeInTheDocument();
    expect(container.textContent).toContain("intimacy data is sacred");
    expect(container.textContent).not.toContain("Support This Research");
    expect(screen.getByRole("link", { name: /Start the Free Assessment/ })).toHaveAttribute("href", "/intimacy-assessment/assessment");
  });
});
