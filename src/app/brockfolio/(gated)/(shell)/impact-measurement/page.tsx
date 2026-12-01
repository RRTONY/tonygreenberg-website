import { ImpactMeasurementPage } from "@/components/brockfolio/pages/impact-measurement";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Impact Measurement");

// Route "/impact-measurement" of the Manus app (client/src/pages/ImpactMeasurement.tsx).
export default async function BrockfolioImpactMeasurementRoute() {
  await requireBrockfolioAccess("/brockfolio/impact-measurement");
  return <ImpactMeasurementPage />;
}
