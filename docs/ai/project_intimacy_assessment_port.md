# Unified Intimacy Intelligence Assessment port (/intimacy-assessment)

The Unified Intimacy Intelligence Assessment (UIIA, "Map the invisible architecture of your intimacy", 15 questions
across five research domains) was a separate Manus app (`intimacyassess-tcir3hon.manus.space`). Its source was
exported from Manus (`~/Downloads/intimacy-assessment` on the webmaster's Mac: Vite + React 19 + wouter + Tailwind v4
+ shadcn/radix + framer-motion, client-only: no server calls, no login, no database). Ported 2026-12-01 on branch
`feat/intimacy-assessment` with the **same UI, copy and behaviour, minus anything Manus**, as its own sub-site
(SiteChrome hides the main header/footer), following `project_soulsmoke_port.md` "How to port a page" and the
Aqueous/Sake examples.

## Where things live

| Original (UIIA app) | Here |
| --- | --- |
| `client/src/App.tsx` router (`/`, `/about`, `/assessment`, `/personas`, `/personas/:id`, `/results`, 404) | `src/app/intimacy-assessment/**/page.tsx` (`/` → `/intimacy-assessment`); route list `uiiaRoutes` in `src/lib/content/intimacy-assessment/nav.ts` (`ia("/about")` adds the prefix) |
| `client/src/index.css` | `src/app/intimacy-assessment/uiia.css`: every selector under `.uiia-root` (the layout's wrapper), the app's dark navy palette as shadcn tokens, its `.container`/`.flex` rules, `.glow-cyan`, print styles, `uiia-grow` keyframes |
| `@theme` signal colors (cyan, coral, violet, phosphor, amber) | `globals.css` `@theme`: `uiia-cyan`, `uiia-coral`, `uiia-violet`, `uiia-phosphor`, `uiia-amber` (prefixed: SoulSmoke already owns `coral`). Classes `text-cyan` → `text-uiia-cyan` etc. |
| inline hex colors (`style={{ color: d.color, backgroundColor: \`${color}10\` }}`) | `src/lib/content/intimacy-assessment/palette.ts`: full literal classes per signal color (`signal(hex).selected` = `border-[#00F0FF] bg-[#00F0FF10]`...) |
| Google Fonts link (Space Grotesk, IBM Plex Sans, Space Mono) | `src/lib/fonts/uiia-fonts.ts` (next/font). `font-sans`/`font-mono` read `--font-body`/`--font-mono`, set on `.uiia-root`; `font-display` is a class in `uiia.css` |
| `Navigation` | `src/components/intimacy-assessment/uiia-nav.tsx` (rendered once in `src/app/intimacy-assessment/layout.tsx`) |
| per-page `<footer>` blocks (3 slightly different versions) | `uiia-footer.tsx` (`variant="home" \| "standard" \| "personas"`, each page keeps its own) |
| `ParticleField`, `ShareButton`, `PrintButton` | `particle-field.tsx`, `share-button.tsx`, `print-button.tsx` |
| pages | `src/components/intimacy-assessment/pages/` (`home`, `about`, `personas`, `results`); About's two collapsible lists are `domain-validity-list.tsx` and `faq-list.tsx`; the results radar is `radar-chart.tsx` |
| `pages/Assessment.tsx` | step registry (CONTRIBUTING rule 19): `src/components/intimacy-assessment/assessment/` (`assessment.tsx`, `hook/use-assessment.ts`, `components/step-intro.tsx`, `components/step-questions.tsx`, `data/assessment.data.ts`) |
| `lib/assessmentData.ts` (questions, research data, scoring) | `src/lib/content/intimacy-assessment/assessment-data.ts`, unchanged (3 lint warnings for unused variables in the original scoring are left as they were) |
| persona data inside `pages/Personas.tsx` | `src/lib/content/intimacy-assessment/personas.ts`, unchanged |
| `components/ui/slider` | `src/components/ui/slider.tsx` (added with the shadcn CLI; `uiia.css` restores the app's 6px track / 16px thumb) |
| index.html title / meta / JSON-LD | `src/lib/content/intimacy-assessment/seo.ts` + `structured-data.ts` + `uiia-json-ld.tsx` |
| no favicon (Manus default), no share image | `src/app/intimacy-assessment/icon.tsx` (the nav's sacred-geometry mark on navy), `opengraph-image.tsx` (the Home headline in the app's colors, built static; named explicitly as the Open Graph and X image in `seo.ts`, because a page's own openGraph images win over the file convention) |
| background pictures (Manus private storage) | `src/lib/content/intimacy-assessment/images.ts` (all `null`, see Images) + `uiia-backdrop.tsx` |

State: the assessment keeps its answers in component state and, on finishing, writes the app's own sessionStorage keys
`uiia-results` and `uiia-answers` (same as the app); `/results` reads `uiia-results` and sends a visitor without one to
the assessment. Nothing is stored on a server, as on the app.

## Removed (not stubbed)

- **Payment gate.** `stripeConfig.ts` held placeholder Stripe links (`https://buy.stripe.com/REPLACE_WITH_YOUR_ASSESSMENT_LINK`)
  and `hasValidAccess()` always returned true (`enforcePayment: false`), so live never showed the "$20 unlock" screen,
  the "Preview limit" badge or the `[Dev] Skip payment` button. Only the paid wording live showed is ported
  ("Your Assessment Awaits", "Begin Assessment", all 15 questions); the paywall screen, `?paid=true` handling and the
  `uiia-access` sessionStorage key are gone. The whole assessment and results are free, as on live.
- **Donation banner** (`DonationBanner`, on About, Results and Personas). Its only button/link went to the placeholder
  `https://buy.stripe.com/REPLACE_WITH_YOUR_DONATION_LINK`, a dead link on live. Not rendered; a comment in each page
  says so. Put it back if Tony sets up a real donation link.
- **ContentProtection**: it only blocked right-click, copy/cut, text selection, dragging, Ctrl/Cmd+A/C/S/U/P and the
  developer-tools shortcuts (plus CSS that disabled image dragging). Removed with its CSS; PrintButton's
  selection toggling went with it (it now just calls `window.print()`).
- Manus: the Umami analytics `<script>` (`%VITE_ANALYTICS_ENDPOINT%/umami`), the `__manus__/debug-collector.js`,
  `ManusDialog`, `Map` (Manus maps proxy, unused), `const.ts` (Manus OAuth login URL, unused), the server stub.
- Unused app scaffolding: `AssessmentContext` (provided but never read by any page), `ThemeContext` (only forced dark;
  `uiia.css` does that on the wrapper), `ErrorBoundary` (the site's own error page), `Toaster`, `TooltipProvider`,
  the 50+ unused shadcn components, `useComposition`/`useMobile`/`usePersistFn` hooks, and the unused CSS effects
  (glitch-text, scan-lines, pulse-ring, topo-drift).
- framer-motion → tw-animate classes and the shared `<Reveal>` (`src/components/liquidsun/motion.tsx`) at the app's own
  distances/durations/staggers; score bars grow with the `uiia-grow` keyframes. Exit animations between questions and
  personas (a quick fade) are dropped. Everything gives way to "reduce motion".

## Changed on purpose (rule 20 and small fixes)

- `/personas/:id` existed in the app but ignored the id (always Sarah). Here `/intimacy-assessment/personas/sarah|marcus|jordan`
  open that persona (static, `dynamicParams = false`, other ids are the UIIA 404).
- The H1 had no space before its line breaks, so its text read "invisiblearchitecture"; a space was added (no visual change).
- "TonyGreenberg.com" links in the nav and footers open this site's home in the same tab (the app opened tonygreenberg.com
  in a new tab from its Manus domain). ImpactSoul.is stays an external link.
- Collapsed panels on The Science (domain details, FAQ) stay in the page hidden, so their text is in the server HTML.
- ParticleField no longer stacks `ctx.scale()` on every window resize (the dots grew each resize).
- Accessibility: menu button label/aria-expanded, `aria-pressed` on answers and persona cards, labels on question dots,
  a progressbar role, the radar chart has a text label, decorative icons/SVGs hidden.
- Results "Loading results..." text → a spinner (house rule). The radar chart reads the next/font Space Mono family.

## Images

The four pictures (Home hero: a Flower of Life over topographic lines; the personas picture; the assessment background;
the results mandala) were hot-linked from `private-us-east-1.manuscdn.com` and were **already deleted** there: every
URL returns HTTP 403 "Unknown Key" (checked 2026-12-01), the export holds no copy, and the live Manus site shows only
the gradients where they were. So each section shows its gradient here too (as live does now). To restore one, upload
it to Sanity and fill its entry in `images.ts`; `UiiaBackdrop` draws it at the app's opacity.

## Copy left as live (needs the owner)

Home, About and Personas still say "Start Free Preview" and "Preview the first 3 questions free. Full assessment &
personalized profile: $20.", and the Home comparison table lists the UIIA at "$20", although (as on live) the whole
assessment is free. That's Tony's copy, so it wasn't changed; owner to decide the wording.

## SEO

Home keeps the app's own title ("Unified Intimacy Intelligence Assessment | Tony Greenberg") and its og:description;
the other pages are titled "<their H1> | UIIA" and described with their own intro line (`UIIA_SEO` in `seo.ts`); each
persona page uses the persona's name/age/role, card line and attachment summary. Canonicals on this site; author Tony.
JSON-LD: the app's WebApplication (free Offer, HealthApplication, five `about` topics) + a WebPage and breadcrumb per page.
`/results` is noindex, has no JSON-LD and is left out of the sitemap. Sitemap: 4 pages + 3 personas. Site search: 4
entries (`search-directory.ts`). `public/llms.txt`: a UIIA section. `/recent-creations`: the "Intimacy Intelligence
(UIIA)" card links here, and its description now names the app's real five domains (it listed "presence, vulnerability,
attunement, repair, sacred play" and "Love as Dharma", which the app never mentions).

## Checked (2026-12-01)

Typecheck, eslint on changed files, unit tests (`__tests__/**/intimacy-assessment/**`, every new file 90%+ lines), production
build (all UIIA routes static), and the production server in Chrome at 375 / 820 / 1280px: every route 200, no console
errors, no sideways scroll, no broken images, the full assessment answered end to end (15 questions → results → a
persona), compared with the live Manus site side by side. See the commit message / migration TODO for the exact results.
