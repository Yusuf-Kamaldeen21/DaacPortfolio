import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Share2, Download } from "lucide-react";
import { getStore } from "@/lib/data/store";
import { formatDate } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getStore().articles.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = getStore();
  const article = store.articles.find(
    (a) => a.slug === slug && a.status === "published"
  );
  if (!article) notFound();

  const related = store.articles
    .filter((a) => a.id !== article.id && a.status === "published")
    .slice(0, 2);

  const shareUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.daacdataconsult.com.ng"}/insights/${article.slug}`;

  const blocks = article.content.split(/\n\n+/);

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-navy py-14 text-white sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Insights &amp; Resources
          </Link>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="rounded-full bg-gold/20 px-3 py-1 font-semibold text-gold">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {article.readingTimeMinutes} min read
            </span>
            <span>•</span>
            <span>{formatDate(article.publishedAt || article.createdAt)}</span>
          </div>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 text-sm text-slate-300">
            By <strong className="text-white">{article.authorName}</strong>
            {article.authorRole ? ` — ${article.authorRole}` : ""}
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-5 text-base leading-relaxed text-foreground/90">
          {blocks.map((block, i) => {
            if (block.startsWith("## ")) {
              return (
                <h2
                  key={i}
                  className="pt-4 font-heading text-2xl font-bold text-foreground"
                >
                  {block.replace(/^##\s+/, "")}
                </h2>
              );
            }
            if (block.startsWith("- ") || block.startsWith("1. ")) {
              const lines = block.split("\n");
              return (
                <ul key={i} className="space-y-2 pl-5 list-disc text-muted-foreground">
                  {lines.map((line, j) => (
                    <li
                      key={j}
                      dangerouslySetInnerHTML={{
                        __html: line
                          .replace(/^(-|\d+\.)\s+/, "")
                          .replace(/\*\*(.+?)\*\*/g, "<strong class='text-foreground'>$1</strong>"),
                      }}
                    />
                  ))}
                </ul>
              );
            }
            return (
              <p
                key={i}
                className={
                  block.startsWith("*") && block.endsWith("*")
                    ? "rounded-xl border border-border bg-surface p-4 text-xs italic text-muted-foreground"
                    : "text-foreground/85"
                }
                dangerouslySetInnerHTML={{
                  __html: block
                    .replace(/^\*(.+)\*$/, "$1")
                    .replace(/\*\*(.+?)\*\*/g, "<strong class='text-foreground'>$1</strong>"),
                }}
              />
            );
          })}
        </div>

        {/* Downloadable resource */}
        {article.resourceFileUrl && (
          <div className="mt-10 flex items-center justify-between rounded-2xl border border-border bg-surface p-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-accent">
                Companion Resource
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {article.resourceFileName || "Downloadable Document"}
              </p>
            </div>
            <a
              href={article.resourceFileUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </a>
          </div>
        )}

        {/* Tags & Share */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-muted-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs">
            <Share2 className="h-4 w-4 text-muted-foreground" />
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-border px-2.5 py-1 font-medium hover:bg-surface"
            >
              LinkedIn
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-border px-2.5 py-1 font-medium hover:bg-surface"
            >
              X / Twitter
            </a>
          </div>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="mt-14 border-t border-border pt-10">
            <h2 className="font-heading text-xl font-bold text-foreground">
              Related Insights
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/insights/${item.slug}`}
                  className="card-elevated rounded-xl p-5 hover:border-navy/40 dark:hover:border-gold/40"
                >
                  <span className="text-[11px] font-semibold text-accent">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 font-heading text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                    {item.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
