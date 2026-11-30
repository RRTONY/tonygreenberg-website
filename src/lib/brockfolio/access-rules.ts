// Brockfolio (/brockfolio) access rules, kept free of Next.js and Supabase imports so they can be
// unit-tested directly. The server-side gate that uses them is src/lib/brockfolio/access.ts.
//
// Who may enter is an allow-list in two env vars (comma-separated emails, case-insensitive):
//   BROCKFOLIO_OWNER_EMAILS   → role "owner"
//   BROCKFOLIO_PARTNER_EMAILS → role "partner"
// An email on both lists is an owner. No list set means nobody gets in (fail closed).
//
// Session lengths are the ones the Manus app showed on its sign-in card ("Owner: 20 min",
// "Partner: 24 hrs"), counted from the moment the person signed in to this site (Supabase's
// last_sign_in_at). The app's code disagreed with its own card (30 min / 20 min, kept only in the
// browser's localStorage); the card is what the owner saw and asked for.

export type BrockfolioRole = "owner" | "partner";

export const SESSION_LIMIT_MS: Record<BrockfolioRole, number> = {
  owner: 20 * 60 * 1000,
  partner: 24 * 60 * 60 * 1000,
};

/** "a@x.com, B@Y.com ,," → ["a@x.com", "b@y.com"] */
export function parseEmailList(raw: string | undefined | null): string[] {
  return (raw ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter((e) => e.length > 0 && e.includes("@"));
}

export type AllowListEnv = {
  BROCKFOLIO_OWNER_EMAILS?: string;
  BROCKFOLIO_PARTNER_EMAILS?: string;
};

/** The role an email has on the allow-list, or null when it isn't on either list. */
export function roleForEmail(email: string | undefined | null, env: AllowListEnv): BrockfolioRole | null {
  if (!email) return null;
  const e = email.trim().toLowerCase();
  if (!e) return null;
  if (parseEmailList(env.BROCKFOLIO_OWNER_EMAILS).includes(e)) return "owner";
  if (parseEmailList(env.BROCKFOLIO_PARTNER_EMAILS).includes(e)) return "partner";
  return null;
}

/**
 * When this role's session ends (ms since epoch), counted from the sign-in time. An unknown or
 * unreadable sign-in time counts as already expired, so a missing value can never mean "forever".
 */
export function sessionExpiresAt(role: BrockfolioRole, signedInAt: string | null | undefined): number {
  if (!signedInAt) return 0;
  const start = Date.parse(signedInAt);
  if (Number.isNaN(start)) return 0;
  return start + SESSION_LIMIT_MS[role];
}

export function isSessionExpired(role: BrockfolioRole, signedInAt: string | null | undefined, now: number): boolean {
  return now >= sessionExpiresAt(role, signedInAt);
}
