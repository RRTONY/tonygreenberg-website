import { createServiceRoleClient, isServiceRoleConfigured } from "@/lib/supabase/service-role";
import {
  REVIEW_COOKIE,
  REVIEW_MAX_AGE,
  REVIEW_PATH,
  ensureRobotsMeta,
  isValidReviewCookie,
  lockedPageHtml,
  makeReviewCookie,
  readCookie,
  reviewPasswordMatches,
} from "@/lib/review-gate";

// Password-locked review page (M9). The article sits in the PRIVATE Supabase bucket
// "review-private" and is only fetched after a valid cookie. No metadata, no layout:
// the response is raw HTML so nothing from the site shell leaks to signed-out requests.
export const dynamic = "force-dynamic";

const HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "no-referrer",
};

const WRONG_PASSWORD_DELAY_MS = 800;

function locked(status: number, wrong = false) {
  return new Response(lockedPageHtml(wrong), { status, headers: HEADERS });
}

export async function GET(request: Request) {
  if (!isValidReviewCookie(readCookie(request.headers.get("cookie"), REVIEW_COOKIE))) return locked(200);
  if (!isServiceRoleConfigured()) return new Response("Unavailable", { status: 503, headers: HEADERS });
  const { data, error } = await createServiceRoleClient().storage.from("review-private").download("jetblue-velvet-rope.html");
  if (error || !data) return new Response("Unavailable", { status: 503, headers: HEADERS });
  return new Response(ensureRobotsMeta(await data.text()), { status: 200, headers: HEADERS });
}

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const attempt = String(form?.get("password") ?? "");
  const cookie = reviewPasswordMatches(attempt) ? makeReviewCookie() : null;
  if (!cookie) {
    await new Promise((resolve) => setTimeout(resolve, WRONG_PASSWORD_DELAY_MS));
    return locked(401, true);
  }
  const secure = request.headers.get("x-forwarded-proto") === "https";
  const headers = new Headers(HEADERS);
  headers.set("Location", REVIEW_PATH);
  headers.set(
    "Set-Cookie",
    `${REVIEW_COOKIE}=${cookie}; Path=${REVIEW_PATH}; Max-Age=${REVIEW_MAX_AGE}; HttpOnly; SameSite=Lax${secure ? "; Secure" : ""}`,
  );
  return new Response(null, { status: 303, headers });
}
