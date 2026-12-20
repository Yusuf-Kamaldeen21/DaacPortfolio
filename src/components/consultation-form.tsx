"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Paperclip,
  ShieldCheck,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface SubmittedBooking {
  referenceNumber: string;
  serviceName: string;
  preferredDate: string;
  preferredTime: string;
  consultationType: "virtual" | "physical";
  status: string;
}

const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
];

export function ConsultationForm({
  services,
  initialService,
}: {
  services: { id: string; title: string }[];
  initialService?: string;
}) {
  const [fullName, setFullName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceName, setServiceName] = useState(
    initialService || services[0]?.title || ""
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("10:00 AM");
  const [consultationType, setConsultationType] = useState<"virtual" | "physical">(
    "virtual"
  );
  const [projectDescription, setProjectDescription] = useState("");
  const [estimatedBudget, setEstimatedBudget] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);

  // Attachment upload state
  const [attachmentUrl, setAttachmentUrl] = useState<string | null>(null);
  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedBooking | null>(null);

  const minDate = new Date().toISOString().split("T")[0];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("category", "document");
      fd.append("scope", "public");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = (await res.json()) as {
        url?: string;
        fileName?: string;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Document upload failed.");
      } else {
        setAttachmentUrl(data.url || null);
        setAttachmentName(data.fileName || file.name);
      }
    } catch {
      setError("Failed to upload supporting document.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const matchedService = services.find((s) => s.title === serviceName);
    try {
      const res = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          organizationName,
          email,
          phone,
          serviceId: matchedService?.id || null,
          serviceName,
          preferredDate,
          preferredTime,
          consultationType,
          projectDescription,
          estimatedBudget,
          attachmentUrl,
          attachmentName,
          privacyConsent,
        }),
      });
      const data = (await res.json()) as {
        booking?: SubmittedBooking;
        error?: string;
      };
      if (!res.ok || !data.booking) {
        setError(data.error || "Please review the required fields and try again.");
      } else {
        setSubmitted(data.booking);
      }
    } catch {
      setError("Network error while submitting request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="card-elevated rounded-3xl p-8 sm:p-10 text-center space-y-5">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/15 text-navy dark:text-gold">
          <Clock className="h-7 w-7" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
            Pending Review — Not Yet Confirmed
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
            Consultation Request Received
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
            Thank you for reaching out to DAAC Data Consult. Your request has been
            securely recorded and awaits review and approval by our consultancy team.
          </p>
        </div>

        <div className="mx-auto max-w-md rounded-2xl border border-border bg-surface p-5 text-left text-sm space-y-2">
          <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
            <span className="text-muted-foreground">Reference Number</span>
            <span className="font-heading font-extrabold tabular-nums text-navy dark:text-gold">
              {submitted.referenceNumber}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">Service</span>
            <span className="font-medium text-right text-foreground">{submitted.serviceName}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">Requested Slot</span>
            <span className="font-medium tabular-nums text-foreground">
              {submitted.preferredDate} • {submitted.preferredTime}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">Format</span>
            <span className="font-medium capitalize text-foreground">
              {submitted.consultationType === "virtual"
                ? "Virtual Meeting"
                : "Physical Meeting (Kano)"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">Current Status</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-gold/20 px-2.5 py-0.5 text-xs font-semibold text-navy dark:text-gold">
              Pending Approval
            </span>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          An acknowledgement email is generated when email delivery is configured.
          Please quote your reference number in any follow-up communication.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setProjectDescription("");
              setAttachmentName(null);
              setAttachmentUrl(null);
            }}
            className="rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-surface"
          >
            Submit Another Request
          </button>
          <Link
            href="/"
            className="rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-700 dark:bg-gold dark:text-navy"
          >
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card-elevated rounded-3xl p-6 sm:p-8 space-y-6"
    >
      <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
        <div>
          <h2 className="font-heading text-xl font-bold text-foreground">
            Consultation Request Form
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Submitted slots remain pending until formally approved by DAAC Data Consult.
          </p>
        </div>
        <CalendarCheck className="h-6 w-6 shrink-0 text-navy dark:text-gold" />
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-3.5 text-xs text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="bk-name" className="text-xs font-semibold text-foreground">
            Full Name *
          </label>
          <input
            id="bk-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="bk-org" className="text-xs font-semibold text-foreground">
            Organization Name
          </label>
          <input
            id="bk-org"
            type="text"
            value={organizationName}
            onChange={(e) => setOrganizationName(e.target.value)}
            placeholder="Company, institution or Individual"
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="bk-email" className="text-xs font-semibold text-foreground">
            Email Address *
          </label>
          <input
            id="bk-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@organization.org"
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="bk-phone" className="text-xs font-semibold text-foreground">
            Phone Number *
          </label>
          <input
            id="bk-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 080XXXXXXXX"
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm tabular-nums"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-2">
          <label htmlFor="bk-service" className="text-xs font-semibold text-foreground">
            Required Consultancy Service *
          </label>
          <select
            id="bk-service"
            required
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
          >
            {services.map((srv) => (
              <option key={srv.id} value={srv.title}>
                {srv.title}
              </option>
            ))}
            <option value="General Advisory / Multiple Services">
              General Advisory / Multiple Services
            </option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="bk-date" className="text-xs font-semibold text-foreground">
            Preferred Consultation Date *
          </label>
          <input
            id="bk-date"
            type="date"
            required
            min={minDate}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="bk-time" className="text-xs font-semibold text-foreground">
            Preferred Time (WAT) *
          </label>
          <select
            id="bk-time"
            required
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Virtual / Physical selector */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-foreground">
          Consultation Format *
        </span>
        <div className="grid gap-3 sm:grid-cols-2">
          {(["virtual", "physical"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setConsultationType(type)}
              className={
                consultationType === type
                  ? "rounded-xl border-2 border-navy bg-navy/5 p-3.5 text-left dark:border-gold dark:bg-gold/10"
                  : "rounded-xl border border-border bg-background p-3.5 text-left hover:bg-surface"
              }
            >
              <p className="text-sm font-bold text-foreground capitalize">
                {type === "virtual" ? "Virtual Consultation" : "Physical Meeting"}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {type === "virtual"
                  ? "Video call (Zoom / Google Meet / Teams)"
                  : "In-person at our Kano State office"}
              </p>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="bk-desc" className="text-xs font-semibold text-foreground">
          Project Description &amp; Objectives *
        </label>
        <textarea
          id="bk-desc"
          rows={4}
          required
          minLength={15}
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder="Briefly outline your challenge, dataset or research context, and desired timeline..."
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="bk-budget" className="text-xs font-semibold text-foreground">
            Estimated Budget (Optional)
          </label>
          <select
            id="bk-budget"
            value={estimatedBudget}
            onChange={(e) => setEstimatedBudget(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
          >
            <option value="">Prefer to discuss</option>
            <option value="Under ₦500,000">Under ₦500,000</option>
            <option value="₦500,000 – ₦2,000,000">₦500,000 – ₦2,000,000</option>
            <option value="₦2,000,000 – ₦5,000,000">₦2,000,000 – ₦5,000,000</option>
            <option value="Above ₦5,000,000">Above ₦5,000,000</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="bk-file" className="text-xs font-semibold text-foreground">
            Supporting Document (Optional, max 5 MB)
          </label>
          <label
            htmlFor="bk-file"
            className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-dashed border-border bg-surface px-3.5 py-2.5 text-xs text-muted-foreground hover:border-navy/40"
          >
            <span className="inline-flex items-center gap-2 truncate">
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin text-navy dark:text-gold" />
              ) : (
                <Paperclip className="h-4 w-4" />
              )}
              <span className="truncate">
                {attachmentName || "Attach PDF, DOC, DOCX, XLSX or image"}
              </span>
            </span>
            {attachmentName && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
          </label>
          <input
            id="bk-file"
            type="file"
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.xlsx,.csv,.png,.jpg,.jpeg"
            className="sr-only"
          />
        </div>
      </div>

      <label className="flex items-start gap-2.5 rounded-xl border border-border bg-surface p-3.5 text-xs text-muted-foreground">
        <input
          type="checkbox"
          required
          checked={privacyConsent}
          onChange={(e) => setPrivacyConsent(e.target.checked)}
          className="mt-0.5 accent-navy"
        />
        <span>
          I consent to DAAC Data Consult storing and processing the details submitted
          in this form solely to evaluate and respond to my consultation request in
          accordance with the{" "}
          <Link href="/privacy" className="font-semibold text-foreground underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-navy dark:text-gold" />
          Protected submission with unique reference tracking
        </p>
        <button
          type="submit"
          disabled={submitting || uploading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-navy-700 disabled:opacity-60 dark:bg-gold dark:text-navy dark:hover:bg-gold-600"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{submitting ? "Submitting Request..." : "Submit Consultation Request"}</span>
        </button>
      </div>
    </form>
  );
}
