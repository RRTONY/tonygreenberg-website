import { listBrockfolioShareLinks } from "@/app/brockfolio/actions";
import { SettingsPage } from "@/components/brockfolio/pages/settings";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Settings");

// Route "/settings" of the Manus app (client/src/pages/Settings.tsx). The owner also sees the share
// links card; partners never get the list (it is only read for the owner).
export default async function BrockfolioSettingsRoute() {
  const viewer = await requireBrockfolioAccess("/brockfolio/settings");
  const shareLinks = viewer.role === "owner" ? await listBrockfolioShareLinks() : [];
  return <SettingsPage role={viewer.role} shareLinks={shareLinks} />;
}
