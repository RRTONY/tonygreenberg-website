import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { isSessionExpired, roleForEmail, sessionExpiresAt, type BrockfolioRole } from "./access-rules";

// The Brockfolio gate. Every /brockfolio layout, page and server action calls one of these
// BEFORE it reads or renders any portfolio data (src/lib/content/brockfolio/*, server-only).
// It replaces the Manus app's PasswordGate, which checked two shared passwords in the browser
// (anyone could read them in the JavaScript) and kept the "session" in localStorage.
//
// Sign-in is this site's Supabase Auth (/login). Who may enter: src/lib/brockfolio/access-rules.ts.

export type BrockfolioViewer = {
  userId: string;
  email: string;
  role: BrockfolioRole;
  /** ISO time of the Supabase sign-in this session counts from. */
  signedInAt: string;
  /** ms since epoch when the session ends (owner 20 min, partner 24 h). */
  expiresAt: number;
};

export type BrockfolioAccess =
  | { status: "signed-out" }
  | { status: "no-access"; email: string }
  | { status: "expired"; viewer: BrockfolioViewer }
  | { status: "ok"; viewer: BrockfolioViewer };

export async function getBrockfolioAccess(): Promise<BrockfolioAccess> {
  const user = await getUser();
  if (!user) return { status: "signed-out" };
  const email = user.email ?? "";
  const role = roleForEmail(email, {
    BROCKFOLIO_OWNER_EMAILS: process.env.BROCKFOLIO_OWNER_EMAILS,
    BROCKFOLIO_PARTNER_EMAILS: process.env.BROCKFOLIO_PARTNER_EMAILS,
  });
  if (!role) return { status: "no-access", email };
  const signedInAt = user.last_sign_in_at ?? "";
  const viewer: BrockfolioViewer = {
    userId: user.id,
    email,
    role,
    signedInAt,
    expiresAt: sessionExpiresAt(role, signedInAt),
  };
  if (isSessionExpired(role, signedInAt, Date.now())) return { status: "expired", viewer };
  return { status: "ok", viewer };
}

/** Where the gate sends someone who can't see `returnTo` right now. */
export function gateRedirectPath(access: BrockfolioAccess, returnTo: string): string | null {
  const next = encodeURIComponent(returnTo);
  switch (access.status) {
    case "signed-out":
      return `/login?next=${next}`;
    case "no-access":
      return "/brockfolio/no-access";
    case "expired":
      return `/brockfolio/expired?next=${next}`;
    default:
      return null;
  }
}

/**
 * For pages and layouts: the signed-in, allow-listed viewer with a live session, or a redirect
 * (sign in / no access / session expired). `returnTo` is the full path, e.g. "/brockfolio/wealth".
 */
export async function requireBrockfolioAccess(returnTo: string): Promise<BrockfolioViewer> {
  const access = await getBrockfolioAccess();
  const to = gateRedirectPath(access, returnTo);
  if (to || access.status !== "ok") redirect(to ?? "/brockfolio/no-access");
  return access.viewer;
}

/** For server actions: the viewer, or null (the action then returns without doing anything). */
export async function brockfolioViewerOrNull(): Promise<BrockfolioViewer | null> {
  const access = await getBrockfolioAccess();
  return access.status === "ok" ? access.viewer : null;
}

/** For server actions only the owner may run (session analytics, share links). */
export async function brockfolioOwnerOrNull(): Promise<BrockfolioViewer | null> {
  const viewer = await brockfolioViewerOrNull();
  return viewer?.role === "owner" ? viewer : null;
}

const PATH_RE = /^\/brockfolio(\/[A-Za-z0-9_-]+)*$/;

/** The page being requested, for layouts' return address (set by src/proxy.ts); falls back to `fallback`. */
export async function currentBrockfolioPath(fallback = "/brockfolio"): Promise<string> {
  const path = (await headers()).get("x-brockfolio-path");
  return path && PATH_RE.test(path) && path.length <= 300 ? path : fallback;
}
