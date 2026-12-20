import type { Metadata } from "next";
import { getStore } from "@/lib/data/store";
import { ProjectsExplorer } from "@/components/projects-explorer";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Verified and confidential consultancy case studies delivered by DAAC Data Consult, filterable by industry, service, year and type.",
};

export default function ProjectsPage() {
  const store = getStore();
  const verifiedProjects = store.projects.filter(
    (p) => p.status === "published" && p.verified
  );

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Portfolio &amp; Impact
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold sm:text-5xl">
            Projects &amp; Case Studies
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Filterable showcase of verified consultancy engagements. Client
            confidentiality is protected through anonymization where required.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8">
        <ProjectsExplorer
          projects={verifiedProjects}
          industries={store.industries.map((i) => i.name)}
          services={store.services.map((s) => s.title)}
        />
      </section>
    </div>
  );
}
