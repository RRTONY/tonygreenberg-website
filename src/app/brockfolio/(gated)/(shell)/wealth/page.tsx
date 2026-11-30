import { WealthPage } from "@/components/brockfolio/pages/wealth";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Wealth Overview");

// Route "/wealth" of the Manus app (client/src/pages/Wealth.tsx).
export default async function BrockfolioWealthRoute() {
  await requireBrockfolioAccess("/brockfolio/wealth");
  return <WealthPage />;
}
