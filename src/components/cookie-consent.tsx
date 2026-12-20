"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

const STORAGE_KEY = "daac_cookie_consent_v1";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(false);
    }
  }, []);

  const choose = (choice: "essential" | "all") => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ choice, savedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage failures
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-20 z-40 max-w-md rounded-xl border border-border bg-surface-elevated p-4 shadow-xl sm:bottom-6 sm:left-6 sm:right-auto"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-navy dark:text-gold" />
        <div className="space-y-2">
          <p className="text-xs font-semibold text-foreground">
            Privacy &amp; Cookie Preferences
          </p>
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            We use essential cookies for theme and session preferences. Optional
            analytics remain disabled unless you consent. See our{" "}
            <Link href="/privacy" className="underline hover:text-foreground">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => choose("essential")}
              className="rounded-md border border-border px-3 py-1.5 text-[11px] font-medium text-foreground hover:bg-surface"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={() => choose("all")}
              className="rounded-md bg-navy px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-navy-700 dark:bg-gold dark:text-navy"
            >
              Accept Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
