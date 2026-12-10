import { describe, expect, it, vi } from "vitest";
import { FORM_FAILURE_TAG, reportFormFailure } from "@/lib/form-alert";

describe("reportFormFailure", () => {
  it("logs one tagged JSON line with form, step and a clipped message", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    reportFormFailure("demo", "insert", new Error("x".repeat(500)));
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0]).toBe(FORM_FAILURE_TAG);
    const payload = JSON.parse(spy.mock.calls[0][1] as string);
    expect(payload).toMatchObject({ form: "demo", step: "insert" });
    expect(payload.message).toHaveLength(300);
    expect(Date.parse(payload.at)).not.toBeNaN();
  });

  it("accepts a string or nothing as detail", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    reportFormFailure("a", "b", "boom");
    reportFormFailure("a", "b");
    expect(JSON.parse(spy.mock.calls[0][1] as string).message).toBe("boom");
    expect(JSON.parse(spy.mock.calls[1][1] as string).message).toBe("");
  });
});
