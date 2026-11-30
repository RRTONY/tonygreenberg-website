import { notFound } from "next/navigation";
import { NotPorted } from "@/components/brockfolio/not-ported";
import { PAGE_TITLES } from "@/components/brockfolio/nav";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

// Temporary: every Manus app route not ported yet (WIP, 2026-12-01). The gate runs first; then a
// known route shows the "not ported yet" card and anything else is a 404. A real page folder
// (e.g. (shell)/dashboard/page.tsx) takes priority over this one as pages get ported.
export async function generateMetadata({ params }: PageProps<"/brockfolio/[page]">) {
  const { page } = await params;
  return brockfolioMetadata(PAGE_TITLES[`/${page}`]);
}

export default async function BrockfolioNotPortedRoute({ params }: PageProps<"/brockfolio/[page]">) {
  const { page } = await params;
  await requireBrockfolioAccess(`/brockfolio/${page}`);
  const title = PAGE_TITLES[`/${page}`];
  if (!title || page === "") notFound();
  return <NotPorted title={title} />;
}
