import { BrockfolioShell } from "@/components/brockfolio/brockfolio-shell";
import { currentBrockfolioPath, requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { shellSummary } from "@/lib/content/brockfolio/shell";

// Every dashboard page (all but the Intro) sits inside the app's DashboardLayout: top bar,
// slide-out menu, footer. The menu's portfolio figures come from the server after the check.
export default async function BrockfolioShellLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireBrockfolioAccess(await currentBrockfolioPath());
  return (
    <BrockfolioShell summary={shellSummary} role={viewer.role}>
      {children}
    </BrockfolioShell>
  );
}
