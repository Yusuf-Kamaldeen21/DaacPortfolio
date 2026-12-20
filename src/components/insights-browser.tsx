"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Download, Mail, Search, CheckCircle2 } from "lucide-react";
import type { ArticleItem, ResourceItem } from "@/lib/types";
import { formatDate } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "Data Analytics",
  "Business Intelligence",
  "Research",
  "Business Strategy",
  "Technology",
  "Industry Insights",
  "Professional Development",
];

export function InsightsBrowser({
  articles,
  resources,
}: {
  articles: ArticleItem[];
  resources: ResourceItem[];
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Newsletter state
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((a) => {
      if (category !== "All" && a.category !== category) return false;
      if (
        q &&
        !a.title.toLowerCase().includes(q) &&
        !a.excerpt.toLowerCase().includes(q) &&
        !a.tags.some((t) => t.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [articles, search, category]);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, consentGiven: consent }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok) {
        setFeedback({ ok: false, msg: data.error || "Unable to subscribe right now." });
      } else {
        setFeedback({ ok: true, msg: data.message || "Subscribed successfully!" });
        setEmail("");
        setName("");
        setConsent(false);
      }
    } catch {
      setFeedback({ ok: false, msg: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-14">
      {/* Search & Category chips */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles, topics or tags..."
            aria-label="Search insights"
            className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={
                category === cat
                  ? "rounded-full bg-navy px-3.5 py-1.5 text-xs font-semibold text-white dark:bg-gold dark:text-navy"
                  : "rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-12 text-center">
          <p className="text-sm font-medium text-foreground">
            No articles match your current filter.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="card-elevated flex flex-col rounded-2xl p-6 transition-colors hover:border-navy/35 dark:hover:border-gold/40"
            >
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-semibold text-accent">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {article.readingTimeMinutes} min read
                </span>
              </div>
              <h2 className="mt-4 font-heading text-xl font-bold leading-snug text-foreground">
                <Link
                  href={`/insights/${article.slug}`}
                  className="hover:text-navy dark:hover:text-gold transition-colors"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {article.excerpt}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs">
                <div className="text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {article.authorName}
                  </span>
                  <span className="mx-1.5">•</span>
                  <span>{formatDate(article.publishedAt || article.createdAt)}</span>
                </div>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1 font-bold text-navy dark:text-gold"
                >
                  Read <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Downloadable reports & resources */}
      {resources.length > 0 && (
        <div className="border-t border-border pt-12">
          <h2 className="font-heading text-2xl font-bold text-foreground">
            Downloadable Reports &amp; Resources
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {resources.map((res) => (
              <div
                key={res.id}
                className="card-elevated flex items-center justify-between gap-4 rounded-xl p-5"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                    {res.category}
                  </span>
                  <h3 className="mt-1 font-heading text-base font-bold text-foreground">
                    {res.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">{res.description}</p>
                </div>
                <a
                  href={res.fileUrl}
                  download
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-700 dark:bg-gold dark:text-navy"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Newsletter subscription */}
      <div className="rounded-3xl bg-navy p-8 text-white sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-2">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-gold">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="font-heading text-2xl font-bold">
              Subscribe to Insights
            </h2>
            <p className="text-sm text-slate-300">
              Receive occasional briefings on data strategy, research quality and
              organizational intelligence from DAAC Data Consult.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="lg:col-span-7 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name (optional)"
                aria-label="Your name"
                className="rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-300"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Your email address"
                className="rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-300"
              />
            </div>
            <label className="flex items-start gap-2.5 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                required
                className="mt-0.5 accent-gold"
              />
              <span>
                I consent to receiving occasional emails from DAAC Data Consult in
                accordance with the Privacy Policy. I can unsubscribe anytime.
              </span>
            </label>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-gold px-5 py-2.5 text-sm font-bold text-navy hover:bg-gold-600 disabled:opacity-60"
              >
                {submitting ? "Subscribing..." : "Subscribe"}
              </button>
              {feedback && (
                <span
                  className={
                    feedback.ok
                      ? "inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300"
                      : "text-xs font-medium text-amber-300"
                  }
                >
                  {feedback.ok && <CheckCircle2 className="h-4 w-4" />}
                  {feedback.msg}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
