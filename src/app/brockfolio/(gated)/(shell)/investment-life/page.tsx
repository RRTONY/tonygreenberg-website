import { InvestmentLifePage } from "@/components/brockfolio/pages/investment-life";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Investment Lifecycle");

// Route "/investment-life" of the Manus app (client/src/pages/InvestmentLife.tsx).
export default async function BrockfolioInvestmentLifeRoute() {
  await requireBrockfolioAccess("/brockfolio/investment-life");
  return <InvestmentLifePage />;
}
