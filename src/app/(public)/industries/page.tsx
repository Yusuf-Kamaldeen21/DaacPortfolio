import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { getStore } from "@/lib/data/store";
import { DynamicIcon } from "@/components/dynamic-icon";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Sectors DAAC Data Consult may support across Nigeria, including government, NGOs, education, banking, healthcare, agriculture, retail, technology and SMEs.",
};

export default function IndustriesPage() {
  const industries = getStore().industries
    .filter((i) => i.status === "published")
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Sector Focus
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold sm:text-5xl">
            Industries We May Support
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Flexible consultancy frameworks adaptable to public, development and
            commercial sectors across Kano State and Nigeria. Sector listings remain
            subject to management confirmation prior to publication.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {industries.map((industry) => (
            <article
              key={industry.id}
              className="card-elevated flex flex-col rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy/6 text-navy dark:bg-gold/10 dark:text-gold">
                    <DynamicIcon name={industry.icon} className="h-5 w-5" />
                  </div>
                  <h2 className="font-heading text-xl font-bold text-foreground">
                    {industry.name}
                  </h2>
                </div>
                {!industry.verified && (
                  <span className="shrink-0 rounded-full border border-border bg-surface px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                    Proposed
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {industry.summary}
              </p>

              <div className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
                <div>
                  <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent">
                    <AlertCircle className="h-3.5 w-3.5" />
                    Typical Challenges
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-muted-foreground">
                    {industry.challenges.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy dark:text-gold">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Applicable Solutions
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-muted-foreground">
                    {industry.solutions.map((s) => (
                      <li key={s}>• {s}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {industry.relevantServices.slice(0, 2).map((srv) => (
                    <span
                      key={srv}
                      className="rounded-md bg-surface px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
                <Link
                  href="/book-consultation"
                  className="inline-flex items-center gap-1 text-xs font-bold text-navy hover:text-accent dark:text-gold"
                >
                  Discuss sector needs <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
