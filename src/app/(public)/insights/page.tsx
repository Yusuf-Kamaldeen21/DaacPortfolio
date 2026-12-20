import type { Metadata } from "next";
import { getStore } from "@/lib/data/store";
import { InsightsBrowser } from "@/components/insights-browser";

export const metadata: Metadata = {
  title: "Insights & Resources",
  description:
    "Articles, advisory notes, research guides and downloadable resources on data analytics, business intelligence and strategic decision-making.",
};

export default function InsightsPage() {
  const store = getStore();
  const articles = store.articles.filter((a) => a.status === "published");
  const resources = store.resources.filter((r) => r.status === "published");

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
            Knowledge Center
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold sm:text-5xl">
            Insights &amp; Resources
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Practical commentary on data quality, statistical thinking, business
            intelligence and institutional strategy.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8">
        <InsightsBrowser articles={articles} resources={resources} />
      </section>
    </div>
  );
}
