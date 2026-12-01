import localFont from "next/font/local";

// Brockfolio (/brockfolio) faces, the four the Manus app loaded from Google Fonts in its index.html:
// Inter (body), Space Grotesk (display, h1-h3), Playfair Display (serif) and JetBrains Mono (numbers).
// Self-hosted with next/font/local (docs/ai/feedback_self_hosted_fonts.md): Turbopack's Google-font
// loader fails builds at random. The files are Google's own latin woff2 files for the weights the app
// asked for; all four are variable fonts, so each is one file covering that weight range (licences in
// each folder). Same CSS variables as before. Only the /brockfolio layout imports this file.

const inter = localFont({
  src: [{ path: "./files/inter/inter-latin-normal.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-bf-inter",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: [{ path: "./files/space-grotesk/space-grotesk-latin-normal.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-bf-display",
  display: "swap",
});

const playfair = localFont({
  src: [{ path: "./files/playfair-display/playfair-display-latin-normal-400-900.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-bf-serif",
  display: "swap",
});

const jetbrains = localFont({
  src: [{ path: "./files/jetbrains-mono/jetbrains-mono-latin-normal.woff2", weight: "400 600", style: "normal" }],
  variable: "--font-bf-mono",
  display: "swap",
});

export const brockfolioFontVariables = `${inter.variable} ${spaceGrotesk.variable} ${playfair.variable} ${jetbrains.variable}`;
