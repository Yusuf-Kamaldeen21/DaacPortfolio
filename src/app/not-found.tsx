import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-4 text-center">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy/5 text-navy dark:bg-gold/10 dark:text-gold">
        <Compass className="h-7 w-7" />
      </div>
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-accent">
        Error 404
      </p>
      <h1 className="mt-2 font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        The page you requested may have been moved, renamed or is not yet published.
        Return to the DAAC Data Consult homepage or explore our consultancy services.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-700 dark:bg-gold dark:text-navy"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-surface"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
