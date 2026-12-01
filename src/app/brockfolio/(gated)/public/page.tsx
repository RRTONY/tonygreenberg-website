import { PublicView } from "@/components/brockfolio/pages/public";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Public Dashboard");

// Route "/public" of the Manus app (client/src/pages/PublicDashboard.tsx). Like the app, it has no
// dashboard menu around it, so it sits outside the (shell) group; still signed-in only.
export default async function BrockfolioPublicRoute() {
  await requireBrockfolioAccess("/brockfolio/public");
  return <PublicView />;
}
