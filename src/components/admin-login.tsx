"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, Loader2, Lock, ArrowLeft } from "lucide-react";
import { DaacLogo } from "@/components/daac-logo";

export function AdminLogin({
  demoMode,
  title = "Administrator Console",
  subtitle = "Sign in with authorized DAAC Data Consult credentials.",
  redirectTo,
  demoHintEmail = "admin@daacdataconsult.com.ng",
}: {
  demoMode: boolean;
  title?: string;
  subtitle?: string;
  redirectTo?: string;
  demoHintEmail?: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Sign-in failed.");
      } else {
        if (redirectTo) router.push(redirectTo);
        router.refresh();
      }
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-navy px-4 py-12 dark:bg-[#050a18]">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <DaacLogo invert variant="full" className="w-40" />
          <h1 className="mt-6 font-heading text-2xl font-extrabold text-white">
            {title}
          </h1>
          <p className="mt-1.5 text-xs text-slate-300">{subtitle}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/15 bg-white p-6 shadow-2xl space-y-4 dark:bg-surface-elevated dark:border-border"
        >
          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-red-300 bg-red-50 p-3 text-xs text-red-800 dark:bg-red-950/40 dark:border-red-900 dark:text-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="ad-email" className="text-xs font-semibold text-foreground">
              Email Address
            </label>
            <input
              id="ad-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="ad-pass" className="text-xs font-semibold text-foreground">
              Password
            </label>
            <input
              id="ad-pass"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-bold text-white hover:bg-navy-700 disabled:opacity-60 dark:bg-gold dark:text-navy"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
            <span>{loading ? "Signing in..." : "Sign In"}</span>
          </button>

          {demoMode && (
            <div className="rounded-lg border border-gold/40 bg-gold-100/60 p-3 text-[11px] text-navy dark:bg-gold/10 dark:text-gold">
              <strong>Local Demo Mode Active:</strong> Configure Supabase env vars for
              production auth. Default demo account:{" "}
              <code className="font-semibold">{demoHintEmail}</code> (password configured
              via <code className="font-semibold">.env.example</code>).
            </div>
          )}
        </form>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
