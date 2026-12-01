import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { createServiceRoleClient, isServiceRoleConfigured } from "@/lib/supabase/service-role";
import { esc, sendEmail } from "@/lib/email";
import type { BrockfolioRole } from "./access-rules";
import type { BrockfolioViewer } from "./access";

// Brockfolio's database side (supabase/migrations/0012_brockfolio.sql: RLS on, no policies, so only
// this server's service-role key reaches the tables). Everything here degrades quietly: no Supabase
// settings, or the migration not applied yet, means "nothing recorded" and an empty list, never a
// crashed page. Callers have already passed the gate (src/lib/brockfolio/access.ts).

export type Db = ReturnType<typeof createServiceRoleClient>;

export function brockfolioDb(): Db | null {
  return isServiceRoleConfigured() ? createServiceRoleClient() : null;
}

let warned = false;
/** Logs the first database failure per server instance (usually "table doesn't exist yet"). */
export function warnOnce(where: string, error: unknown) {
  if (warned) return;
  warned = true;
  const message = error && typeof error === "object" && "message" in error ? String(error.message) : String(error);
  console.warn(`[brockfolio] ${where} skipped (is 0012_brockfolio.sql applied?): ${message}`);
}

/** The visitor's IP as Netlify (or a local proxy) reports it. */
export async function requestIp(): Promise<string> {
  const h = await headers();
  return (h.get("x-nf-client-connection-ip") ?? h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "unknown")
    .trim()
    .slice(0, 45);
}

export async function requestUserAgent(): Promise<string> {
  const h = await headers();
  return (h.get("user-agent") ?? "unknown").slice(0, 500);
}

/** The app's user-agent sniffing (analyticsRouter.startSession). */
export function browserFromUserAgent(ua: string): string {
  if (ua.includes("Edg")) return "Edge";
  if (ua.includes("Chrome")) return "Chrome";
  if (ua.includes("Firefox")) return "Firefox";
  if (ua.includes("Safari")) return "Safari";
  return "Unknown";
}

/** One analytics session per Supabase sign-in, derived on the server (the client never names it). */
export function sessionKeyFor(viewer: Pick<BrockfolioViewer, "userId" | "signedInAt">): string {
  return createHash("sha256").update(`${viewer.userId}:${viewer.signedInAt}`).digest("hex").slice(0, 32);
}

// ─── Login / logout emails (the app's notifyOwner) ───

function easternTime(ms: number) {
  return new Date(ms).toLocaleString("en-US", { timeZone: "America/New_York", dateStyle: "medium", timeStyle: "short" });
}

const ROLE_LABEL: Record<BrockfolioRole, string> = { owner: "Owner", partner: "Partner" };
const ROLE_SESSION: Record<BrockfolioRole, string> = { owner: "Owner (20-min session)", partner: "Partner (24-hr session)" };

/** Sent to BROCKFOLIO_NOTIFY_EMAIL; does nothing when it isn't set. Never throws. */
export async function notifyBrockfolio(subject: string, rows: [string, string][]): Promise<boolean> {
  const to = process.env.BROCKFOLIO_NOTIFY_EMAIL?.trim();
  if (!to) return false;
  const html = `<h2>${esc(subject)}</h2><table cellpadding="4">${rows
    .map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`)
    .join("")}</table>`;
  try {
    return await sendEmail(to, subject, html);
  } catch {
    return false;
  }
}

export async function notifyLogin(viewer: BrockfolioViewer, ip: string, userAgent: string) {
  return notifyBrockfolio(`Brockfolio Login: ${ROLE_LABEL[viewer.role]} Access`, [
    ["Access Mode", ROLE_SESSION[viewer.role]],
    ["Account", viewer.email],
    ["Time", `${easternTime(Date.now())} ET`],
    ["IP Address", ip],
    ["Browser", browserFromUserAgent(userAgent)],
    ["User Agent", userAgent.slice(0, 120)],
  ]);
}

export async function notifyLogout(
  viewer: Pick<BrockfolioViewer, "role" | "email" | "signedInAt">,
  reason: "manual" | "expired",
  ip: string,
) {
  const started = Date.parse(viewer.signedInAt);
  const seconds = Number.isNaN(started) ? null : Math.max(0, Math.round((Date.now() - started) / 1000));
  return notifyBrockfolio(`Brockfolio Logout: ${ROLE_LABEL[viewer.role]}`, [
    ["Access Mode", ROLE_LABEL[viewer.role]],
    ["Account", viewer.email],
    ["Reason", reason === "expired" ? "Session expired" : "User logged out"],
    ["Session Duration", seconds === null ? "Unknown" : `${Math.floor(seconds / 60)}m ${seconds % 60}s`],
    ["Time", `${easternTime(Date.now())} ET`],
    ["IP Address", ip],
  ]);
}
