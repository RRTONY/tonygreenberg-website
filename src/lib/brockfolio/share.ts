import "server-only";
import { cookies } from "next/headers";
import { brockfolioDb, warnOnce } from "./store";
import { isValidShareToken, shareTokenState, type ShareTokenState } from "./share-rules";

// Server side of /brockfolio/share/<token>. The page renders the shared (public) dashboard ONLY when
// the token is active in the database AND this browser holds a grant cookie that a correct password
// created (unlockShareLink in src/app/brockfolio/actions.ts). Anything else gets a state screen with
// no portfolio data in it.

export const SHARE_GRANT_COOKIE = "bf_share_grant";

export type ShareTokenRow = {
  id: number;
  token: string;
  password_hash: string;
  max_views: number;
  current_views: number;
  expires_at: string;
  is_active: boolean;
  label: string | null;
};

export async function getShareToken(token: string): Promise<ShareTokenRow | null> {
  if (!isValidShareToken(token)) return null;
  const db = brockfolioDb();
  if (!db) return null;
  const { data, error } = await db
    .from("brockfolio_access_tokens")
    .select("id, token, password_hash, max_views, current_views, expires_at, is_active, label")
    .eq("token", token)
    .maybeSingle();
  if (error) {
    warnOnce("share token lookup", error);
    return null;
  }
  return (data as ShareTokenRow | null) ?? null;
}

export type ShareView =
  | { state: Exclude<ShareTokenState, "active">; expiresAt?: string; maxViews?: number }
  | { state: "locked"; viewsRemaining: number; expiresAt: string }
  | { state: "open"; viewsRemaining: number };

/** What /brockfolio/share/<token> may show to this browser right now. */
export async function resolveShareView(token: string): Promise<ShareView> {
  const row = await getShareToken(token);
  const now = Date.now();
  const state = shareTokenState(row, now);
  // A grant stays good for its hour even when that unlock used the last view.
  const grant = row ? await hasValidGrant(row.id) : false;
  if (row && grant && (state === "active" || state === "exhausted")) {
    return { state: "open", viewsRemaining: Math.max(0, row.max_views - row.current_views) };
  }
  if (row && state === "active") {
    return { state: "locked", viewsRemaining: Math.max(0, row.max_views - row.current_views), expiresAt: row.expires_at };
  }
  if (state === "expired") return { state, expiresAt: row?.expires_at };
  if (state === "exhausted") return { state, maxViews: row?.max_views };
  return { state: state === "revoked" ? "revoked" : "not-found" };
}

async function hasValidGrant(tokenId: number): Promise<boolean> {
  const grant = (await cookies()).get(SHARE_GRANT_COOKIE)?.value;
  if (!grant || !/^[A-Za-z0-9_-]{16,64}$/.test(grant)) return false;
  const db = brockfolioDb();
  if (!db) return false;
  const { data, error } = await db
    .from("brockfolio_access_logs")
    .select("id")
    .eq("token_id", tokenId)
    .eq("grant_id", grant)
    .gt("grant_expires_at", new Date().toISOString())
    .maybeSingle();
  if (error) {
    warnOnce("share grant lookup", error);
    return false;
  }
  return !!data;
}
