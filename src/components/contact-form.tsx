"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          organization,
          email,
          phone,
          subject,
          message,
          privacyConsent,
        }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setError(data.error || "Unable to send your message. Please check all fields.");
      } else {
        setSuccess(
          data.message || "Thank you for your enquiry. Our team will respond shortly."
        );
        setFullName("");
        setOrganization("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
        setPrivacyConsent(false);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card-elevated rounded-3xl p-6 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="font-heading text-xl font-bold text-foreground">
          Send an Enquiry
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Have a question about our services, training or partnerships? Write to us below.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="ct-name" className="text-xs font-semibold text-foreground">
            Full Name *
          </label>
          <input
            id="ct-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="ct-org" className="text-xs font-semibold text-foreground">
            Organization
          </label>
          <input
            id="ct-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="ct-email" className="text-xs font-semibold text-foreground">
            Email Address *
          </label>
          <input
            id="ct-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="ct-phone" className="text-xs font-semibold text-foreground">
            Phone Number
          </label>
          <input
            id="ct-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm tabular-nums"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="ct-subject" className="text-xs font-semibold text-foreground">
          Subject *
        </label>
        <input
          id="ct-subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="How can we assist you?"
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="ct-message" className="text-xs font-semibold text-foreground">
          Message *
        </label>
        <textarea
          id="ct-message"
          rows={5}
          required
          minLength={10}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your enquiry..."
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-muted-foreground">
        <input
          type="checkbox"
          required
          checked={privacyConsent}
          onChange={(e) => setPrivacyConsent(e.target.checked)}
          className="mt-0.5 accent-navy"
        />
        <span>
          I consent to the processing of my enquiry information in accordance with the{" "}
          <Link href="/privacy" className="font-semibold text-foreground underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white hover:bg-navy-700 disabled:opacity-60 dark:bg-gold dark:text-navy"
      >
        {submitting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        <span>{submitting ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
