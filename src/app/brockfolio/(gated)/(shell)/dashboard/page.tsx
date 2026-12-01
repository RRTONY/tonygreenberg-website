import { DashboardPage } from "@/components/brockfolio/pages/dashboard";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Dashboard");

// Route "/dashboard" of the Manus app (client/src/pages/Home.tsx).
export default async function BrockfolioDashboardRoute() {
  await requireBrockfolioAccess("/brockfolio/dashboard");
  return <DashboardPage />;
}
