import { IntroPage } from "@/components/brockfolio/pages/intro";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata();

// Route "/" of the Manus app: the Intro.
export default async function BrockfolioIntroRoute() {
  await requireBrockfolioAccess("/brockfolio");
  return <IntroPage />;
}
