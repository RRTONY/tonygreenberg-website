"use client";

import { useState, useTransition, type FormEvent } from "react";
import { Check, Copy, Link2, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  createBrockfolioShareLink,
  listBrockfolioShareLinks,
  revokeBrockfolioShareLink,
  type ShareLinkSummary,
} from "@/app/brockfolio/actions";
import { cn } from "@/lib/utils";
import { Button, Input, Label } from "../ui";

// Owner-only "Share links" card on Settings: create a password-protected, view- and time-limited link
// to the Public View, see existing links and revoke them. Every action re-checks on the server that
// the caller is the owner (actions.ts); the list arrives as a prop from the server page.

export function shareLinkStatus(link: ShareLinkSummary, now: number): { label: string; tone: string } {
  if (!link.isActive) return { label: "Revoked", tone: "bg-white/10 text-white/50" };
  if (Date.parse(link.expiresAt) <= now) return { label: "Expired", tone: "bg-amber-500/15 text-amber-300" };
  if (link.currentViews >= link.maxViews) return { label: "Used up", tone: "bg-amber-500/15 text-amber-300" };
  return { label: "Active", tone: "bg-emerald-500/15 text-emerald-300" };
}

function fullUrl(path: string): string {
  return typeof window === "undefined" ? path : `${window.location.origin}${path}`;
}

export function ShareLinksCard({ initialLinks }: { initialLinks: ShareLinkSummary[] }) {
  const [links, setLinks] = useState(initialLinks);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [now] = useState(() => Date.now());
  const [pending, startTransition] = useTransition();

  const refresh = async () => setLinks(await listBrockfolioShareLinks());

  const onCreate = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const input = {
      password: String(data.get("password") ?? ""),
      maxViews: Number(data.get("maxViews")),
      expiresInDays: Number(data.get("expiresInDays")),
      label: String(data.get("label") ?? ""),
    };
    setError(null);
    // The server action validates (share-rules.ts) and answers with a plain-language error.
    startTransition(async () => {
      const res = await createBrockfolioShareLink(input);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setCreated(fullUrl(res.path));
      setCopied(false);
      form.reset();
      await refresh();
    });
  };

  const onRevoke = (id: number) =>
    startTransition(async () => {
      const res = await revokeBrockfolioShareLink(id);
      if (res.ok) await refresh();
      else toast.error("Couldn't revoke that link.");
    });

  const onCopy = async () => {
    if (!created) return;
    try {
      await navigator.clipboard.writeText(created);
      setCopied(true);
    } catch {
      toast.error("Couldn't copy. Select the link and copy it.");
    }
  };

  return (
    <div className="p-6">
      <div className="mb-2 flex items-center gap-3">
        <Link2 aria-hidden="true" className="size-5 text-primary" />
        <h2 className="font-serif text-lg font-semibold text-foreground">Share Links</h2>
      </div>
      <p className="mb-6 text-sm text-muted-foreground">
        Give someone without an account a password-protected look at the Public View. Each link stops working after its
        view limit or expiry, and you can revoke it any time. Send the password separately.
      </p>

      <form onSubmit={onCreate} className="grid grid-cols-1 gap-4 sm:grid-cols-2" noValidate>
        <div className="space-y-2">
          <Label htmlFor="share-label">Label (optional)</Label>
          <Input id="share-label" name="label" maxLength={255} placeholder="Who it's for" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="share-password">Password</Label>
          <Input id="share-password" name="password" type="password" minLength={4} required autoComplete="new-password" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="share-views">Max views</Label>
          <Input id="share-views" name="maxViews" type="number" min={1} max={100} defaultValue={6} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="share-days">Expires in (days)</Label>
          <Input id="share-days" name="expiresInDays" type="number" min={1} max={365} defaultValue={7} required />
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <Button type="submit" disabled={pending}>
            {pending && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
            Create link
          </Button>
          {error && (
            <p role="alert" className="text-sm text-rose-400">
              {error}
            </p>
          )}
        </div>
      </form>

      {created && (
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3">
          <code className="min-w-0 flex-1 text-xs break-all text-emerald-200">{created}</code>
          <Button type="button" size="sm" variant="outline" onClick={onCopy}>
            {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
      )}

      <div className="mt-6">
        {links.length === 0 ? (
          <p className="text-sm text-muted-foreground">No share links yet.</p>
        ) : (
          <ul className="divide-y divide-white/10">
            {links.map((link) => {
              const status = shareLinkStatus(link, now);
              return (
                <li key={link.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">{link.label || "Untitled link"}</p>
                    <p className="text-xs text-muted-foreground">
                      {link.currentViews}/{link.maxViews} views · expires {new Date(link.expiresAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn("rounded px-2 py-0.5 text-xs font-medium", status.tone)}>{status.label}</span>
                    {link.isActive && (
                      <Button type="button" size="sm" variant="ghost" disabled={pending} onClick={() => onRevoke(link.id)} aria-label={`Revoke ${link.label || "link"}`}>
                        <Trash2 aria-hidden="true" className="size-4" />
                        Revoke
                      </Button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
