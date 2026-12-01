import { ReputationPage } from "@/components/brockfolio/pages/reputation";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Reputation");

// Route "/reputation" of the Manus app (client/src/pages/Reputation.tsx).
export default async function BrockfolioReputationRoute() {
  await requireBrockfolioAccess("/brockfolio/reputation");
  return <ReputationPage />;
}
