import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CLIENTS = [
  "Microsoft",
  "Disney",
  "Goldman Sachs",
  "Nike",
  "Intel",
  "Sony",
  "JPMorgan Chase",
  "PayPal",
];

export function ClientProofBand({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";

  return (
    <section
      aria-label="Selected former RampRate clients"
      className={
        dark
          ? "border-y border-white/10 bg-[#0A0A10] px-5 py-8 text-[#F5F0E0] sm:px-8"
          : "border-y border-border bg-secondary/40 px-5 py-8 text-foreground sm:px-8"
      }
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className={
                dark
                  ? "font-mono text-[0.68rem] tracking-[0.2em] text-brand-gold-light uppercase"
                  : "font-mono text-[0.68rem] tracking-[0.2em] text-brand-gold uppercase"
              }
            >
              Enterprise proof
            </p>
            <h2 className="mt-2 font-heading text-xl font-semibold sm:text-2xl">
              Trusted across 25 years of consequential technology decisions.
            </h2>
          </div>
          <Link
            href="/clients"
            className={
              dark
                ? "inline-flex min-h-11 items-center gap-1.5 text-sm text-brand-gold-light underline underline-offset-4"
                : "inline-flex min-h-11 items-center gap-1.5 text-sm text-brand-gold underline underline-offset-4"
            }
          >
            See the client record
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-current/10 sm:grid-cols-4 lg:grid-cols-8">
          {CLIENTS.map((client) => (
            <div
              key={client}
              className={
                dark
                  ? "flex min-h-16 items-center justify-center bg-white/5 px-3 py-3 text-center font-heading text-sm font-semibold text-white/90"
                  : "flex min-h-16 items-center justify-center bg-background px-3 py-3 text-center font-heading text-sm font-semibold text-foreground/85"
              }
            >
              {client}
            </div>
          ))}
        </div>

        <p className={dark ? "mt-4 text-xs text-white/45" : "mt-4 text-xs text-muted-foreground"}>
          Selected former RampRate clients. Past work does not imply endorsement of every current service.
        </p>
      </div>
    </section>
  );
}
