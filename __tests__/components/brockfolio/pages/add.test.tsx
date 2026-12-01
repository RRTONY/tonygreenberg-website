import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { toast } from "sonner";
import { AddDataOwnerOnly, AddDataPage } from "@/components/brockfolio/pages/add";
import { addPlaceholders } from "@/lib/content/brockfolio/pages/add";

vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

const type = (label: string, value: string) => fireEvent.change(screen.getByLabelText(new RegExp(`^${label.replace(/[()$]/g, "\\$&")}`)), { target: { value } });

describe("AddDataPage", () => {
  it("starts with the three cards and the help text", () => {
    render(<AddDataPage placeholders={addPlaceholders} />);
    expect(screen.getByRole("heading", { level: 1, name: "Add New Data" })).toBeInTheDocument();
    expect(screen.getByText("Select a category above to add new data to your portfolio")).toBeInTheDocument();
  });

  it("validates and saves an investment", async () => {
    render(<AddDataPage placeholders={addPlaceholders} />);
    fireEvent.click(screen.getByRole("button", { name: /New Investment/ }));
    fireEvent.click(screen.getByRole("button", { name: /Save Investment/ }));
    await waitFor(() => expect(toast.error).toHaveBeenCalledWith("Please fill in required fields"));
    type("Investment Name", "Acme");
    type("Initial Investment", "500");
    fireEvent.change(screen.getByLabelText("Impact"), { target: { value: "A" } });
    fireEvent.click(screen.getByRole("button", { name: /Save Investment/ }));
    await waitFor(() => expect(toast.success).toHaveBeenCalledWith('Investment "Acme" added successfully!'));
    expect(screen.getByText("Select a category above to add new data to your portfolio")).toBeInTheDocument();
  });

  it("saves a loan and an art piece, and closes with Cancel or X", async () => {
    render(<AddDataPage placeholders={addPlaceholders} />);
    fireEvent.click(screen.getByRole("button", { name: /New Loan/ }));
    type("Borrower Name", "Sam");
    type("Loan Amount", "100");
    fireEvent.click(screen.getByRole("button", { name: /Save Loan/ }));
    await waitFor(() => expect(toast.success).toHaveBeenCalledWith('Loan to "Sam" added successfully!'));

    fireEvent.click(screen.getByRole("button", { name: /New Art Piece/ }));
    expect(screen.getByPlaceholderText(addPlaceholders.artLocation)).toBeInTheDocument();
    type("Title", "Piece");
    type("Artist", "Someone");
    fireEvent.click(screen.getByRole("button", { name: /Save Art Piece/ }));
    await waitFor(() => expect(toast.success).toHaveBeenCalledWith('Art piece "Piece" added successfully!'));

    fireEvent.click(screen.getByRole("button", { name: /New Loan/ }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    fireEvent.click(screen.getByRole("button", { name: /New Art Piece/ }));
    fireEvent.click(screen.getByRole("button", { name: "Close form" }));
    expect(screen.queryByRole("button", { name: "Close form" })).toBeNull();
  });

  it("has an owner-only card", () => {
    render(<AddDataOwnerOnly />);
    expect(screen.getByText("Owner Access Required")).toBeInTheDocument();
  });
});
