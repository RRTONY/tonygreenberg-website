import { MethodologyPage } from "@/components/brockfolio/pages/methodology";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Methodology");

// Route "/methodology" of the Manus app (client/src/pages/Methodology.tsx).
export default async function BrockfolioMethodologyRoute() {
  await requireBrockfolioAccess("/brockfolio/methodology");
  return <MethodologyPage />;
}
