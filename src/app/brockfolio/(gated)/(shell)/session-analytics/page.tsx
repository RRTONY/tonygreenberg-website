import { connection } from "next/server";
import { listBrockfolioBlockedIps } from "@/app/brockfolio/actions";
import { SessionAnalyticsOwnerOnly, SessionAnalyticsPage } from "@/components/brockfolio/pages/session-analytics";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import {
  getBrockfolioOverview,
  listBrockfolioSessions,
  pageIndex,
  requestTime,
  SESSIONS_PER_PAGE,
} from "@/lib/brockfolio/session-analytics";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Session Analytics");

// Route "/session-analytics" of the Manus app (client/src/pages/SessionAnalytics.tsx). Owner only:
// a partner gets the app's "Owner Access Required" card and nothing is read.
export default async function BrockfolioSessionAnalyticsRoute({ searchParams }: PageProps<"/brockfolio/session-analytics">) {
  const viewer = await requireBrockfolioAccess("/brockfolio/session-analytics");
  if (viewer.role !== "owner") return <SessionAnalyticsOwnerOnly />;
  await connection();
  const page = pageIndex((await searchParams).page);
  const [overview, sessions, blocked] = await Promise.all([
    getBrockfolioOverview(),
    listBrockfolioSessions(page),
    listBrockfolioBlockedIps(),
  ]);
  return (
    <SessionAnalyticsPage
      overview={overview}
      sessions={sessions}
      page={page}
      perPage={SESSIONS_PER_PAGE}
      blocked={blocked}
      now={requestTime()}
    />
  );
}
