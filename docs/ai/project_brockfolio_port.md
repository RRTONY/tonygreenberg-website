# Brockfolio port (/brockfolio) — all pages ported, not merged

Brockfolio ("Portfolio Intelligence") was a private family-office dashboard on Manus
(`portfoliofamilyoffice.manus.space`, source exported to `~/Downloads/brock-portfolio-dashboard` on the
webmaster's Mac: Vite + React 19 + wouter + tRPC + Drizzle/MySQL + Manus OAuth). Being rebuilt here at
`/brockfolio` with a **real server-side login**, following the SoulSmoke/LiquidSun/Aqueous recipe
(`project_soulsmoke_port.md`). Branch `feat/brockfolio` (started 2026-12-01). Not merged.

## Security model (the point of this port)

- The app's `PasswordGate` checked two shared passwords **in the browser** (readable in the JS) and kept the
  "session" in localStorage. Removed entirely.
- Sign-in is this site's Supabase Auth (`/login`). Access is an allow-list in env vars:
  `BROCKFOLIO_OWNER_EMAILS` (role owner) and `BROCKFOLIO_PARTNER_EMAILS` (role partner), comma-separated,
  case-insensitive; owner wins if on both; neither set = nobody gets in. Rules: `src/lib/brockfolio/access-rules.ts`.
- Session length, checked on the server on every request: owner 20 min, partner 24 h, counted from Supabase
  `last_sign_in_at` (the app's sign-in card said "Owner: 20 min / Partner: 24 hrs"; its code said 30/20 and lived
  in localStorage). Expired → `/brockfolio/expired` ("Sign in again" signs out and opens `/login?next=`).
- Gate: `src/lib/brockfolio/access.ts`. Not signed in → `/login?next=<page>`; signed in but not listed →
  `/brockfolio/no-access`. Called in the `(gated)` layout, the `(shell)` layout, **every page**, and **every server
  action** (actions.ts). Layout return addresses come from the `x-brockfolio-path` header set in `src/proxy.ts`
  (only used for the return URL, never for the decision).
- All portfolio data lives in `src/lib/content/brockfolio/*.ts`, each with `import "server-only"`. Client
  components never import it (types via `import type` only) and must contain no portfolio facts (names, figures,
  people, places, quotes); data reaches them only as props after the gate. Pages are Server Components where
  possible so their copy never ships as JS.
- Every page is dynamic (reads the session cookie). `next.config.ts` adds `Cache-Control: private, no-store`,
  `X-Robots-Tag: noindex…`, `Referrer-Policy: no-referrer` on `/brockfolio` and `/brockfolio/:path*`. Metadata
  `brockfolioMetadata()` (`src/lib/brockfolio/seo.ts`): noindex/nofollow/noarchive, no canonical, no OG.
  `public/robots.txt` has `Disallow: /brockfolio` in every crawler group. Not in sitemap, site search or llms.txt.
- `/brockfolio/share/<token>`: time/view-limited, password-protected link to the Public View for people without an
  account. Validated server-side (`src/lib/brockfolio/share.ts`, `share-rules.ts`): scrypt-hashed password, strict
  token format, compare-and-set view counting, a one-hour httpOnly grant cookie scoped to that link, 5 wrong
  passwords per IP → blocked (owner unblocks in Session Analytics). Owner actions create/list/revoke links.
- `/public` and `/press`: treated as private (the whole Manus app sat behind the gate; nothing in the source says
  they were meant to be public).

## Where things live

| Original | Here |
| --- | --- |
| `client/src/data/*.ts` | `src/lib/content/brockfolio/*.ts` (unchanged, server-only). Not copied (no page imported them): contactsData, financialData, legalData, newsData |
| `index.css` | `src/app/brockfolio/brockfolio.css` (scoped `.brockfolio-root`, `bf-` keyframes, minimal mode = `data-design="minimal"`); neon colors in `globals.css` `@theme` |
| Google Fonts | `src/lib/fonts/brockfolio-fonts.ts` |
| shadcn primitives | `src/components/brockfolio/ui.tsx` (server-safe) + `ui-client.tsx` (Radix; portals into `.brockfolio-root`) |
| ContentProtection, DesignModeContext/Toggle | `src/components/brockfolio/brockfolio-root.tsx` |
| DashboardLayout | `src/components/brockfolio/brockfolio-shell.tsx`, used by `src/app/brockfolio/(gated)/(shell)/layout.tsx`; menu in `nav.ts` (`bf()` adds the prefix) |
| PasswordGate timer badge + useSessionTracker | `src/components/brockfolio/session-badge.tsx` |
| server routers (sessionNotify, ipRate, accessToken, analytics) | `src/app/brockfolio/actions.ts`, `src/lib/brockfolio/store.ts` |
| notifyOwner | `notifyBrockfolio()` → `sendEmail` to `BROCKFOLIO_NOTIFY_EMAIL` (skipped if unset) |
| drizzle schema | `supabase/migrations/0012_brockfolio.sql` (**not applied**) |

## Env vars (set in Netlify too)

`BROCKFOLIO_OWNER_EMAILS`, `BROCKFOLIO_PARTNER_EMAILS`, `BROCKFOLIO_NOTIFY_EMAIL` (optional). Uses existing
`NEXT_PUBLIC_SUPABASE_*`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`.

## Migration

`supabase/migrations/0012_brockfolio.sql`: brockfolio_visitor_sessions, _page_views, _access_tokens, _access_logs,
_ip_rate_limits, _daf_accounts/_contributions/_grants. RLS on, no policies (service role only). The webmaster applies
it; until then analytics/share links quietly do nothing (`warnOnce`).

## How a page is built (part 2, 2026-12-01)

- Route `src/app/brockfolio/(gated)/(shell)/<route>/page.tsx` (Public View: `(gated)/public`, no menu, like the app):
  `metadata = brockfolioMetadata(title)`, `await requireBrockfolioAccess("/brockfolio/<route>")` before anything else,
  then `<XPage />` from `src/components/brockfolio/pages/<name>.tsx`. No catch-all any more: an unknown
  `/brockfolio/x` is a plain 404.
- Pages are Server Components; inline figures from the app's page files live in
  `src/lib/content/brockfolio/pages/<name>.ts` (server-only). Radix Tabs/Select/Dialog from `ui-client.tsx` wrap
  server-rendered children, so most tabbed pages need no client file.
- Client islands (`<name>-client.tsx`, `client-bits.tsx`: AnimatedCounter, ClickableCard) take data only as props
  and hold no portfolio facts. Filters over server-rendered cards use a small context (reputation, real estate,
  deadlines, tax, benchmarks): the cards render on the server, the island only hides/shows them by key.
- recharts charts are small client components; tooltip formatters are exported for tests.
- Request-time values (`Date.now()`) are read in the route through a content helper (`requestTime()`), not in a
  component (react-hooks/purity).
- Owner only: `/add` and `/session-analytics` (partners get an "Owner Access Required" card and the menu hides them,
  `OWNER_ONLY_PATHS` in `nav.ts`), and the Settings "Share links" card. Session lengths stay owner 20 min / partner 24 h.
- Session Analytics reads sessions/overview on the server (`src/lib/brockfolio/session-analytics.ts`, owner checked
  in the route); a row's page list, blocked IPs and unblock go through the owner-checked actions.
- Settings: owner card to create/list/revoke share links (`createBrockfolioShareLink`, `listBrockfolioShareLinks`,
  `revokeBrockfolioShareLink`); the app's own fields stay local only (its Save did nothing).
- Fonts: self-hosted with `next/font/local` from `src/lib/fonts/files/<family>/` (Turbopack's Google-font loader
  fails builds at random; see `feedback_self_hosted_fonts.md` from PR #63).

## Leak check

`pnpm build && pnpm start`, then `node scripts/check-brockfolio-leaks.mjs --base=http://localhost:3000`. It collects
distinctive literals (names, quotes, $ figures; ~2150) from `src/lib/content/brockfolio/**`, drops ones the rest of
the site also uses plus a short allow-list of generic status labels, then greps every `.next/static` file and the
signed-out response of every `/brockfolio` route, and checks each route 307s to `/login?next=` with
`Cache-Control: private, no-store` and `X-Robots-Tag: noindex`. Exit 1 on any hit. Run it after every batch.

## New dependency

`recharts@3.10.1` (the app's 11 chart-using files: ~40 Area/Bar/Pie/Radar/Line/Composed charts). Approved by the
owner (2026-12-01).

## Removed / not carried over

Manus OAuth/useAuth, tRPC, Manus analytics, debug collector, ComponentShowcase, AIChatBox, Map, ManusDialog,
voiceTranscription, llm, the shared passwords, the per-IP 2-session cap (replaced by named accounts; the table now
rate-limits share-link passwords), the gate's background video (Manus CDN). The Intro's two hero images were signed
Manus links that now return "Unknown Key"; a CSS glass orb stands in (owner to supply images).

## Status (2026-12-01, part 2)

Done: every page of the Manus app (28 routes + Intro) ported; Public View inside the share page; Session Analytics
and Settings share links wired; owner-only pages; fonts self-hosted; `[page]` catch-all and `not-ported.tsx` deleted.
Leak check: 0 hits. Differences from the app worth knowing: brand icons (X, YouTube, LinkedIn, Instagram) are generic
lucide icons (this lucide has none); navy-on-dark headings on Risk/Tax/Reputation-type pages use the light text colour
where they were unreadable; emoji icons are lucide icons; fixed multi-column grids collapse on phones; buttons that
did nothing in the app still do nothing (Data Entry saves nothing, Settings Save, report requests). Session Analytics'
"IP Rate Limiting" card describes the share-link password limit (5 wrong → blocked) instead of the app's 2-session cap.
Open: apply migration 0012 and set the env vars (below), owner to supply the two Intro images, review on a deploy
preview with a real owner and partner account.
