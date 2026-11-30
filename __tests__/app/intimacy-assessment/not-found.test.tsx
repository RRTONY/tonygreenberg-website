import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import NotFound from "@/app/intimacy-assessment/not-found";

describe("/intimacy-assessment not-found", () => {
  it("renders the app's 404 with a way back", () => {
    render(<NotFound />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Signal lost");
    expect(screen.getByRole("link", { name: /Return to Base/ })).toHaveAttribute("href", "/intimacy-assessment");
  });
});
