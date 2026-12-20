import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { getStore } from "@/lib/data/store";

export const metadata: Metadata = {
  title: "Privacy Policy & Data Confidentiality",
  description:
    "How DAAC Data Consult collects, secures and processes personal and organizational data in alignment with Nigerian data protection standards.",
};

export default function PrivacyPage() {
  const { settings } = getStore();

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-navy py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold">
            <ShieldCheck className="h-4 w-4" />
            <span>Data Protection</span>
          </div>
          <h1 className="mt-3 font-heading text-3xl font-extrabold sm:text-4xl">
            Privacy Policy &amp; Confidentiality Statement
          </h1>
          <p className="mt-2 text-xs text-slate-300">
            Last updated: Draft template — requires legal &amp; management review before publication
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 text-sm leading-relaxed text-muted-foreground sm:px-6 lg:px-8">
        <section className="space-y-2.5">
          <h2 className="font-heading text-xl font-bold text-foreground">
            1. Overview &amp; NDPA Alignment
          </h2>
          <p>{settings.privacyPolicySummary}</p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-xl font-bold text-foreground">
            2. Information We Collect
          </h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Contact and organizational details submitted via consultation or enquiry forms.</li>
            <li>Optional supporting documents voluntarily uploaded during intake.</li>
            <li>Newsletter email addresses where explicit opt-in consent is granted.</li>
            <li>Essential session and theme cookies required for website functionality.</li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-xl font-bold text-foreground">
            3. Confidentiality &amp; Security Controls
          </h2>
          <p>
            Client datasets, briefs and project deliverables are governed by strict
            role-based access controls. When hosted with Supabase, database records
            use Row Level Security (RLS) so clients and staff can access only their
            authorized records. Case studies may be anonymized upon request or where
            required by contract.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-xl font-bold text-foreground">
            4. Data Retention
          </h2>
          <p>
            Enquiry and consultation records are retained only as long as necessary to
            fulfil the request or meet professional and statutory obligations. Default
            administrative retention target: <strong>{settings.dataRetentionDays} days</strong>.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-xl font-bold text-foreground">
            5. Your Rights &amp; Contact
          </h2>
          <p>
            To request access, correction or deletion of your submitted contact
            information, or to withdraw newsletter consent, email{" "}
            <a
              href={`mailto:${settings.email}`}
              className="font-semibold text-navy underline dark:text-gold"
            >
              {settings.email}
            </a>{" "}
            or write to {settings.address}
          </p>
        </section>
      </div>
    </div>
  );
}
