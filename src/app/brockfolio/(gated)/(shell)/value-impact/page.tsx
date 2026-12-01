import { ValueImpactPage } from "@/components/brockfolio/pages/value-impact";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Value Impact");

// Route "/value-impact" of the Manus app (client/src/pages/ValueImpact.tsx).
export default async function BrockfolioValueImpactRoute() {
  await requireBrockfolioAccess("/brockfolio/value-impact");
  return <ValueImpactPage />;
}
