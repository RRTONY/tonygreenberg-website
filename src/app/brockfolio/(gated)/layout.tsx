import { DesignModeToggle } from "@/components/brockfolio/brockfolio-root";
import { SessionBadge } from "@/components/brockfolio/session-badge";
import { currentBrockfolioPath, requireBrockfolioAccess } from "@/lib/brockfolio/access";

// The signed-in area: every /brockfolio page except /no-access, /expired and /share/<token>.
// Checks the viewer before anything renders (each page checks again, because Next.js renders a page
// in parallel with its layouts, so a layout check alone wouldn't stop a page's data). Pages are
// per-request (the check reads the session cookie), so nothing here is prebuilt or cached.
export default async function BrockfolioGatedLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireBrockfolioAccess(await currentBrockfolioPath());
  return (
    <>
      <SessionBadge role={viewer.role} expiresAt={viewer.expiresAt} />
      {children}
      <DesignModeToggle />
    </>
  );
}
