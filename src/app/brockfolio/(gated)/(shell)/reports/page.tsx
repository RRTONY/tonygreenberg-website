import { ReportsPage } from "@/components/brockfolio/pages/reports";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Reports");

// Route "/reports" of the Manus app (client/src/pages/Reports.tsx).
export default async function BrockfolioReportsRoute() {
  await requireBrockfolioAccess("/brockfolio/reports");
  return <ReportsPage />;
}
