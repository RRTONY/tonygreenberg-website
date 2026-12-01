import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DeadlinesPage } from "@/components/brockfolio/pages/deadlines";
import { deadlineTimeLabel, DeadlineItem } from "@/components/brockfolio/pages/deadline-item";
import { allDeadlines } from "@/lib/content/brockfolio/pages/deadlines";

describe("DeadlinesPage", () => {
  it("lists deadlines, filters by status and shows the calendar tab", async () => {
    render(<DeadlinesPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Deadline Protection" })).toBeInTheDocument();
    expect(screen.getAllByText(allDeadlines[0].title).length).toBeGreaterThan(0);
    const user = userEvent.setup();
    for (const option of ["Overdue", "This Week", "Upcoming", "All Deadlines"]) {
      await user.click(screen.getByRole("combobox", { name: "Filter by status" }));
      await user.click(await screen.findByRole("option", { name: option }, { timeout: 5000 }));
    }
    const tabs = screen.getAllByRole("tab");
    for (const t of tabs) await user.click(t);
    expect(tabs.at(-1)).toHaveAttribute("data-state", "active");
  });

  it("labels time left for every status", () => {
    expect(deadlineTimeLabel("overdue", -3)).toMatch(/3/);
    expect(deadlineTimeLabel("urgent", 0)).toBeTruthy();
    expect(deadlineTimeLabel("urgent", 1)).toBeTruthy();
    expect(deadlineTimeLabel("upcoming", 12)).toMatch(/12/);
    expect(deadlineTimeLabel("completed", 0)).toBeTruthy();
    for (const status of ["overdue", "urgent", "upcoming", "completed"] as const) {
      render(<DeadlineItem title={`T-${status}`} company="C" dueDate="2026-01-01" daysRemaining={2} status={status} type="Report" />);
      expect(screen.getByText(`T-${status}`)).toBeInTheDocument();
    }
  });
});
