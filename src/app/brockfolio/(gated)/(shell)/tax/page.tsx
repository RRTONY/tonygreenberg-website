import { TaxPage } from "@/components/brockfolio/pages/tax";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Tax Management");

// Route "/tax" of the Manus app (client/src/pages/TaxManagement.tsx).
export default async function BrockfolioTaxRoute() {
  await requireBrockfolioAccess("/brockfolio/tax");
  return <TaxPage />;
}
