import { redirect } from "next/navigation";
import { Clock } from "lucide-react";
import { GateCard } from "@/components/brockfolio/gate-card";
import { getBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";
import { safeNext } from "@/lib/auth";
import { restartBrockfolioSession } from "../actions";
import { SubmitButton } from "@/components/brockfolio/submit-button";

export const metadata = brockfolioMetadata("Session expired");

// The session ran out (owner 20 minutes, partner 24 hours after signing in). In the app the
// password card simply came back; here "Sign in again" ends the site session and opens /login,
// which returns to the page the visitor was on.
export default async function BrockfolioExpiredPage({ searchParams }: PageProps<"/brockfolio/expired">) {
  const params = await searchParams;
  const next = safeNext(params?.next, "/brockfolio");
  const access = await getBrockfolioAccess();
  if (access.status === "signed-out") redirect(`/login?next=${encodeURIComponent(next)}`);
  if (access.status === "no-access") redirect("/brockfolio/no-access");
  if (access.status === "ok") redirect(next.startsWith("/brockfolio") ? next : "/brockfolio");
  const label = access.viewer.role === "owner" ? "Owner: 20 min" : "Partner: 24 hrs";
  return (
    <GateCard icon={Clock} title="Session expired">
      <p className="mb-6 text-sm leading-relaxed text-white/70">
        Your Brockfolio session has ended ({label}). Sign in again to continue.
      </p>
      <form action={restartBrockfolioSession}>
        <input type="hidden" name="next" value={next} />
        <SubmitButton>Sign in again</SubmitButton>
      </form>
      <p className="mt-4 text-center text-xs text-white/40">Confidential portfolio information. Authorized access only.</p>
    </GateCard>
  );
}
