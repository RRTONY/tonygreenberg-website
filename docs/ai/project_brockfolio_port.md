# Brockfolio port (/brockfolio) — WORK IN PROGRESS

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

## New dependency

`recharts@3.10.1` (the app's 11 chart-using files: ~40 Area/Bar/Pie/Radar/Line/Composed charts). Flag for the
owner (AGENTS.md: no new deps without asking).

## Removed / not carried over

Manus OAuth/useAuth, tRPC, Manus analytics, debug collector, ComponentShowcase, AIChatBox, Map, ManusDialog,
voiceTranscription, llm, the shared passwords, the per-IP 2-session cap (replaced by named accounts; the table now
rate-limits share-link passwords), the gate's background video (Manus CDN). The Intro's two hero images were signed
Manus links that now return "Unknown Key"; a CSS glass orb stands in (owner to supply images).

## Status (2026-12-01)

Done: gate, layouts, data layer, CSS, fonts, primitives, shell, session badge/tracker, actions, migration,
share route (shows "not ported" in place of the Public View), no-access/expired pages, robots/headers/SiteChrome,
recent-creations card linked, Intro page. Every other route renders the gated "not ported yet" card
(`(shell)/[page]/page.tsx`). See NEXTJS-MIGRATION-TODO.md for the remaining steps.
