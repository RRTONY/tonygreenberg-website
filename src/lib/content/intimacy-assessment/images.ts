// The UIIA app's four background pictures (Home hero, the personas picture, the assessment background and
// the results mandala). They were hot-linked from private Manus storage (private-us-east-1.manuscdn.com)
// and were already deleted there when this was ported: every one returns HTTP 403 "Unknown Key" (checked
// 2026-12-01), the export holds no copy, and the live Manus site shows only its gradients where they were.
// So the pages show the same gradients for now. To bring a picture back, upload it to Sanity and fill its
// entry ({ src: Sanity CDN url, width, height, alt }); every section that used it shows it again, at the
// app's own opacity. Rule: no Manus URL here, ever (CONTRIBUTING rule 12).

export type UiiaImage = { src: string; width: number; height: number; alt: string };

export const uiiaImages: Record<"hero" | "personas" | "assessment" | "results", UiiaImage | null> = {
  /** Home hero: a Flower of Life pattern over topographic lines (seen in the app's 2026 screenshot). */
  hero: null,
  /** Home "See It In Action" band and the Example Profiles hero. */
  personas: null,
  /** Assessment intro screen. */
  assessment: null,
  /** Results hero (a mandala). */
  results: null,
};
