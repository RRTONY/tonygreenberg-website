import { BenchmarksPage } from "@/components/brockfolio/pages/benchmarks";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Benchmarks");

// Route "/benchmarks" of the Manus app (client/src/pages/Benchmarks.tsx).
export default async function BrockfolioBenchmarksRoute() {
  await requireBrockfolioAccess("/brockfolio/benchmarks");
  return <BenchmarksPage />;
}
