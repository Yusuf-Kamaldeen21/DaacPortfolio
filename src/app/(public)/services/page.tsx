import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getStore } from "@/lib/data/store";
import { DynamicIcon } from "@/components/dynamic-icon";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore proposed data analysis, statistical research, business intelligence, monitoring & evaluation and management consultancy services.",
};

export default function ServicesPage() {
  const store = getStore();
  const services = store.services
    .filter((s) => s.status === "published")
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Our Capabilities
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold sm:text-5xl">
            Consultancy Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Nine proposed service lines addressing data analytics, research rigour,
            monitoring &amp; evaluation, strategy and institutional capacity building.
            Each line is customizable and subject to confirmation by management.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="card-elevated flex flex-col rounded-2xl p-6 transition-all hover:border-navy/35 dark:hover:border-gold/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy/6 text-navy dark:bg-gold/10 dark:text-gold">
                  <DynamicIcon name={service.icon} className="h-5 w-5" />
                </div>
                {!service.verified && (
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                    Pending Confirmation
                  </span>
                )}
              </div>

              <h2 className="mt-5 font-heading text-xl font-bold text-foreground">
                {service.title}
              </h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {service.shortDescription}
              </p>

              <div className="mt-5 border-t border-border pt-4 flex items-center justify-between">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-accent dark:text-gold"
                >
                  Learn More <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/book-consultation?service=${encodeURIComponent(service.title)}`}
                  className="text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  Enquire
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
