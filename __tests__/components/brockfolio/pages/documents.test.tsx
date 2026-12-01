import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { DocumentsPage } from "@/components/brockfolio/pages/documents";
import { documents } from "@/lib/content/brockfolio/pages/documents";

describe("DocumentsPage", () => {
  it("lists every document with its status", () => {
    render(<DocumentsPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Document Repository" })).toBeInTheDocument();
    for (const d of documents) expect(screen.getByText(d.name)).toBeInTheDocument();
    expect(screen.getAllByText("Current")).toHaveLength(documents.filter((d) => d.status === "current").length);
    expect(screen.getAllByText("Outdated")).toHaveLength(documents.filter((d) => d.status === "outdated").length);
  });
});
