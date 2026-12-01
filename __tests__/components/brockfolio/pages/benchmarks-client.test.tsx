import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Outperformance, TIMEFRAMES, TimeframeLabel, TimeframeProvider, TimeframeReturn, TimeframeSelector } from "@/components/brockfolio/pages/benchmarks-client";

const a = { ytd: 10, oneYear: 20, threeYear: -5, fiveYear: 30, tenYear: 40 };
const b = { ytd: 5, oneYear: 25, threeYear: 1, fiveYear: 10, tenYear: 40 };

describe("timeframe islands", () => {
  it("shows the selected timeframe's returns and outperformance", () => {
    render(
      <TimeframeProvider>
        <TimeframeSelector />
        <p data-testid="label">
          <TimeframeLabel />
        </p>
        <p data-testid="ret">
          <TimeframeReturn returns={a} />
        </p>
        <p data-testid="out">
          <Outperformance portfolio={a} benchmark={b} />
        </p>
      </TimeframeProvider>,
    );
    for (const tf of TIMEFRAMES) {
      fireEvent.click(screen.getByRole("button", { name: tf.label }));
      expect(screen.getByTestId("label").textContent).toBe(tf.label);
      expect(screen.getByTestId("ret").textContent).not.toBe("");
      expect(screen.getByTestId("out").textContent).not.toBe("");
    }
  });
});
