import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, Linkedin, ShieldCheck, UserRound } from "lucide-react";
import { getStore } from "@/lib/data/store";

export const metadata: Metadata = {
  title: "Our Team & Leadership",
  description:
    "Leadership profile of Managing Director/CEO Alex Aliyu and the scalable consultancy team directory of DAAC Data Consult.",
};

export default function TeamPage() {
  const store = getStore();
  const team = store.team
    .filter((m) => m.status === "published")
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const leaders = team.filter((m) => m.isLeadership);
  const members = team.filter((m) => !m.isLeadership);

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Leadership &amp; People
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold sm:text-5xl">
            Our Team
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Meet the leadership guiding DAAC Data Consult. Qualifications,
            certifications and career milestones are published only after direct
            verification and management approval.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8 space-y-16">
        {/* Leadership Spotlight */}
        {leaders.map((leader) => (
          <div
            key={leader.id}
            className="card-elevated grid gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-border bg-surface flex items-center justify-center">
                {leader.photoUrl ? (
                  <Image
                    src={leader.photoUrl}
                    alt={leader.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center">
                    <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-navy text-gold">
                      <UserRound className="h-10 w-10" />
                    </div>
                    <p className="mt-4 text-xs font-semibold text-foreground">
                      Portrait Pending Upload
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Upload official photo via Admin Console → Team.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col justify-center space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
                  {leader.department}
                </p>
                <h2 className="mt-2 font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
                  {leader.name}
                </h2>
                <p className="mt-1 text-base font-semibold text-navy dark:text-gold">
                  {leader.role}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {leader.bio}
              </p>

              {/* Only render qualifications/certifications/expertise when verified & populated */}
              {(leader.qualifications.length > 0 ||
                leader.certifications.length > 0 ||
                leader.expertise.length > 0) ? (
                <div className="grid gap-4 border-t border-border pt-5 sm:grid-cols-3">
                  {leader.qualifications.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                        Academic Qualifications
                      </h3>
                      <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                        {leader.qualifications.map((q) => <li key={q}>• {q}</li>)}
                      </ul>
                    </div>
                  )}
                  {leader.certifications.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                        Certifications
                      </h3>
                      <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                        {leader.certifications.map((c) => <li key={c}>• {c}</li>)}
                      </ul>
                    </div>
                  )}
                  {leader.expertise.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                        Areas of Expertise
                      </h3>
                      <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                        {leader.expertise.map((e) => <li key={e}>• {e}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-start gap-2.5 rounded-xl border border-border bg-surface p-4 text-xs text-muted-foreground">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-navy dark:text-gold" />
                  <span>{leader.experienceSummary}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 border-t border-border pt-5 text-sm">
                {leader.email && (
                  <a
                    href={`mailto:${leader.email}`}
                    className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-navy dark:hover:text-gold"
                  >
                    <Mail className="h-4 w-4" />
                    {leader.email}
                  </a>
                )}
                {leader.phone && (
                  <a
                    href={`tel:${leader.phone}`}
                    className="inline-flex items-center gap-1.5 tabular-nums text-muted-foreground hover:text-navy dark:hover:text-gold"
                  >
                    <Phone className="h-4 w-4" />
                    {leader.phone}
                  </a>
                )}
                {leader.linkedinUrl && (
                  <a
                    href={leader.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-navy font-semibold hover:text-accent dark:text-gold"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Additional Team Grid */}
        <div className="border-t border-border pt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Consultants, Analysts &amp; Researchers
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Scalable team directory managed directly through the Admin Console.
              </p>
            </div>
            <Link
              href="/contact"
              className="text-sm font-semibold text-navy hover:text-accent dark:text-gold"
            >
              Enquire about collaboration →
            </Link>
          </div>

          {members.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
              <p className="text-sm font-medium text-foreground">
                Additional team member profiles will be published here once added and
                verified by management.
              </p>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Administrators can add consultants, analysts and researchers anytime via{" "}
                <Link href="/admin" className="underline">
                  /admin
                </Link>
                .
              </p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {members.map((member) => (
                <article
                  key={member.id}
                  className="card-elevated rounded-2xl p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy/10 text-navy dark:bg-gold/10 dark:text-gold">
                      <UserRound className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-foreground">
                        {member.name}
                      </h3>
                      <p className="text-xs font-semibold text-accent">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {member.bio}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
