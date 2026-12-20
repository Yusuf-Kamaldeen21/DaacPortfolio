import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import { getStore } from "@/lib/data/store";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getStore().projects.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study Not Found" };
  return { title: project.title, description: project.overview };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getStore().projects.find(
    (p) => p.slug === slug && p.status === "published" && p.verified
  );
  if (!project) notFound();

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-navy py-14 text-white sm:py-18">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Projects &amp; Case Studies
          </Link>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate-300">
            <span className="rounded-full bg-white/10 px-3 py-1 font-medium text-gold">
              {project.industry}
            </span>
            <span>•</span>
            <span>{project.serviceCategory}</span>
            <span>•</span>
            <span className="tabular-nums">{project.year}</span>
            <span>•</span>
            <span>{project.projectType}</span>
          </div>
          <h1 className="mt-4 max-w-4xl font-heading text-3xl font-extrabold sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-300">
            <ShieldCheck className="h-4 w-4 text-gold" />
            {project.anonymized
              ? "Confidential Engagement — Client Identity Anonymized"
              : `Client: ${project.clientName}`}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-8">
            <div className="card-elevated rounded-2xl p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-foreground">
                Executive Summary
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {project.executiveSummary || project.overview}
              </p>
            </div>

            {project.background && (
              <div>
                <h2 className="font-heading text-xl font-bold text-foreground">
                  Background
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {project.background}
                </p>
              </div>
            )}

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-heading text-base font-bold text-foreground">
                  Client Challenges
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {project.challenges.map((c) => <li key={c}>• {c}</li>)}
                </ul>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-heading text-base font-bold text-foreground">
                  Project Objectives
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {project.objectives.map((o) => <li key={o}>• {o}</li>)}
                </ul>
              </div>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-foreground">
                Methodology &amp; Solutions Delivered
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {project.solutionsDelivered.map((s) => (
                  <li key={s} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-foreground">
                Verified Outcomes
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-foreground">
                {project.outcomes.map((o) => (
                  <li
                    key={o}
                    className="flex items-start gap-2.5 rounded-xl border border-gold/40 bg-gold-100/40 p-4 dark:bg-gold/10"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-navy dark:text-gold" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="card-elevated rounded-2xl p-6">
              <h3 className="font-heading text-base font-bold text-foreground">
                Tools &amp; Technologies
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.toolsUsed.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {project.recommendations.length > 0 && (
              <div className="card-elevated rounded-2xl p-6">
                <h3 className="font-heading text-base font-bold text-foreground">
                  Recommendations
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {project.recommendations.map((r) => <li key={r}>• {r}</li>)}
                </ul>
              </div>
            )}

            <div className="rounded-2xl bg-navy p-6 text-white">
              <h3 className="font-heading text-base font-bold">
                Similar Requirement?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Discuss how a comparable approach could be tailored to your organization.
              </p>
              <Link
                href="/book-consultation"
                className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-gold px-4 py-2.5 text-sm font-bold text-navy"
              >
                Book a Consultation
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
