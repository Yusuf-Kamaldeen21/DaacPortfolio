import Link from "next/link";
import { Mail, MapPin, Phone, Globe, ArrowUpRight, ShieldCheck } from "lucide-react";
import { DaacLogo } from "@/components/daac-logo";
import type { SiteSettings } from "@/lib/types";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-slate-200 dark:bg-[#050a18] border-t border-white/10">
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <DaacLogo logoUrl={settings.logoUrl} invert tagline={settings.tagline} />
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              {settings.organizationName} supports individuals, businesses, institutions
              and corporate organizations across Nigeria with structured data insights,
              research rigour and strategic consultancy.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-gold">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Confidentiality &amp; NDPA-Aligned Data Stewardship</span>
            </div>
          </div>

          {/* Organization */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-gold">
              Organization
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/team" className="hover:text-white transition-colors">Leadership &amp; Team</Link></li>
              <li><Link href="/industries" className="hover:text-white transition-colors">Industries</Link></li>
              <li><Link href="/projects" className="hover:text-white transition-colors">Projects &amp; Case Studies</Link></li>
              <li><Link href="/insights" className="hover:text-white transition-colors">Insights &amp; Resources</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-gold">
              Consultancy Focus
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link href="/services/data-analysis-and-visualization" className="hover:text-white transition-colors">Data Analysis &amp; Visualization</Link></li>
              <li><Link href="/services/research-and-statistical-consulting" className="hover:text-white transition-colors">Research &amp; Statistical Consulting</Link></li>
              <li><Link href="/services/business-intelligence" className="hover:text-white transition-colors">Business Intelligence</Link></li>
              <li><Link href="/services/monitoring-and-evaluation" className="hover:text-white transition-colors">Monitoring &amp; Evaluation</Link></li>
              <li>
                <Link href="/services" className="inline-flex items-center gap-1 text-gold hover:text-white transition-colors font-medium">
                  View all 9 proposed services <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-gold">
              Kano Office
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div className="flex flex-col gap-0.5 tabular-nums">
                  <a href={`tel:${settings.primaryPhone}`} className="hover:text-white transition-colors">
                    {settings.primaryPhone}
                  </a>
                  {settings.alternativePhone && (
                    <a href={`tel:${settings.alternativePhone}`} className="hover:text-white transition-colors">
                      {settings.alternativePhone}
                    </a>
                  )}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors break-all">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-accent" />
                <span className="truncate">{settings.website.replace(/^https?:\/\//, "")}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {settings.organizationName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            {settings.enableClientPortal && (
              <Link href="/portal" className="hover:text-gold transition-colors">
                Client Portal
              </Link>
            )}
            <Link href="/admin" className="hover:text-gold transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
