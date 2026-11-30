import Link from "next/link";
import { redirect } from "next/navigation";
import { Ban } from "lucide-react";
import { GateCard } from "@/components/brockfolio/gate-card";
import { getBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("No access");

// Signed in, but the account isn't on the Brockfolio allow-list (BROCKFOLIO_OWNER_EMAILS /
// BROCKFOLIO_PARTNER_EMAILS). Plain message, no portfolio data. The wording follows the app's
// "Access Restricted" screen.
export default async function BrockfolioNoAccessPage() {
  const access = await getBrockfolioAccess();
  if (access.status === "signed-out") redirect("/login?next=%2Fbrockfolio");
  if (access.status === "ok") redirect("/brockfolio");
  return (
    <GateCard icon={Ban} tone="danger" title="Access Restricted">
      <p className="mb-6 leading-relaxed text-red-200/80">
        This account doesn&apos;t have access to this dashboard. Confidential portfolio information. Authorized access only.
      </p>
      <p className="text-sm text-white/40">
        If you believe this is an error, please contact the platform administrator.{" "}
        <Link href="/" className="underline underline-offset-4 hover:text-white/70">
          Back to tonygreenberg.com
        </Link>
      </p>
    </GateCard>
  );
}
