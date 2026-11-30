import { AlertTriangle, Clock, Eye, Lock, Shield, X } from "lucide-react";
import type { ReactNode } from "react";
import { connection } from "next/server";
import { NotPorted } from "@/components/brockfolio/not-ported";
import { ShareUnlockForm } from "@/components/brockfolio/share-unlock-form";
import { resolveShareView } from "@/lib/brockfolio/share";
import { brockfolioMetadata } from "@/lib/brockfolio/seo";

export const metadata = brockfolioMetadata("Shared access");

// The Manus app's ShareAccess page (/share/:token): a time-limited, view-limited, password-protected
// link to the Public View, for someone without an account. Everything is decided on the server
// (src/lib/brockfolio/share.ts): an unknown, revoked, expired or used-up token gets its message
// screen; a live one gets the password card; only a correct password (which sets a one-hour pass
// cookie for this link) gets the dashboard, rendered here on the server. In the app the dashboard
// came in an <iframe src="/public">, which itself sat behind the shared-password gate, so a share
// link never actually showed it; this is the working version.

function Screen({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-[#F0E1DC] to-[#D9C0B9] p-4">
      <div className="w-full max-w-md animate-in rounded-2xl bg-white p-8 shadow-xl duration-300 fade-in zoom-in-90">{children}</div>
    </div>
  );
}

function formatDate(iso?: string) {
  return iso ? new Date(iso).toLocaleDateString("en-US", { timeZone: "America/New_York" }) : "soon";
}

export default async function BrockfolioShareRoute({ params }: PageProps<"/brockfolio/share/[token]">) {
  await connection(); // always per request, even for a token that fails the format check
  const { token } = await params;
  const view = await resolveShareView(token);

  if (view.state === "open") {
    return (
      <div className="min-h-screen bg-[#F0E1DC]">
        <div className="bg-linear-to-r from-[#181D45] to-[#5670A3] px-4 py-3 text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="size-5 text-[#D9C0B9]" aria-hidden="true" />
              <span className="text-sm">Secure Access • {view.viewsRemaining} views remaining</span>
            </div>
            <div className="text-xs text-[#D9C0B9]">© 2025 SIE Portfolio Intelligence™</div>
          </div>
        </div>
        {/* WIP: the Public View (PublicDashboard) isn't ported yet. */}
        <div className="brockfolio-root p-4">
          <NotPorted title="Public Dashboard" />
        </div>
      </div>
    );
  }

  if (view.state === "locked") {
    return (
      <Screen>
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-linear-to-br from-[#5670A3] to-[#181D45]">
            <Lock className="size-8 text-white" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#181D45]">Protected Content</h1>
          <p className="mt-2 text-[#926F89]">Enter the password to access this dashboard</p>
        </div>
        <div className="mb-6 rounded-lg bg-[#F0E1DC]/50 p-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-[#926F89]">
              <Eye className="size-4" aria-hidden="true" />
              <span>{view.viewsRemaining} views remaining</span>
            </div>
            <div className="flex items-center gap-2 text-[#926F89]">
              <Clock className="size-4" aria-hidden="true" />
              <span>Expires {formatDate(view.expiresAt)}</span>
            </div>
          </div>
        </div>
        <ShareUnlockForm token={token} />
        <div className="mt-8 border-t border-[#D9C0B9]/30 pt-6 text-center">
          <p className="text-xs text-[#926F89]">
            This is a secure, limited-access link.
            <br />
            Access is logged for security purposes.
          </p>
        </div>
      </Screen>
    );
  }

  if (view.state === "expired" || view.state === "exhausted") {
    return (
      <Screen>
        <div className="text-center">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-amber-100">
            <AlertTriangle className="size-8 text-amber-600" aria-hidden="true" />
          </div>
          <h1 className="mb-2 font-serif text-2xl font-bold text-[#181D45]">
            {view.state === "expired" ? "Link Expired" : "Access Limit Reached"}
          </h1>
          <p className="text-[#926F89]">
            {view.state === "expired"
              ? "This share link has expired and is no longer valid."
              : `This link has been accessed ${view.maxViews ?? 0} times and is no longer available.`}
          </p>
          {view.state === "expired" && view.expiresAt && (
            <p className="mt-4 text-sm text-[#926F89]/70">Expired: {formatDate(view.expiresAt)}</p>
          )}
        </div>
      </Screen>
    );
  }

  return (
    <Screen>
      <div className="text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-rose-100">
          <X className="size-8 text-rose-600" aria-hidden="true" />
        </div>
        <h1 className="mb-2 font-serif text-2xl font-bold text-[#181D45]">Link Not Found</h1>
        <p className="text-[#926F89]">This share link doesn&apos;t exist or has been revoked.</p>
      </div>
    </Screen>
  );
}
