# TonyGreenberg.com: cinematic homepage corrections
Date: 2026-12-08. Review candidate rebased onto current main at `b14903b9e5f53e45c1aaf8130f0a160a7e13cb8c`, without merging PR #83. The earlier homepage redesign was withdrawn at the owner's request. The owner approved only this narrower release, contingent on passing release checks. No CMS writes, account changes, or additions to production settings.

| Area | Change | Rollback |
|---|---|---|
| `home-hero.tsx` | Keep the original full-width kintsugi photo, headline, count and links. Replace effects washing over the bowl with localized shading behind the original copy. Use solid gold/white text and a higher-contrast CTA. | Revert the file in this local patch. |
| `page.tsx` | Preserve the exact existing homepage section order and archive; add a secondary ABIT text link below the existing discovery sections. | Revert the one inserted link block. |
| Homepage sections | Increase text and control contrast within the existing BrewSoul, Editor's Picks and Throughline treatments. Graphics, layout and copy remain. | Revert the three component diffs. |
| ImpactSoul | Shared line: ImpactSoul is working toward tokenizing data centers and cultural assets. Plain email-only ABIT interest link on Investments; remove launch dates, priority promises and assertions of live tokens from the updated company marketing and metadata. | Revert the scoped positioning diffs. |

Other pages keep the existing header and footer. The existing production homepage treatment of the case file is not changed by this patch. PR #83 stays separate; no Davos or testimonial copy is edited. Published essays, historical writing and the external ImpactSoul site are outside scope.

## Ten-minute QA
1. Verify layout at 320, 390 and 1440 pixels. The image stays in the full-width hero with the bowl visible; the original headline and the sequence of sections are preserved.
2. Tab across the hero and check focus, overlap, and the CTA on a light and a dark crop. Check main and stat labels in the original BrewSoul band, the three story cards, and the Throughline.
3. On homepage, verify that Request ABIT updates is a small secondary link below the existing discovery sections. On Investments it composes an email and does not claim enrollment, availability or an investment offer. Do not send test email.
4. Verify article hold links, Wiser and Davos copy against PR #83. Run the relevant tests and a full production build before any release.
5. Run an automated accessibility audit followed by manual checks on photographed text, navigation and interactions; an automated pass alone is not WCAG certification.

## Unverified
- Full production build and production deployment have not been verified. The local code and previews are review-only.
- Existing unrelated visual and content issues were not redesigned as part of this pass.
- Historical essays and the external company site were not swept or modified. No claim of ABIT launch, enrollment, ownership rights, or investor outcomes is made.
