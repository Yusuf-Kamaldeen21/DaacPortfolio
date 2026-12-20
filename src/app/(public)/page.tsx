import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Lightbulb,
  Lock,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Award,
  TrendingUp,
} from "lucide-react";
import { getStore } from "@/lib/data/store";
import { HeroVisual } from "@/components/hero-visual";
import { DynamicIcon } from "@/components/dynamic-icon";
import { Reveal } from "@/components/reveal";
import { formatPhoneToWhatsApp } from "@/lib/utils";

const COMMITMENTS = [
  {
    icon: BarChart3,
    title: "Data-driven decision-making",
    text: "Ground strategic and operational choices in verifiable evidence rather than guesswork.",
  },
  {
    icon: ShieldCheck,
    title: "Professionalism and integrity",
    text: "Transparent methods, honest limitations and disciplined engagement execution.",
  },
  {
    icon: Users,
    title: "Client-focused solutions",
    text: "Advisory tailored around your institutional context, goals and available resources.",
  },
  {
    icon: Lock,
    title: "Confidentiality and data protection",
    text: "Strict handling of sensitive datasets, client identities and strategic records.",
  },
  {
    icon: Lightbulb,
    title: "Innovative problem-solving",
    text: "Modern analytical thinking applied practically to real Nigerian and regional challenges.",
  },
  {
    icon: Award,
    title: "Commitment to quality",
    text: "Structured internal review checkpoints across data cleaning, analysis and reporting.",
  },
  {
    icon: TrendingUp,
    title: "Measurable outcomes",
    text: "Clear deliverables and evaluation indicators tied directly to your mandate.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    icon: Users,
    title: "Discovery and Consultation",
    text: "Understand organizational context, stakeholder expectations, timelines and scope constraints.",
  },
  {
    step: "02",
    icon: Target,
    title: "Problem Identification",
    text: "Translate broad symptoms into crisp analytical questions, indicators and decision criteria.",
  },
  {
    step: "03",
    icon: Search,
    title: "Research and Analysis",
    text: "Audit existing records, collect required data ethically and conduct rigorous statistical review.",
  },
  {
    step: "04",
    icon: Lightbulb,
    title: "Solution Development",
    text: "Convert verified findings into clear dashboards, models, strategies and prioritized actions.",
  },
  {
    step: "05",
    icon: ClipboardList,
    title: "Delivery and Evaluation",
    text: "Present executive outputs, support team adoption and review outcomes against objectives.",
  },
];

export default function HomePage() {
  const store = getStore();
  const { settings, homepage } = store;

  const publishedServices = store.services
    .filter((s) => s.status === "published")
    .sort((a, b) => a.displayOrder - b.displayOrder);

  // Strictly hide unverified statistics, projects, testimonials and partner logos
  const verifiedMetrics = store.metrics
    .filter((m) => m.verified && m.showOnPublic)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const verifiedProjects = store.projects
    .filter((p) => p.status === "published" && p.verified)
    .slice(0, 3);

  const verifiedTestimonials = store.testimonials.filter(
    (t) => t.status === "published" && t.verified
  );

  const verifiedPartners = store.partners
    .filter((p) => p.status === "published" && p.verified)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const whatsappConfirmed =
    settings.whatsappConfirmed ||
    process.env.NEXT_PUBLIC_WHATSAPP_CONFIRMED === "true";
  const waHref = `https://wa.me/${formatPhoneToWhatsApp(settings.whatsappNumber || settings.primaryPhone)}?text=${encodeURIComponent(
    "Hello DAAC Data Consult, I would like to discuss a consultancy enquiry."
  )}`;

  return (
    <>
      {/* =================================================================
          HERO SECTION
          ================================================================= */}
      <section className="relative overflow-hidden bg-navy text-white dark:bg-[#050a18]">
        {/* Architectural grid & subtle accent light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 dot-matrix opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-[-8%] h-[460px] w-[460px] rounded-full bg-gold/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-160px] left-[-6%] h-[380px] w-[380px] rounded-full bg-accent/15 blur-[120px]"
        />

        <div className="relative mx-auto grid max-w-[1380px] items-center gap-12 px-4 py-16 sm:px-6 sm:py-22 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
          {/* Left copy column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-gold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{settings.tagline}</span>
            </div>

            <h1 className="font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]">
              {homepage.heroHeadline.includes("Turning Intelligence") ? (
                <>
                  Transforming Data into{" "}
                  <span className="text-gold">Intelligence.</span>
                  <br />
                  Turning Intelligence into{" "}
                  <span className="text-accent">Impact.</span>
                </>
              ) : (
                homepage.heroHeadline
              )}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {homepage.heroSubheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/book-consultation"
                className="inline-flex items-center gap-2 rounded-lg bg-gold px-6 py-3.5 text-sm font-bold text-navy shadow-lg shadow-gold/15 transition-all hover:bg-gold-600"
              >
                {homepage.heroPrimaryCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/50 hover:bg-white/10"
              >
                {homepage.heroSecondaryCta}
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gold" />
                Kano State, Nigeria
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gold" />
                Individuals, Businesses &amp; Institutions
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gold" />
                Strict Confidentiality Standards
              </span>
            </div>
          </div>

          {/* Right data visual column */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* =================================================================
          ORGANIZATION INTRODUCTION
          ================================================================= */}
      <section className="border-b border-border bg-surface/60">
        <div className="mx-auto grid max-w-[1380px] gap-10 px-4 py-18 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
              Who We Are
            </p>
            <h2 className="mt-3 font-heading text-2xl font-extrabold leading-tight text-foreground sm:text-4xl">
              {homepage.introHeading}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7 space-y-5">
            <p className="text-base leading-relaxed text-muted-foreground sm:text-[17px]">
              {homepage.introBody}
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-accent dark:text-gold dark:hover:text-white transition-colors"
              >
                Read our corporate profile
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/team"
                className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                Meet leadership
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================
          SERVICES OVERVIEW (9 Proposed Categories)
          ================================================================= */}
      <section className="py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
                Consultancy Portfolio
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-foreground sm:text-4xl">
                Proposed Consultancy Services
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Structured advisory capabilities designed to turn raw records and
                research questions into reliable, executive-ready decisions.
                Service scope is subject to management confirmation.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground hover:border-navy/40 hover:bg-surface dark:hover:border-gold/40 transition-colors"
            >
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {publishedServices.map((service, idx) => (
              <Reveal key={service.id} delay={Math.min(idx * 0.04, 0.28)}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group card-elevated flex h-full flex-col rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/35 dark:hover:border-gold/40"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy/6 text-navy transition-colors group-hover:bg-navy group-hover:text-gold dark:bg-gold/10 dark:text-gold dark:group-hover:bg-gold dark:group-hover:text-navy">
                      <DynamicIcon name={service.icon} className="h-5 w-5" />
                    </div>
                    {!service.verified && (
                      <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                        Proposed
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-bold text-foreground group-hover:text-navy dark:group-hover:text-gold transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.shortDescription}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy dark:text-gold">
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          IMPACT METRICS (Hidden automatically until verified in /admin)
          ================================================================= */}
      {verifiedMetrics.length > 0 && (
        <section className="border-y border-border bg-navy py-16 text-white">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {verifiedMetrics.map((metric) => (
                <div
                  key={metric.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
                >
                  <p className="font-heading text-4xl font-extrabold tabular-nums text-gold">
                    {metric.value}
                    {metric.suffix}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {metric.label}
                  </p>
                  {metric.description && (
                    <p className="mt-1 text-xs text-slate-300">{metric.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =================================================================
          WHY CHOOSE DAAC DATA CONSULT
          ================================================================= */}
      <section className="border-y border-border bg-surface py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
              Our Commitments
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-foreground sm:text-4xl">
              Why Choose DAAC Data Consult?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Built around seven proposed brand commitments prioritizing rigour,
              confidentiality and measurable institutional value.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {COMMITMENTS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.035}>
                <div className="h-full rounded-2xl border border-border bg-surface-elevated p-5 transition-colors hover:border-navy/30 dark:hover:border-gold/30">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-[15px] font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          FIVE-STEP CONSULTANCY PROCESS
          ================================================================= */}
      <section className="py-20 editorial-grid">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
              How We Work
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-foreground sm:text-4xl">
              Our Five-Step Consultancy Process
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              A structured, transparent engagement rhythm from initial consultation
              through validated delivery and evaluation.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.05}>
                <div className="card-elevated relative flex h-full flex-col rounded-2xl p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-2xl font-extrabold tabular-nums text-navy/25 dark:text-gold/30">
                      {item.step}
                    </span>
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-gold dark:bg-gold dark:text-navy">
                      <item.icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="mt-5 font-heading text-[15px] font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute -right-3 top-1/2 h-[2px] w-6 -translate-y-1/2 bg-gold/60"
                    />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          FEATURED PROJECTS (Only rendered when verified case studies exist)
          ================================================================= */}
      {verifiedProjects.length > 0 && (
        <section className="border-t border-border bg-surface py-20">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
                  Verified Work
                </p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-foreground sm:text-4xl">
                  Featured Projects &amp; Case Studies
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-bold text-navy dark:text-gold"
              >
                Explore full portfolio <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {verifiedProjects.map((project) => (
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
                    <h3 className="mt-3 font-heading text-lg font-bold text-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {project.overview}
                    </p>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-accent dark:text-gold"
                    >
                      View Case Study <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =================================================================
          TESTIMONIALS & PARTNERS (Hidden until verified records exist)
          ================================================================= */}
      {verifiedTestimonials.length > 0 && (
        <section className="py-20">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
              Verified Client Perspectives
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {verifiedTestimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="card-elevated rounded-2xl p-6 text-sm leading-relaxed"
                >
                  <p className="text-foreground">&ldquo;{t.quote}&rdquo;</p>
                  <footer className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
                    <strong className="text-foreground">
                      {t.anonymized ? "Verified Client" : t.clientName}
                    </strong>
                    {t.role ? `, ${t.role}` : ""}
                    {t.organization && !t.anonymized ? ` — ${t.organization}` : ""}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {verifiedPartners.length > 0 && (
        <section className="border-t border-border py-14">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <p className="text-center text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Verified Organizations &amp; Partners
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-8">
              {verifiedPartners.map((partner) => (
                <div
                  key={partner.id}
                  className="rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground"
                >
                  {partner.name}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =================================================================
          FINAL CALL TO ACTION
          ================================================================= */}
      <section className="py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
            />

            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                  Start a Conversation
                </p>
                <h2 className="font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
                  {homepage.ctaHeadline}
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {homepage.ctaSubtext}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                <Link
                  href="/book-consultation"
                  className="inline-flex items-center gap-2 rounded-lg bg-gold px-6 py-3.5 text-sm font-bold text-navy hover:bg-gold-600 transition-colors"
                >
                  Book a Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  Contact Us
                </Link>
                {whatsappConfirmed && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#16A34A] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#15803D] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Enquiry
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
