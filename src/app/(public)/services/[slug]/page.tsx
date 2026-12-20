import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Sparkles } from "lucide-react";
import { getStore } from "@/lib/data/store";
import { DynamicIcon } from "@/components/dynamic-icon";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getStore().services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = getStore();
  const service = store.services.find(
    (s) => s.slug === slug && s.status === "published"
  );
  if (!service) notFound();

  const related = store.services
    .filter((s) => s.id !== service.id && s.status === "published")
    .slice(0, 3);

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-navy py-14 text-white sm:py-18">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Consultancy Services
          </Link>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-gold">
                <DynamicIcon name={service.icon} className="h-6 w-6" />
              </div>
              <h1 className="mt-4 font-heading text-3xl font-extrabold sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {service.shortDescription}
              </p>
            </div>
            <Link
              href={`/book-consultation?service=${encodeURIComponent(service.title)}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-gold px-6 py-3.5 text-sm font-bold text-navy hover:bg-gold-600 transition-colors"
            >
              Request This Service
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-10">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Purpose &amp; Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {service.purpose}
              </p>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Methodology
              </h2>
              <ol className="mt-4 space-y-3">
                {service.methodology.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-4 rounded-xl border border-border bg-surface p-4"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-gold tabular-nums">
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium text-foreground pt-0.5">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="card-elevated rounded-2xl p-6">
              <div className="flex items-center gap-2 text-navy dark:text-gold">
                <FileText className="h-5 w-5" />
                <h3 className="font-heading text-base font-bold">
                  Potential Deliverables
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-elevated rounded-2xl p-6">
              <div className="flex items-center gap-2 text-navy dark:text-gold">
                <Sparkles className="h-5 w-5" />
                <h3 className="font-heading text-base font-bold">
                  Client Benefits
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-navy p-6 text-white">
              <h3 className="font-heading text-lg font-bold">
                Discuss Your Scope
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Submit a consultation request with your project context and preferred
                date. Requests are reviewed before confirmation.
              </p>
              <Link
                href={`/book-consultation?service=${encodeURIComponent(service.title)}`}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-sm font-bold text-navy hover:bg-gold-600"
              >
                Book a Consultation
              </Link>
            </div>
          </aside>
        </div>

        {/* Related services */}
        <div className="mt-16 border-t border-border pt-12">
          <h2 className="font-heading text-xl font-bold text-foreground">
            Related Services
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/services/${item.slug}`}
                className="card-elevated rounded-xl p-5 hover:border-navy/40 dark:hover:border-gold/40 transition-colors"
              >
                <h3 className="font-heading text-base font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2">
                  {item.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
