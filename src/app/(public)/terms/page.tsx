import type { Metadata } from "next";
import { getStore } from "@/lib/data/store";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Website usage terms and consultancy engagement conditions for DAAC Data Consult.",
};

export default function TermsPage() {
  const { settings } = getStore();

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-navy py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-xs text-slate-300">
            Draft template — review and approve prior to public launch
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 text-sm leading-relaxed text-muted-foreground sm:px-6 lg:px-8">
        <section className="space-y-2.5">
          <h2 className="font-heading text-xl font-bold text-foreground">
            1. Informational Purpose
          </h2>
          <p>{settings.termsSummary}</p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-xl font-bold text-foreground">
            2. Consultation Requests
          </h2>
          <p>
            Submitting the consultation booking form generates a request reference
            number and places your enquiry into review. It does not constitute a
            confirmed appointment or binding consultancy contract until approved in
            writing by {settings.organizationName}.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-xl font-bold text-foreground">
            3. Intellectual Property
          </h2>
          <p>
            Original brand assets, visual design, written content and resources on
            this website belong to {settings.organizationName} unless otherwise
            credited and may not be republished without permission.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-heading text-xl font-bold text-foreground">
            4. Enquiries
          </h2>
          <p>
            Questions regarding these terms may be sent to{" "}
            <a
              href={`mailto:${settings.email}`}
              className="font-semibold text-navy underline dark:text-gold"
            >
              {settings.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
