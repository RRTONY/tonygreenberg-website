import { CompliancePage } from "@/components/brockfolio/pages/compliance";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Compliance");

// Route "/compliance" of the Manus app (client/src/pages/Compliance.tsx).
export default async function BrockfolioComplianceRoute() {
  await requireBrockfolioAccess("/brockfolio/compliance");
  return <CompliancePage />;
}
