import { RiskPage } from "@/components/brockfolio/pages/risk";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Risk Assessment");

// Route "/risk" of the Manus app (client/src/pages/Risk.tsx).
export default async function BrockfolioRiskRoute() {
  await requireBrockfolioAccess("/brockfolio/risk");
  return <RiskPage />;
}
