import { Inter, JetBrains_Mono, Playfair_Display, Space_Grotesk } from "next/font/google";

// Brockfolio (/brockfolio) faces, the four the Manus app loaded from Google Fonts in its index.html:
// Inter (body), Space Grotesk (display, h1-h3), Playfair Display (serif) and JetBrains Mono (numbers).
// next/font instead of the <link>. Only the /brockfolio layout imports this file.

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-bf-inter", display: "swap" });

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bf-display",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bf-serif",
  display: "swap",
});

const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-bf-mono", display: "swap" });

export const brockfolioFontVariables = `${inter.variable} ${spaceGrotesk.variable} ${playfair.variable} ${jetbrains.variable}`;
