import { ReputationEconomicsPage } from "@/components/brockfolio/pages/reputation-economics";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Reputation Economics");

// Route "/reputation-economics" of the Manus app (client/src/pages/ReputationEconomics.tsx).
export default async function BrockfolioReputationEconomicsRoute() {
  await requireBrockfolioAccess("/brockfolio/reputation-economics");
  return <ReputationEconomicsPage />;
}
