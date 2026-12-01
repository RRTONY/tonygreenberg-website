import { PortfolioPage } from "@/components/brockfolio/pages/portfolio";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Portfolio Detail");

// Route "/portfolio" of the Manus app (client/src/pages/Portfolio.tsx).
export default async function BrockfolioPortfolioRoute() {
  await requireBrockfolioAccess("/brockfolio/portfolio");
  return <PortfolioPage />;
}
