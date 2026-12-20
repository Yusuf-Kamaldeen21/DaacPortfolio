"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, FolderSearch, Lock, Search } from "lucide-react";
import type { ProjectItem } from "@/lib/types";

export function ProjectsExplorer({
  projects,
  industries,
  services,
}: {
  projects: ProjectItem[];
  industries: string[];
  services: string[];
}) {
  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState("all");
  const [service, setService] = useState("all");
  const [year, setYear] = useState("all");
  const [type, setType] = useState("all");

  const years = useMemo(
    () => Array.from(new Set(projects.map((p) => String(p.year)))).sort().reverse(),
    [projects]
  );
  const types = useMemo(
    () => Array.from(new Set(projects.map((p) => p.projectType))).sort(),
    [projects]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (industry !== "all" && p.industry !== industry) return false;
      if (service !== "all" && p.serviceCategory !== service) return false;
      if (year !== "all" && String(p.year) !== year) return false;
      if (type !== "all" && p.projectType !== type) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.overview.toLowerCase().includes(q) &&
        !p.industry.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [projects, query, industry, service, year, type]);

  if (projects.length === 0) {
    return (
      <div className="card-elevated rounded-2xl p-10 text-center sm:p-14">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy/6 text-navy dark:bg-gold/10 dark:text-gold">
          <Lock className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-heading text-2xl font-bold text-foreground">
          Verified Case Studies Pending Publication
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          To uphold strict confidentiality and accuracy standards, DAAC Data Consult
          does not publish fabricated case studies or unapproved client information.
          Verified and anonymized project summaries will appear here once approved
          by management inside the Admin Console.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-700 dark:bg-gold dark:text-navy"
          >
            Explore Service Methodology <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/book-consultation"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-surface"
          >
            Request Capability Briefing
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="card-elevated grid gap-3 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="w-full rounded-lg border border-border bg-background py-2 pl-9 pr-3 text-sm text-foreground"
          />
        </div>
        <select
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          aria-label="Filter by industry"
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
        >
          <option value="all">All Industries</option>
          {industries.map((ind) => (
            <option key={ind} value={ind}>{ind}</option>
          ))}
        </select>
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          aria-label="Filter by service category"
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
        >
          <option value="all">All Services</option>
          {services.map((srv) => (
            <option key={srv} value={srv}>{srv}</option>
          ))}
        </select>
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          aria-label="Filter by year"
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
        >
          <option value="all">All Years</option>
          {years.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          aria-label="Filter by project type"
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
        >
          <option value="all">All Types</option>
          {types.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-12 text-center">
          <FolderSearch className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="mt-3 text-sm font-medium text-foreground">
            No matching verified projects found.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setIndustry("all");
              setService("all");
              setYear("all");
              setType("all");
            }}
            className="mt-3 text-xs font-bold text-navy underline dark:text-gold"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="card-elevated flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-accent">
                  <span>{project.industry}</span>
                  <span className="tabular-nums text-muted-foreground">
                    {project.year}
                  </span>
                </div>
                <h2 className="mt-3 font-heading text-lg font-bold text-foreground">
                  {project.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-navy/80 dark:text-gold/80">
                  {project.serviceCategory} • {project.projectType}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.overview}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-[11px] text-muted-foreground">
                    {project.anonymized ? "Anonymized Client" : project.clientName}
                  </span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-accent dark:text-gold"
                  >
                    View Case Study <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
