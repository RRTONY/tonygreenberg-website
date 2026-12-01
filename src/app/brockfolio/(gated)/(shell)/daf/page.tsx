import { DafPage } from "@/components/brockfolio/pages/daf";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("DAF Management");

// Route "/daf" of the Manus app (client/src/pages/DAFManagement.tsx).
export default async function BrockfolioDafRoute() {
  await requireBrockfolioAccess("/brockfolio/daf");
  return <DafPage />;
}
