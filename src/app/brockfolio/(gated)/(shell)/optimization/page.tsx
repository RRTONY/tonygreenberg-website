import { OptimizationPage } from "@/components/brockfolio/pages/optimization";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Optimization");

// Route "/optimization" of the Manus app (client/src/pages/Optimization.tsx).
export default async function BrockfolioOptimizationRoute() {
  await requireBrockfolioAccess("/brockfolio/optimization");
  return <OptimizationPage />;
}
