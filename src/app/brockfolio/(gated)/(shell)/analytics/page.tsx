import { AnalyticsPage } from "@/components/brockfolio/pages/analytics";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Portfolio Analytics");

// Route "/analytics" of the Manus app (client/src/pages/Analytics.tsx).
export default async function BrockfolioAnalyticsRoute() {
  await requireBrockfolioAccess("/brockfolio/analytics");
  return <AnalyticsPage />;
}
