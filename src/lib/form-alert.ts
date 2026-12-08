// One alert path for every form that fails to save (M12, 2026-12-09).
// There is no Slack helper or webhook env var in this project, so the alert
// is a single structured console.error line with a fixed tag. The log
// monitor should watch for "[FORM-FAILURE]" and post it to #webmaster
// (C08BWDAL1MX), starting with <@U0ARFNDRMDJ>. Never pass emails, answers or
// secrets in `detail`: only the form name, the step that failed and the error text.
export const FORM_FAILURE_TAG = "[FORM-FAILURE]";

export function reportFormFailure(form: string, step: string, detail?: unknown): void {
  const message = detail instanceof Error ? detail.message : typeof detail === "string" ? detail : detail == null ? "" : String(detail);
  console.error(FORM_FAILURE_TAG, JSON.stringify({ form, step, message: message.slice(0, 300), at: new Date().toISOString() }));
}
