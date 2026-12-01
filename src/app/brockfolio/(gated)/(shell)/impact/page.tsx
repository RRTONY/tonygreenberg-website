import { ImpactPage } from "@/components/brockfolio/pages/impact";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Impact Dashboard");

// Route "/impact" of the Manus app (client/src/pages/Impact.tsx).
export default async function BrockfolioImpactRoute() {
  await requireBrockfolioAccess("/brockfolio/impact");
  return <ImpactPage />;
}
