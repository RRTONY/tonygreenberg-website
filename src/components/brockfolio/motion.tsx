"use client";

import type { ComponentProps } from "react";
import { Reveal as SectionReveal } from "@/components/liquidsun/motion";

// The Brockfolio app animated with framer-motion, which this site doesn't use (CONTRIBUTING rule 5).
// Same CSS recreation as LiquidSun / Aqueous (src/components/liquidsun/motion.tsx has the details):
// - `initial` + `animate` on mount: tw-animate classes on the element, e.g. initial={{ opacity: 0, y: 20 }}
//   animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}
//   = "animate-in fade-in slide-in-from-bottom-5 delay-300 duration-800 fill-mode-both".
// - `whileInView` + viewport={{ once: true }}: <Reveal enter="...">. Brockfolio used framer's default
//   viewport margin (0px), so that's the default here. A stagger (delay: i * 0.1) is `delay={i * 0.1}`.
// - Infinite loops (orbs, glow rings, bobbing): the bf- keyframes in brockfolio.css.
// Reveal is a client component that takes server-rendered children, so pages stay Server Components.

export { usePresenceSwap, usePrefersReducedMotion } from "@/components/liquidsun/motion";

export function Reveal({ margin = "0px", ...props }: ComponentProps<typeof SectionReveal>) {
  return <SectionReveal margin={margin} {...props} />;
}
