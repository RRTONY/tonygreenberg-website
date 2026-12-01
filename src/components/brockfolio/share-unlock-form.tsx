"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";
import { unlockBrockfolioShareLink } from "@/app/brockfolio/actions";
import { Button, Input } from "./ui";

// The password form of the app's ShareAccess page. The password is checked on the server
// (unlockBrockfolioShareLink); a correct one sets a one-hour pass for this link and the page reloads
// to show the shared dashboard. Single field, so no Formik (CONTRIBUTING rule 6).
export function ShareUnlockForm({ token }: { token: string }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError("Please enter a password");
      return;
    }
    setPending(true);
    try {
      const result = await unlockBrockfolioShareLink(token, password);
      if (result.ok) {
        setError(null);
        router.refresh();
      } else {
        setError(result.error);
        setPending(false);
      }
    } catch {
      setError("Access denied");
      setPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <label htmlFor="bf-share-password" className="sr-only">
          Password
        </label>
        <Input
          id="bf-share-password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          autoComplete="off"
          className="h-12 border-[#D9C0B9] pr-10 text-lg text-[#181D45]"
          autoFocus
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          className="absolute top-1/2 right-3 -translate-y-1/2 text-[#926F89] hover:text-[#181D45]"
        >
          {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
        </button>
      </div>

      {error && (
        <div role="alert" className="flex animate-in items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-rose-700 fade-in">
          <AlertTriangle className="size-4 shrink-0" aria-hidden="true" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      <Button
        type="submit"
        disabled={pending}
        className="h-12 w-full bg-linear-to-r from-[#5670A3] to-[#181D45] font-semibold text-white hover:from-[#4560A3] hover:to-[#101D35]"
      >
        {pending ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <CheckCircle2 className="size-5" aria-hidden="true" />}
        Access Dashboard
      </Button>
    </form>
  );
}
