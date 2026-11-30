import Link from "next/link";
import { Construction } from "lucide-react";
import { bf } from "./nav";

// Shown (after the gate) on Brockfolio pages that haven't been ported from the Manus app yet.
// Holds no portfolio data. Remove a page from NOT_PORTED_PAGES once its real port lands.
export function NotPorted({ title }: { title: string }) {
  return (
    <div className="glass-card mx-auto mt-10 max-w-xl p-8 text-center">
      <Construction aria-hidden="true" className="mx-auto mb-4 size-10 text-neon-cyan" />
      <h1 className="mb-2 font-display text-2xl font-bold text-white">{title}</h1>
      <p className="mb-6 text-sm text-white/60">This page hasn&apos;t been moved over to the new site yet.</p>
      <Link href={bf("/")} className="text-sm text-neon-cyan underline underline-offset-4">
        Back to the intro
      </Link>
    </div>
  );
}
