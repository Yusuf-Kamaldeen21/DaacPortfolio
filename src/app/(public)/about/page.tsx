import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileDown, ShieldCheck, Target, Compass } from "lucide-react";
import { getStore } from "@/lib/data/store";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Corporate profile, mission, vision, core values and consultancy methodology of DAAC Data Consult, Kano State, Nigeria.",
};

export default function AboutPage() {
  const { settings, corporate } = getStore();

  return (
    <div className="pb-20">
      {/* Page Header */}
      <section className="border-b border-border bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Corporate Profile
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold leading-tight sm:text-5xl">
            About {settings.organizationName}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            {corporate.overview}
          </p>
          {settings.companyProfilePdfUrl && (
            <div className="mt-7">
              <a
                href={settings.companyProfilePdfUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-3 text-sm font-bold text-navy hover:bg-gold-600 transition-colors"
              >
                <FileDown className="h-4 w-4" />
                Download Company Profile (PDF)
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Notice banner */}
      {corporate.requiresApproval && (
        <div className="border-b border-gold/40 bg-gold-100/70 dark:bg-gold/10">
          <div className="mx-auto max-w-[1380px] px-4 py-3 text-xs text-navy dark:text-gold sm:px-6 lg:px-8">
            <strong>Draft Notice:</strong> Proposed corporate statements below are editable
            in the Admin Dashboard and require final management approval prior to official publication.
          </div>
        </div>
      )}

      {/* Mission & Vision */}
      <section className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card-elevated rounded-2xl p-8">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="mt-5 font-heading text-xl font-bold text-foreground">
              Mission Statement
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {corporate.mission}
            </p>
          </div>
          <div className="card-elevated rounded-2xl p-8">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <Compass className="h-5 w-5" />
            </div>
            <h2 className="mt-5 font-heading text-xl font-bold text-foreground">
              Vision Statement
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {corporate.vision}
            </p>
          </div>
        </div>

        {/* History & Leadership Philosophy */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Company History
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {corporate.history}
              </p>
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Leadership Philosophy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {corporate.leadershipPhilosophy}
              </p>
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Consultancy Methodology
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {corporate.methodologySummary}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="font-heading text-lg font-bold text-foreground">
                Corporate Objectives
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {corporate.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-navy/15 bg-navy/5 p-6 dark:border-gold/25 dark:bg-gold/5">
              <div className="flex items-center gap-2 text-navy dark:text-gold">
                <ShieldCheck className="h-5 w-5" />
                <h3 className="font-heading text-base font-bold">
                  Commitment to Excellence
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {corporate.excellenceCommitment}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-border bg-surface py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
            Core Values
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {corporate.coreValues.map((value, idx) => (
              <div
                key={value.title}
                className="card-elevated rounded-2xl p-5"
              >
                <span className="text-xs font-bold tabular-nums text-accent">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-heading text-base font-bold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1380px] px-4 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-surface-elevated p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              Partner with {settings.organizationName}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Explore our proposed services or request an introductory consultation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-700 dark:bg-gold dark:text-navy"
            >
              Book a Consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/team"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-surface"
            >
              View Leadership
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
