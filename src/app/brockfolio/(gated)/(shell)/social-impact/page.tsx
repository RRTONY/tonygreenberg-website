import { SocialImpactPage } from "@/components/brockfolio/pages/social-impact";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Social Impact");

// Route "/social-impact" of the Manus app (client/src/pages/SocialImpact.tsx).
export default async function BrockfolioSocialImpactRoute() {
  await requireBrockfolioAccess("/brockfolio/social-impact");
  return <SocialImpactPage />;
}
