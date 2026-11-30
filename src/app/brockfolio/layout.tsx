import "./brockfolio.css";
import { BrockfolioRoot } from "@/components/brockfolio/brockfolio-root";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

// Brockfolio, the private family-office portfolio dashboard, ported from its Manus app
// (portfoliofamilyoffice.manus.space, exported 2026-12) as a self-contained sub-site like /aqueous:
// SiteChrome hides the main header and footer under /brockfolio. This outer layout holds no data
// and does no check; it only sets the section's styles and the noindex metadata. The gate is the
// (gated) layout plus a check in every page and server action (src/lib/brockfolio/access.ts).
// Notes: docs/ai/project_brockfolio_port.md.
export const metadata = brockfolioMetadata();

export default function BrockfolioLayout({ children }: LayoutProps<"/brockfolio">) {
  return <BrockfolioRoot>{children}</BrockfolioRoot>;
}
