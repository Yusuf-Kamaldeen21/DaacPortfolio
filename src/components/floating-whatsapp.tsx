"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { formatPhoneToWhatsApp } from "@/lib/utils";

export function FloatingWhatsApp({
  phone,
  confirmed,
}: {
  phone: string;
  confirmed: boolean;
}) {
  const [showPendingNote, setShowPendingNote] = useState(false);

  const waNumber = formatPhoneToWhatsApp(phone);
  const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    "Hello DAAC Data Consult, I would like to enquire about your consultancy services."
  )}`;

  if (confirmed) {
    return (
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with DAAC Data Consult on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[#16A34A] px-4 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#15803D] sm:bottom-6 sm:right-6"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </a>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      {showPendingNote && (
        <div className="w-72 rounded-xl border border-border bg-surface-elevated p-3.5 text-xs text-foreground shadow-xl">
          <div className="flex items-start justify-between gap-2">
            <p className="font-semibold text-navy dark:text-gold">
              WhatsApp Confirmation Pending
            </p>
            <button
              type="button"
              onClick={() => setShowPendingNote(false)}
              aria-label="Dismiss notice"
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-1.5 leading-relaxed text-muted-foreground">
            Direct WhatsApp links are enabled once management confirms the official
            business WhatsApp number in Admin Settings. You can still call{" "}
            <a href={`tel:${phone}`} className="font-semibold text-navy dark:text-gold underline">
              {phone}
            </a>{" "}
            or submit an online enquiry.
          </p>
        </div>
      )}
      <button
        type="button"
        onClick={() => setShowPendingNote((s) => !s)}
        aria-label="WhatsApp enquiry information"
        className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-navy px-4 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] dark:bg-gold dark:text-navy"
      >
        <MessageCircle className="h-4 w-4 text-gold dark:text-navy" />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
