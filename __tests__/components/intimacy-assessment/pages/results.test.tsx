import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { navigation } from "@tests/helpers/next";
import { UiiaResults } from "@/components/intimacy-assessment/pages/results";
import { calculateResults, questions, type UserAnswers, type ProfileResult } from "@/lib/content/intimacy-assessment/assessment-data";

function answers(): UserAnswers {
  const a: UserAnswers = {};
  for (const q of questions) {
    if (q.type === "multiple-choice") a[q.id] = q.options![0].value;
    else if (q.type === "ranking") a[q.id] = q.rankItems!.slice(0, 3);
    else a[q.id] = 8;
  }
  return a;
}

describe("UiiaResults", () => {
  it("sends a visitor with no results to the assessment, showing a spinner meanwhile", () => {
    render(<UiiaResults />);
    expect(screen.getByRole("status")).toHaveTextContent("Loading your results");
    expect(navigation.router.push).toHaveBeenCalledWith("/intimacy-assessment/assessment");
  });

  it("treats unreadable stored results as none", () => {
    sessionStorage.setItem("uiia-results", "{not json");
    render(<UiiaResults />);
    expect(navigation.router.push).toHaveBeenCalledWith("/intimacy-assessment/assessment");
  });

  it("shows the stored profile, opens and closes sections", async () => {
    const results = calculateResults(answers());
    sessionStorage.setItem("uiia-results", JSON.stringify(results));
    render(<UiiaResults />);
    expect(navigation.router.push).not.toHaveBeenCalled();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Your Unified Intimacy Profile");
    expect(screen.getByText(`Attachment: ${results.attachmentCore.type}`)).toBeInTheDocument();
    expect(screen.getByText(results.attachmentCore.description)).toBeInTheDocument();
    expect(screen.getByText(results.growthEdges[0].title)).toBeInTheDocument();
    expect(screen.getByText("Recommended Resources")).toBeInTheDocument();
    expect(screen.queryByText("Support This Research")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Retake Assessment/ })).toHaveAttribute("href", "/intimacy-assessment/assessment");
    expect(screen.getByRole("link", { name: /Read the full scientific methodology/ })).toHaveAttribute("href", "/intimacy-assessment/about");

    const user = userEvent.setup();
    const values = screen.getByRole("button", { name: /^Values:/ });
    expect(values).toHaveAttribute("aria-expanded", "false");
    await user.click(values);
    expect(screen.getByText("Relationship Structure")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Partnership Compatibility/ }));
    expect(screen.getByText("Red Flags to Watch")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Emotional IQ:/ }));
    expect(screen.getByText(results.emotionalIntelligence.description)).toBeInTheDocument();
    await user.click(values);
    expect(screen.queryByText("Relationship Structure")).not.toBeInTheDocument();
  });

  it("covers every confidence band, no priorities, and missing domain confidences", async () => {
    const base = calculateResults(answers());
    const results: ProfileResult = {
      ...base,
      valuesAlignment: { ...base.valuesAlignment, topPriorities: [] },
      growthEdges: [{ ...base.growthEdges[0], researchBacking: "" }],
      validity: { ...base.validity, overallConfidence: 90, responseConsistency: 60, domainConfidences: {} },
    };
    sessionStorage.setItem("uiia-results", JSON.stringify(results));
    const { container } = render(<UiiaResults />);
    expect(container.querySelector(".from-\\[\\#00F0FF\\]")).not.toBeNull();
    expect(container.querySelector(".from-\\[\\#FF6B5A\\]")).not.toBeNull();
    expect(container.querySelector(".from-\\[\\#F59E0B\\]")).not.toBeNull(); // missing domain confidences show 75
    await userEvent.setup().click(screen.getByRole("button", { name: /^Values:/ }));
    expect(screen.getByText("Not specified")).toBeInTheDocument();
    vi.restoreAllMocks();
  });
});
