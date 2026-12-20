import Image from "next/image";
import { cn } from "@/lib/utils";

interface DaacLogoProps {
  logoUrl?: string | null;
  className?: string;
  invert?: boolean;
  compact?: boolean;
  tagline?: string;
  variant?: "lockup" | "full";
}

/**
 * Official DAAC Data Consult Logo extracted & faithfully vectorized
 * from the organization's official business card without altering its design.
 *
 * - Default ("lockup"): Crisp sunburst+grid emblem paired with sharp typography
 *   so the wordmark stays ultra-legible at navbar & mobile sizes.
 * - "full": Complete standalone business-card lockup (emblem + DAAC / DATA CONSULT).
 * - Automatically prefers an uploaded image when provided via /admin/settings.
 */
export function DaacLogo({
  logoUrl,
  className,
  invert = false,
  compact = false,
  tagline,
  variant = "lockup",
}: DaacLogoProps) {
  if (logoUrl) {
    return (
      <div className={cn("inline-flex items-center gap-3 select-none", className)}>
        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white p-0.5 ring-1 ring-border">
          <Image
            src={logoUrl}
            alt="DAAC Data Consult logo"
            fill
            sizes="44px"
            className="object-contain"
          />
        </div>
        {!compact && (
          <div className="flex flex-col leading-none">
            <span
              className={cn(
                "font-heading text-[16px] font-extrabold tracking-tight",
                invert ? "text-white" : "text-navy dark:text-white"
              )}
            >
              DAAC
            </span>
            <span
              className={cn(
                "mt-0.5 text-[9.5px] font-bold uppercase tracking-[0.14em]",
                invert ? "text-gold" : "text-[#D47424] dark:text-gold"
              )}
            >
              DATA CONSULT
            </span>
            {tagline && (
              <span
                className={cn(
                  "mt-1 text-[10px] font-medium tracking-wide",
                  invert ? "text-slate-300" : "text-muted-foreground"
                )}
              >
                {tagline}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  if (variant === "full") {
    return (
      <div
        className={cn(
          "inline-flex items-center justify-center rounded-xl select-none",
          invert ? "bg-white px-4 py-2 shadow-sm" : "",
          className
        )}
      >
        <Image
          src="/brand/daac-logo.svg"
          alt="DAAC Data Consult official logo"
          width={210}
          height={178}
          priority
          className={cn("h-auto w-full object-contain", !invert && "dark:hidden")}
        />
        {!invert && (
          <Image
            src="/brand/daac-logo-dark.svg"
            alt="DAAC Data Consult official logo"
            width={210}
            height={178}
            priority
            className="hidden h-auto w-full object-contain dark:block"
          />
        )}
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      {/* Official sunburst crescent & curved navy data-grid emblem */}
      <div
        className={cn(
          "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-lg",
          invert ? "bg-white p-0.5 shadow-sm ring-1 ring-white/20" : ""
        )}
      >
        <Image
          src="/brand/daac-mark.svg"
          alt="DAAC Data Consult emblem"
          width={44}
          height={42}
          priority
          className="h-full w-full object-contain"
        />
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "font-heading text-[18px] font-extrabold tracking-tight leading-none",
              invert ? "text-white" : "text-navy dark:text-white"
            )}
          >
            DAAC
          </span>
          <span
            className={cn(
              "mt-0.5 text-[9.5px] font-bold uppercase tracking-[0.15em]",
              invert ? "text-gold" : "text-[#D47424] dark:text-gold"
            )}
          >
            DATA CONSULT
          </span>
          {tagline && (
            <span
              className={cn(
                "mt-1 text-[10px] font-medium tracking-wide",
                invert ? "text-slate-300" : "text-muted-foreground"
              )}
            >
              {tagline}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
