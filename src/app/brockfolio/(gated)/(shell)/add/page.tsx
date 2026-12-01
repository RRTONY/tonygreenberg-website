import { AddDataOwnerOnly, AddDataPage } from "@/components/brockfolio/pages/add";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";
import { addPlaceholders } from "@/lib/content/brockfolio/pages/add";

export const metadata = brockfolioMetadata("Data Entry");

// Route "/add" of the Manus app (client/src/pages/DataEntry.tsx). Owner only (partners get a card).
export default async function BrockfolioAddRoute() {
  const viewer = await requireBrockfolioAccess("/brockfolio/add");
  if (viewer.role !== "owner") return <AddDataOwnerOnly />;
  return <AddDataPage placeholders={addPlaceholders} />;
}
