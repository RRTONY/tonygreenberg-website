import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Protecting Your Business | Under Review",
  description: "This article is temporarily unavailable.",
  robots: { index: false, follow: false },
};

export default function ProtectingYourBusinessPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="font-heading text-3xl text-foreground">Article under review</h1>
      <p className="mt-4 text-lg leading-relaxed text-foreground/80">
        This article is temporarily unavailable while its contents are reviewed.
      </p>
      <Link href="/" className="mt-6 inline-block underline">Return to the homepage</Link>
    </main>
  );
}
