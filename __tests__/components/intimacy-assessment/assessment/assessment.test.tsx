import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { navigation } from "@tests/helpers/next";
import { UiiaAssessment } from "@/components/intimacy-assessment/assessment/assessment";
import { calculateResults, questions } from "@/lib/content/intimacy-assessment/assessment-data";

const next = () => screen.getByRole("button", { name: /^(Next|See Results)/ });

describe("UiiaAssessment", () => {
  it("shows the intro as live did (no payment step), then the first question", async () => {
    const user = userEvent.setup();
    render(<UiiaAssessment />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Charting Your Intimacy Terrain");
    expect(screen.getByText("Your Assessment Awaits")).toBeInTheDocument();
    expect(screen.getByText(/You're about to answer 15 questions across 5 domains/)).toBeInTheDocument();
    expect(screen.queryByText(/\$20/)).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Begin Assessment/ }));
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(questions[0].text);
    expect(screen.getByText("1 / 15")).toBeInTheDocument();
    expect(next()).toBeDisabled();
    expect(screen.getByRole("button", { name: /Previous/ })).toBeDisabled();
  });

  it("answers all 15 questions, saves the results in this tab and opens the results page", async () => {
    const user = userEvent.setup();
    render(<UiiaAssessment />);
    await user.click(screen.getByRole("button", { name: /Begin Assessment/ }));
    const expected: Record<number, unknown> = {};

    for (const q of questions) {
      expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(q.text);
      if (q.type === "multiple-choice") {
        const opt = q.options![1];
        await user.click(screen.getByRole("button", { name: new RegExp(opt.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) }));
        expect(screen.getByRole("button", { pressed: true })).toBeInTheDocument();
        expected[q.id] = opt.value;
      } else if (q.type === "ranking") {
        const max = q.id === 2 ? 4 : 3;
        expect(screen.getByText(q.id === 2 ? /most feared \(1\)/ : /top 3 in order/)).toBeInTheDocument();
        const items = q.rankItems!;
        // pick two, un-pick one, then pick the rest up to the limit (one extra pick is ignored)
        await user.click(screen.getByRole("button", { name: new RegExp(items[0].replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")) }));
        await user.click(screen.getByRole("button", { name: new RegExp(items[1].replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")) }));
        expect(next()).toBeDisabled();
        await user.click(screen.getByRole("button", { name: new RegExp(items[1].replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")) }));
        for (const item of items.slice(1)) {
          await user.click(screen.getByRole("button", { name: new RegExp(item.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")) }));
        }
        expect(screen.getByText(`${max} / ${max} selected`)).toBeInTheDocument();
        expected[q.id] = items.slice(0, max);
      } else {
        expect(next()).toBeDisabled();
        const slider = screen.getByRole("slider");
        fireEvent.keyDown(slider, { key: "ArrowRight" });
        fireEvent.keyDown(slider, { key: "ArrowRight" });
        expect(screen.getByText("/10").previousElementSibling).toHaveTextContent("7");
        expected[q.id] = 7;
      }
      expect(next()).toBeEnabled();
      await user.click(next());
    }

    expect(navigation.router.push).toHaveBeenCalledWith("/intimacy-assessment/results");
    expect(JSON.parse(sessionStorage.getItem("uiia-answers")!)).toEqual(JSON.parse(JSON.stringify(expected)));
    expect(JSON.parse(sessionStorage.getItem("uiia-results")!)).toEqual(
      JSON.parse(JSON.stringify(calculateResults(expected as Parameters<typeof calculateResults>[0]))),
    );
  });

  it("goes back with Previous and jumps with the question dots", async () => {
    const user = userEvent.setup();
    render(<UiiaAssessment />);
    await user.click(screen.getByRole("button", { name: /Begin Assessment/ }));
    await user.click(screen.getByRole("button", { name: new RegExp(questions[0].options![0].text) }));
    await user.click(next());
    expect(screen.getByText("2 / 15")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Previous/ }));
    expect(screen.getByText("1 / 15")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: new RegExp(questions[0].options![0].text) })).toHaveAttribute("aria-pressed", "true");
    await user.click(screen.getByRole("button", { name: "Question 15" }));
    expect(screen.getByText("15 / 15")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Question 15" })).toHaveAttribute("aria-current", "step");
    expect(screen.getByRole("button", { name: /See Results/ })).toBeDisabled();
  });
});
