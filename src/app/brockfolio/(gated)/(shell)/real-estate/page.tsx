import { RealEstatePage } from "@/components/brockfolio/pages/real-estate";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";
import { requestTime } from "@/lib/content/brockfolio/pages/real-estate";

export const metadata = brockfolioMetadata("Real Estate");

// Route "/real-estate" of the Manus app (client/src/pages/RealEstate.tsx).
export default async function BrockfolioRealEstateRoute() {
  await requireBrockfolioAccess("/brockfolio/real-estate");
  return <RealEstatePage now={requestTime()} />;
}
