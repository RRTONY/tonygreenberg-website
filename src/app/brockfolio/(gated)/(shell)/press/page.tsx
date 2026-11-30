import { PressPage } from "@/components/brockfolio/pages/press";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Press & Media");

// Route "/press" of the Manus app (client/src/pages/Press.tsx).
export default async function BrockfolioPressRoute() {
  await requireBrockfolioAccess("/brockfolio/press");
  return <PressPage />;
}
