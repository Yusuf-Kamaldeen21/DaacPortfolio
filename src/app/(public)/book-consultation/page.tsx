import type { Metadata } from "next";
import { ShieldCheck, Clock, MapPin, Phone } from "lucide-react";
import { getStore } from "@/lib/data/store";
import { ConsultationForm } from "@/components/consultation-form";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Request a virtual or physical consultancy session with DAAC Data Consult in Kano State, Nigeria.",
};

export default async function BookConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const store = getStore();
  const services = store.services
    .filter((s) => s.status === "published")
    .map((s) => ({ id: s.id, title: s.title }));

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Advisory Intake
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold sm:text-5xl">
            Book a Consultation
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Share your objectives and preferred schedule. Every consultation request
            receives a unique reference number and remains pending until reviewed and
            approved by our team.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ConsultationForm services={services} initialService={service} />
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="card-elevated rounded-2xl p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold text-foreground">
                What Happens Next
              </h2>
              <ol className="space-y-3 text-xs leading-relaxed text-muted-foreground">
                <li className="flex gap-3">
                  <span className="font-bold text-accent">1.</span>
                  <span>You receive a unique reference number immediately after submitting.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-accent">2.</span>
                  <span>Our consultancy desk reviews scope fit and schedule availability.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-accent">3.</span>
                  <span>Your appointment is approved, rescheduled or followed up directly.</span>
                </li>
              </ol>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 space-y-3 text-sm">
              <h3 className="font-heading text-base font-bold text-foreground">
                Direct Office Details
              </h3>
              <p className="flex items-start gap-2.5 text-xs text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{store.settings.address}</span>
              </p>
              <p className="flex items-center gap-2.5 text-xs text-muted-foreground tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <span>
                  {store.settings.primaryPhone}
                  {store.settings.alternativePhone
                    ? ` / ${store.settings.alternativePhone}`
                    : ""}
                </span>
              </p>
              <p className="flex items-start gap-2.5 text-xs text-muted-foreground">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{store.settings.businessHours}</span>
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl border border-navy/15 bg-navy/5 p-5 text-xs text-muted-foreground dark:border-gold/25 dark:bg-gold/5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-navy dark:text-gold" />
              <span>
                Please avoid uploading sensitive personal datasets or unredacted
                confidential records in the initial intake form. Share only a brief
                overview or terms of reference.
              </span>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
