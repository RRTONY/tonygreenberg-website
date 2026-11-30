import { DeadlinesPage } from "@/components/brockfolio/pages/deadlines";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Deadlines");

// Route "/deadlines" of the Manus app (client/src/pages/Deadlines.tsx).
export default async function BrockfolioDeadlinesRoute() {
  await requireBrockfolioAccess("/brockfolio/deadlines");
  return <DeadlinesPage />;
}
