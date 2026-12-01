import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { CollapsibleSection, ExpandGroup, ExpandItem } from "@/components/brockfolio/pages/methodology-client";

describe("CollapsibleSection", () => {
  it("starts closed by default and toggles", () => {
    render(<CollapsibleSection title="T">body</CollapsibleSection>);
    expect(screen.queryByText("body")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "T" }));
    expect(screen.getByText("body")).toBeInTheDocument();
  });
});

describe("ExpandGroup", () => {
  it("keeps one item open at a time", () => {
    render(
      <ExpandGroup>
        <ExpandItem id="a" header="A" body="body A" />
        <ExpandItem id="b" header="B" body="body B" />
      </ExpandGroup>,
    );
    fireEvent.click(screen.getByRole("button", { name: "A" }));
    expect(screen.getByText("body A")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "B" }));
    expect(screen.queryByText("body A")).toBeNull();
    expect(screen.getByText("body B")).toBeInTheDocument();
  });

  it("does nothing outside a group", () => {
    render(<ExpandItem id="a" header="A" body="body A" />);
    fireEvent.click(screen.getByRole("button", { name: "A" }));
    expect(screen.queryByText("body A")).toBeNull();
  });
});
