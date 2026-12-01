"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth";
import { brockfolioOwnerOrNull, brockfolioViewerOrNull, getBrockfolioAccess } from "@/lib/brockfolio/access";
import {
  browserFromUserAgent,
  brockfolioDb,
  notifyLogin,
  notifyLogout,
  requestIp,
  requestUserAgent,
  sessionKeyFor,
  warnOnce,
} from "@/lib/brockfolio/store";
import { getShareToken, SHARE_GRANT_COOKIE } from "@/lib/brockfolio/share";
import {
  hashSharePassword,
  isValidShareToken,
  newGrantId,
  newShareToken,
  SHARE_GRANT_MS,
  SHARE_MAX_FAILED_ATTEMPTS,
  shareTokenState,
  validateShareLinkInput,
  verifySharePassword,
  type ShareLinkInput,
} from "@/lib/brockfolio/share-rules";

// Brockfolio server actions: the Manus app's tRPC routers (server/routers.ts sessionNotify, ipRate,
// accessToken; server/analyticsRouter.ts) rebuilt on Supabase. Every action re-checks the gate
// itself (a server action is a public POST endpoint, whatever page it was called from); owner-only
// ones use brockfolioOwnerOrNull. The session id is derived on the server from the signed-in
// account, never taken from the browser. Not ported: server/dafRouter.ts (no page called it; the
// DAF page shows its built-in data) and the Manus OAuth `auth` router.

const SESSION_COOKIE = "bf_session";

// ─── Session analytics (useSessionTracker + sessionNotify) ───

/**
 * Called once per page load by the tracker. Starts the analytics session for this sign-in the first
 * time (and emails the login notice, the app's sessionNotify.login); later calls are no-ops.
 */
export async function startBrockfolioSession(): Promise<{ ok: boolean }> {
  const viewer = await brockfolioViewerOrNull();
  if (!viewer) return { ok: false };
  const key = sessionKeyFor(viewer);
  const jar = await cookies();
  if (jar.get(SESSION_COOKIE)?.value === key) return { ok: true };
  jar.set(SESSION_COOKIE, key, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/brockfolio",
    maxAge: 24 * 60 * 60,
  });

  const ip = await requestIp();
  const userAgent = await requestUserAgent();
  const db = brockfolioDb();
  let isNew = true;
  if (db) {
    const { data, error } = await db
      .from("brockfolio_visitor_sessions")
      .upsert(
        {
          session_key: key,
          user_id: viewer.userId,
          email: viewer.email,
          mode: viewer.role,
          ip_address: ip,
          user_agent: userAgent,
          browser: browserFromUserAgent(userAgent),
          started_at: Date.parse(viewer.signedInAt) || Date.now(),
        },
        { onConflict: "session_key", ignoreDuplicates: true },
      )
      .select("id");
    if (error) warnOnce("start session", error);
    else isNew = (data?.length ?? 0) > 0;
  }
  if (isNew) await notifyLogin(viewer, ip, userAgent);
  return { ok: true };
}

const PATH_RE = /^\/brockfolio(\/[a-z0-9-]*)*$/;

/** A page view (analyticsRouter.logPageView). Returns its id so the tracker can close it later. */
export async function logBrockfolioPageView(path: string, pageTitle: string): Promise<{ id: number | null }> {
  const viewer = await brockfolioViewerOrNull();
  if (!viewer || typeof path !== "string" || !PATH_RE.test(path) || path.length > 512) return { id: null };
  const db = brockfolioDb();
  if (!db) return { id: null };
  const { data, error } = await db
    .from("brockfolio_page_views")
    .insert({
      session_key: sessionKeyFor(viewer),
      path,
      page_title: typeof pageTitle === "string" ? pageTitle.slice(0, 255) : null,
      entered_at: Date.now(),
    })
    .select("id")
    .single();
  if (error) {
    warnOnce("log page view", error);
    return { id: null };
  }
  return { id: (data as { id: number }).id };
}

/** Closes a page view (analyticsRouter.updatePageView) and keeps the session totals current. */
export async function closeBrockfolioPageView(
  id: number,
  durationSec: number,
  scrollDepth: number,
  totals: { pages: number; durationSec: number },
): Promise<void> {
  const viewer = await brockfolioViewerOrNull();
  if (!viewer || !Number.isInteger(id)) return;
  const db = brockfolioDb();
  if (!db) return;
  const key = sessionKeyFor(viewer);
  const clamp = (n: number, max: number) => (Number.isFinite(n) ? Math.min(max, Math.max(0, Math.round(n))) : 0);
  const { error } = await db
    .from("brockfolio_page_views")
    .update({ left_at: Date.now(), duration_sec: clamp(durationSec, 86400), scroll_depth: clamp(scrollDepth, 100) })
    .eq("id", id)
    .eq("session_key", key);
  if (error) return warnOnce("close page view", error);
  const { error: sessionError } = await db
    .from("brockfolio_visitor_sessions")
    .update({ ended_at: Date.now(), total_pages: clamp(totals.pages, 100000), total_duration_sec: clamp(totals.durationSec, 86400 * 7) })
    .eq("session_key", key);
  if (sessionError) warnOnce("update session", sessionError);
}

/**
 * The countdown reached zero (the app's sessionNotify.logout with reason "expired"). Emails once per
 * session; the gate itself already refuses the expired session on the next request.
 */
export async function reportBrockfolioExpired(): Promise<void> {
  const access = await getBrockfolioAccess();
  if (access.status !== "expired") return;
  const jar = await cookies();
  const key = sessionKeyFor(access.viewer);
  if (jar.get(SESSION_COOKIE)?.value !== key) return;
  jar.delete({ name: SESSION_COOKIE, path: "/brockfolio" });
  await notifyLogout(access.viewer, "expired", await requestIp());
}

/** "Sign in again" on /brockfolio/expired: ends the site session and goes to the sign-in page. */
export async function restartBrockfolioSession(formData: FormData): Promise<void> {
  const next = safeNext(formData.get("next"), "/brockfolio");
  const access = await getBrockfolioAccess();
  const jar = await cookies();
  if (access.status === "expired" && jar.get(SESSION_COOKIE)?.value === sessionKeyFor(access.viewer)) {
    await notifyLogout(access.viewer, "expired", await requestIp());
  }
  jar.delete({ name: SESSION_COOKIE, path: "/brockfolio" });
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect(`/login?next=${encodeURIComponent(next)}`);
}

// ─── Owner: session analytics reads (analyticsRouter.getSessionPages, ipRate.listBlocked/unblock) ───

export type BrockfolioPageViewRow = {
  id: number;
  path: string;
  page_title: string | null;
  entered_at: number;
  left_at: number | null;
  duration_sec: number;
  scroll_depth: number | null;
};

export async function getBrockfolioSessionPages(sessionKey: string): Promise<BrockfolioPageViewRow[]> {
  const owner = await brockfolioOwnerOrNull();
  if (!owner || typeof sessionKey !== "string" || !/^[a-f0-9]{32}$/.test(sessionKey)) return [];
  const db = brockfolioDb();
  if (!db) return [];
  const { data, error } = await db
    .from("brockfolio_page_views")
    .select("id, path, page_title, entered_at, left_at, duration_sec, scroll_depth")
    .eq("session_key", sessionKey)
    .order("entered_at", { ascending: true })
    .limit(500);
  if (error) {
    warnOnce("session pages", error);
    return [];
  }
  return (data ?? []) as BrockfolioPageViewRow[];
}

export type BlockedIp = { ip: string; attempts: number; blockedAt: number | null; lastAttemptAt: number | null };

export async function listBrockfolioBlockedIps(): Promise<BlockedIp[]> {
  const owner = await brockfolioOwnerOrNull();
  if (!owner) return [];
  const db = brockfolioDb();
  if (!db) return [];
  const { data, error } = await db
    .from("brockfolio_ip_rate_limits")
    .select("ip_address, attempt_count, blocked_at, last_attempt_at")
    .eq("is_blocked", true)
    .order("blocked_at", { ascending: false })
    .limit(200);
  if (error) {
    warnOnce("blocked IPs", error);
    return [];
  }
  return (data ?? []).map((r) => ({
    ip: r.ip_address as string,
    attempts: r.attempt_count as number,
    blockedAt: r.blocked_at ? Date.parse(r.blocked_at as string) : null,
    lastAttemptAt: r.last_attempt_at ? Date.parse(r.last_attempt_at as string) : null,
  }));
}

export async function unblockBrockfolioIp(ip: string): Promise<{ ok: boolean }> {
  const owner = await brockfolioOwnerOrNull();
  if (!owner || typeof ip !== "string" || ip.length > 45) return { ok: false };
  const db = brockfolioDb();
  if (!db) return { ok: false };
  const { error } = await db
    .from("brockfolio_ip_rate_limits")
    .update({ is_blocked: false, attempt_count: 0, blocked_at: null })
    .eq("ip_address", ip);
  if (error) warnOnce("unblock IP", error);
  return { ok: !error };
}

// ─── Owner: share links (accessToken.create / list / revoke) ───

export type ShareLinkSummary = {
  id: number;
  token: string;
  label: string | null;
  maxViews: number;
  currentViews: number;
  expiresAt: string;
  isActive: boolean;
  createdAt: string;
};

export async function createBrockfolioShareLink(
  input: ShareLinkInput,
): Promise<{ ok: true; token: string; path: string } | { ok: false; error: string }> {
  const owner = await brockfolioOwnerOrNull();
  if (!owner) return { ok: false, error: "Only the owner can create share links." };
  const problem = validateShareLinkInput(input);
  if (problem) return { ok: false, error: problem };
  const db = brockfolioDb();
  if (!db) return { ok: false, error: "Share links aren't available yet." };
  const token = newShareToken();
  const { error } = await db.from("brockfolio_access_tokens").insert({
    token,
    password_hash: hashSharePassword(input.password),
    max_views: input.maxViews,
    expires_at: new Date(Date.now() + input.expiresInDays * 86400000).toISOString(),
    label: input.label?.trim() || null,
    created_by: owner.userId,
  });
  if (error) {
    warnOnce("create share link", error);
    return { ok: false, error: "Share links aren't available yet." };
  }
  return { ok: true, token, path: `/brockfolio/share/${token}` };
}

export async function listBrockfolioShareLinks(): Promise<ShareLinkSummary[]> {
  const owner = await brockfolioOwnerOrNull();
  if (!owner) return [];
  const db = brockfolioDb();
  if (!db) return [];
  const { data, error } = await db
    .from("brockfolio_access_tokens")
    .select("id, token, label, max_views, current_views, expires_at, is_active, created_at")
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) {
    warnOnce("list share links", error);
    return [];
  }
  return (data ?? []).map((t) => ({
    id: t.id as number,
    token: t.token as string,
    label: (t.label as string | null) ?? null,
    maxViews: t.max_views as number,
    currentViews: t.current_views as number,
    expiresAt: t.expires_at as string,
    isActive: t.is_active as boolean,
    createdAt: t.created_at as string,
  }));
}

export async function revokeBrockfolioShareLink(id: number): Promise<{ ok: boolean }> {
  const owner = await brockfolioOwnerOrNull();
  if (!owner || !Number.isInteger(id)) return { ok: false };
  const db = brockfolioDb();
  if (!db) return { ok: false };
  const { error } = await db.from("brockfolio_access_tokens").update({ is_active: false }).eq("id", id);
  if (error) warnOnce("revoke share link", error);
  return { ok: !error };
}

// ─── Public: unlocking a share link (accessToken.validate) ───

export type UnlockResult = { ok: true } | { ok: false; error: string };

export async function unlockBrockfolioShareLink(token: string, password: string): Promise<UnlockResult> {
  if (!isValidShareToken(token) || typeof password !== "string") return { ok: false, error: "Token not found or expired" };
  if (!password.trim()) return { ok: false, error: "Please enter a password" };
  const db = brockfolioDb();
  if (!db) return { ok: false, error: "Token not found or expired" };

  const ip = await requestIp();
  const { data: limit, error: limitError } = await db
    .from("brockfolio_ip_rate_limits")
    .select("id, attempt_count, is_blocked")
    .eq("ip_address", ip)
    .maybeSingle();
  if (limitError) warnOnce("share rate limit", limitError);
  if (limit?.is_blocked) {
    return { ok: false, error: "Access denied. Your IP has exceeded the maximum number of attempts." };
  }

  const row = await getShareToken(token);
  const state = shareTokenState(row, Date.now());
  if (!row || state === "not-found" || state === "revoked" || state === "expired") return { ok: false, error: "Token not found or expired" };

  if (!verifySharePassword(password.slice(0, 200), row.password_hash)) {
    const attempts = ((limit?.attempt_count as number | undefined) ?? 0) + 1;
    const blocked = attempts >= SHARE_MAX_FAILED_ATTEMPTS;
    const now = new Date().toISOString();
    const { error } = await db
      .from("brockfolio_ip_rate_limits")
      .upsert(
        { ip_address: ip, attempt_count: attempts, is_blocked: blocked, last_attempt_at: now, blocked_at: blocked ? now : null, updated_at: now },
        { onConflict: "ip_address" },
      );
    if (error) warnOnce("share rate limit write", error);
    return { ok: false, error: "Invalid password" };
  }
  if (state === "exhausted") return { ok: false, error: "Maximum views exceeded" };

  // Count the view only if nobody else used it in the meantime (compare-and-set on current_views).
  const { data: counted, error: countError } = await db
    .from("brockfolio_access_tokens")
    .update({ current_views: row.current_views + 1 })
    .eq("id", row.id)
    .eq("current_views", row.current_views)
    .select("id");
  if (countError || !counted?.length) return { ok: false, error: "Please try again." };

  const grantId = newGrantId();
  const { error: logError } = await db.from("brockfolio_access_logs").insert({
    token_id: row.id,
    ip_address: ip,
    user_agent: await requestUserAgent(),
    grant_id: grantId,
    grant_expires_at: new Date(Date.now() + SHARE_GRANT_MS).toISOString(),
  });
  if (logError) {
    warnOnce("share access log", logError);
    return { ok: false, error: "Please try again." };
  }
  if (limit) await db.from("brockfolio_ip_rate_limits").update({ attempt_count: 0 }).eq("ip_address", ip);

  (await cookies()).set(SHARE_GRANT_COOKIE, grantId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: `/brockfolio/share/${token}`,
    maxAge: SHARE_GRANT_MS / 1000,
  });
  return { ok: true };
}
