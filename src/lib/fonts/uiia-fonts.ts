import { IBM_Plex_Sans, Space_Grotesk, Space_Mono } from "next/font/google";

// Unified Intimacy Intelligence Assessment (/intimacy-assessment) faces, the three the UIIA Manus app loaded
// from Google Fonts in its index.html: Space Grotesk (headings, `font-display`), IBM Plex Sans (body) and
// Space Mono (labels and scores, `font-mono`). next/font instead of the <link>. Only the
// /intimacy-assessment layout imports this file.

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-uiia-grotesk",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-uiia-plex",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-uiia-mono",
  display: "swap",
});

export const uiiaFontVariables = `${spaceGrotesk.variable} ${plexSans.variable} ${spaceMono.variable}`;
