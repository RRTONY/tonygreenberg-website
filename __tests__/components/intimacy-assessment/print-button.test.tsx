import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PrintButton } from "@/components/intimacy-assessment/print-button";

describe("PrintButton", () => {
  it("opens the print dialog", async () => {
    const print = vi.spyOn(window, "print").mockImplementation(() => {});
    render(<PrintButton />);
    await userEvent.setup().click(screen.getByRole("button", { name: /Print \/ Save Results/ }));
    expect(print).toHaveBeenCalled();
  });
});
