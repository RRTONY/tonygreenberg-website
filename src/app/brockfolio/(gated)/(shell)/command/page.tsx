import { CommandCenterPage } from "@/components/brockfolio/pages/command-center";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Command Center");

// Route "/command" of the Manus app (client/src/pages/CommandCenter.tsx).
export default async function BrockfolioCommandRoute() {
  await requireBrockfolioAccess("/brockfolio/command");
  return <CommandCenterPage />;
}
