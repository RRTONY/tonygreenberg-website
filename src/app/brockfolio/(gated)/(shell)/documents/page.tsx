import { DocumentsPage } from "@/components/brockfolio/pages/documents";
import { requireBrockfolioAccess } from "@/lib/brockfolio/access";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Documents");

// Route "/documents" of the Manus app (client/src/pages/Documents.tsx).
export default async function BrockfolioDocumentsRoute() {
  await requireBrockfolioAccess("/brockfolio/documents");
  return <DocumentsPage />;
}
