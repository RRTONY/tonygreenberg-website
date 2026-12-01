import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { credibilityColor, filterAndSortArticles, PressArticles, valueColor } from "@/components/brockfolio/pages/press-client";
import type { PressArticle, PressWriter } from "@/lib/content/brockfolio/pages/press";

const writer = (score: number): PressWriter => ({
  publication: "Pub",
  overallScore: score,
  components: { publicationReputation: 7, accuracyHistory: 6, biasScore: 5, influenceReach: 8, cryptoExpertise: 4, investigativeDepth: 3 },
});
const writers: Record<string, PressWriter> = { Alice: writer(85), Bob: writer(65) };
const articles: PressArticle[] = [
  { id: "1", date: "2024-01-01", title: "Good news", summary: "great", author: "Alice", source: "Zeta", url: "https://a.test", valueScore: 6 },
  { id: "2", date: "2025-01-01", title: "Bad news", summary: "awful", author: "Bob", source: "Alpha", url: "https://b.test", valueScore: -7 },
  { id: "3", date: "2023-01-01", title: "Meh", summary: "so so", author: "Carol", source: "Mid", url: "https://c.test", valueScore: 0 },
];
const titles = () => screen.getAllByText(/news|Meh/).filter((e) => e.tagName === "P").map((e) => e.textContent);

describe("PressArticles", () => {
  it("lists newest first, sorts by columns and toggles direction", () => {
    render(<PressArticles articles={articles} writers={writers} subject="Subject" />);
    expect(titles()).toEqual(["Bad news", "Good news", "Meh"]);
    fireEvent.click(screen.getByRole("button", { name: /Date/ }));
    expect(titles()).toEqual(["Meh", "Good news", "Bad news"]);
    fireEvent.click(screen.getByRole("button", { name: /Score/ }));
    expect(titles()[0]).toBe("Good news");
    fireEvent.click(screen.getByRole("button", { name: /Writer Cred/ }));
    expect(titles()[0]).toBe("Good news");
    expect(screen.getByText("N/A")).toBeInTheDocument();
  });

  it("filters by search and by positive / negative", async () => {
    const user = userEvent.setup();
    render(<PressArticles articles={articles} writers={writers} subject="Subject" />);
    await user.type(screen.getByLabelText("Search articles"), "awful");
    expect(titles()).toEqual(["Bad news"]);
    await user.clear(screen.getByLabelText("Search articles"));
    await user.click(screen.getByRole("button", { name: "Positive" }));
    expect(titles()).toEqual(["Good news"]);
    await user.click(screen.getByRole("button", { name: "Negative" }));
    expect(titles()).toEqual(["Bad news"]);
    await user.click(screen.getByRole("button", { name: "All" }));
    expect(titles()).toHaveLength(3);
  });

  it("opens the writer profile and closes it with the button or Escape", async () => {
    const user = userEvent.setup();
    render(<PressArticles articles={articles} writers={writers} subject="Subject" />);
    await user.click(screen.getByRole("button", { name: "Alice" }));
    const dialog = screen.getByRole("dialog", { name: "Alice" });
    expect(within(dialog).getByText("85/100")).toBeInTheDocument();
    expect(within(dialog).getByText(/Articles about Subject/)).toBeInTheDocument();
    await user.click(within(dialog).getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Bob" }));
    expect(screen.getByRole("dialog", { name: "Bob" })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Enter" });
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    // A writer with no profile opens nothing.
    await user.click(screen.getByRole("button", { name: "Carol" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("colours scores and sorts by source", () => {
    expect([8, 2, 0, -2, -8].map(valueColor)).toEqual(["text-emerald-400", "text-emerald-300", "text-slate-400", "text-rose-300", "text-rose-400"]);
    expect([85, 75, 65, 10].map((s) => credibilityColor(s).bg)).toEqual(["bg-emerald-400", "bg-cyan-400", "bg-amber-400", "bg-rose-400"]);
    const bySource = filterAndSortArticles(articles, writers, { query: "", filter: "all", sortField: "source", sortDirection: "asc" });
    expect(bySource.map((a) => a.source)).toEqual(["Alpha", "Mid", "Zeta"]);
  });
});
